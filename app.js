var aX=Object.defineProperty;var rX=(J)=>J;function tX(J,Z){this[J]=rX.bind(null,Z)}var aQ=(J,Z)=>{for(var $ in Z)aX(J,$,{get:Z[$],enumerable:!0,configurable:!0,set:tX.bind(Z,$)})};var vW="188";var yW=0,$$=1,xW=2;var T7=1,bW=2,_9=3,P9=0,X6=1,N6=2,w7=0,F5=1,K$=2,Q$=3,W$=4,hW=5;var A9=100,gW=101,pW=102,mW=103,uW=104,lW=200,dW=201,cW=202,nW=203,sW=204,iW=205,oW=206,aW=207,rW=208,tW=209,eW=210,JH=211,ZH=212,$H=213,KH=214,QH=0,WH=1,HH=2,H$=3,YH=4,XH=5,UH=6,GH=7,EH=0,NH=1,FH=2,q8=0,Y$=1,X$=2,U$=3,G$=4,E$=5,N$=6,D5=7;var S7=301,Y7=302,O5=303,R5=304,kJ=1000,CJ=1001,DH=1002,f6=1003,_J=1004;var F$=1005;var c6=1006,OH=1007;var T9=1008;var H8=1009,RH=1010,qH=1011,q5=1012,D$=1013,X7=1014,n6=1015,M8=1016,O$=1017,R$=1018,j7=1020,MH=35902,LH=35899,VH=1021,IH=1022,y8=1023,f7=1026,x8=1027,BH=1028,q$=1029,v7=1030,M$=1031;var L$=1033,PJ=33776,AJ=33777,TJ=33778,wJ=33779,V$=35840,I$=35841,B$=35842,z$=35843,k$=36196,C$=37492,_$=37496,P$=37488,A$=37489,SJ=37490,T$=37491,w$=37808,S$=37809,j$=37810,f$=37811,v$=37812,y$=37813,x$=37814,b$=37815,h$=37816,g$=37817,p$=37818,m$=37819,u$=37820,l$=37821,d$=36492,c$=36494,n$=36495,s$=36283,i$=36284,jJ=36285,o$=36286;var a$=0,zH=1,y7="",fJ="srgb",r$="srgb-linear",t$="linear",S0="srgb";var kH=512,CH=513,_H=514,e$=515,PH=516,AH=517,JK=518,ZK=519;var $K="300 es",KK=2000;function eX(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}var JU={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")JU.Float16Array=Float16Array;function ZU(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function X5(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function TH(){let J=X5("canvas");return J.style.display="block",J}var rQ={},z9=null;function QK(...J){let Z="THREE."+J.shift();if(z9)z9("log",Z,...J);else console.log(Z,...J)}function wH(J){let Z=J[0];if(typeof Z==="string"&&Z.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function e1(...J){J=wH(J);let Z="THREE."+J.shift();if(z9)z9("warn",Z,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Z));else console.warn(Z,...J)}}function t1(...J){J=wH(J);let Z="THREE."+J.shift();if(z9)z9("error",Z,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Z));else console.error(Z,...J)}}function l6(...J){let Z=J.join(" ");if(Z in rQ)return;rQ[Z]=!0,e1(...J)}function SH(J,Z,$){return new Promise(function(K,Q){function W(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Q();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:K()}}setTimeout(W,$)})}var jH={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class b8{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Z)===-1)$[J].push(Z)}hasEventListener(J,Z){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Z)!==-1}removeEventListener(J,Z){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Q=K.indexOf(Z);if(Q!==-1)K.splice(Q,1)}}dispatchEvent(J){let Z=this._listeners;if(Z===void 0)return;let $=Z[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Q=0,W=K.length;Q<W;Q++)K[Q].call(this,J);J.target=null}}}var O6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tQ=1234567,Q5=Math.PI/180,k9=180/Math.PI;function x7(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(O6[J&255]+O6[J>>8&255]+O6[J>>16&255]+O6[J>>24&255]+"-"+O6[Z&255]+O6[Z>>8&255]+"-"+O6[Z>>16&15|64]+O6[Z>>24&255]+"-"+O6[$&63|128]+O6[$>>8&255]+"-"+O6[$>>16&255]+O6[$>>24&255]+O6[K&255]+O6[K>>8&255]+O6[K>>16&255]+O6[K>>24&255]).toLowerCase()}function N0(J,Z,$){return Math.max(Z,Math.min($,J))}function WK(J,Z){return(J%Z+Z)%Z}function $U(J,Z,$,K,Q){return K+(J-Z)*(Q-K)/($-Z)}function KU(J,Z,$){if(J!==Z)return($-J)/(Z-J);else return 0}function W5(J,Z,$){return(1-$)*J+$*Z}function QU(J,Z,$,K){return W5(J,Z,1-Math.exp(-$*K))}function WU(J,Z=1){return Z-Math.abs(WK(J,Z*2)-Z)}function HU(J,Z,$){if(J<=Z)return 0;if(J>=$)return 1;return J=(J-Z)/($-Z),J*J*(3-2*J)}function YU(J,Z,$){if(J<=Z)return 0;if(J>=$)return 1;return J=(J-Z)/($-Z),J*J*J*(J*(J*6-15)+10)}function XU(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function UU(J,Z){return J+Math.random()*(Z-J)}function GU(J){return J*(0.5-Math.random())}function EU(J){if(J!==void 0)tQ=J;let Z=tQ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function NU(J){return J*Q5}function FU(J){return J*k9}function DU(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function OU(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function M5(J){return Math.pow(2,Math.floor(Math.log2(J)))}function RU(J,Z,$,K,Q){let{cos:W,sin:H}=Math,Y=W($/2),X=H($/2),U=W((Z+K)/2),G=H((Z+K)/2),E=W((Z-K)/2),N=H((Z-K)/2),F=W((K-Z)/2),R=H((K-Z)/2);switch(Q){case"XYX":J.set(Y*G,X*E,X*N,Y*U);break;case"YZY":J.set(X*N,Y*G,X*E,Y*U);break;case"ZXZ":J.set(X*E,X*N,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*R,X*F,Y*U);break;case"YXY":J.set(X*F,Y*G,X*R,Y*U);break;case"ZYZ":J.set(X*R,X*F,Y*G,Y*U);break;default:e1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Q)}}function HK(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fH(J,Z){if(Z.constructor===Float32Array||typeof Float16Array<"u"&&Z.constructor===Float16Array)return J;let $=HK(Z);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function vH(J,Z){if(Z.constructor===Float32Array||typeof Float16Array<"u"&&Z.constructor===Float16Array)return J;let $=HK(Z);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var Y8={DEG2RAD:Q5,RAD2DEG:k9,generateUUID:x7,clamp:N0,euclideanModulo:WK,mapLinear:$U,inverseLerp:KU,lerp:W5,damp:QU,pingpong:WU,smoothstep:HU,smootherstep:YU,randInt:XU,randFloat:UU,randFloatSpread:GU,seededRandom:EU,degToRad:NU,radToDeg:FU,isPowerOfTwo:DU,ceilPowerOfTwo:OU,floorPowerOfTwo:M5,setQuaternionFromProperEuler:RU,normalize:vH,denormalize:fH};class U1{static{this.prototype.isVector2=!0}constructor(J=0,Z=0){this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,$=this.y,K=J.elements;return this.x=K[0]*Z+K[3]*$+K[6],this.y=K[1]*Z+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=N0(this.x,J.x,Z.x),this.y=N0(this.y,J.y,Z.y),this}clampScalar(J,Z){return this.x=N0(this.x,J,Z),this.y=N0(this.y,J,Z),this}clampLength(J,Z){let $=this.length();return this.divideScalar($||1).multiplyScalar(N0($,J,Z))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let $=this.dot(J)/Z;return Math.acos(N0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,$=this.y-J.y;return Z*Z+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,$){return this.x=J.x+(Z.x-J.x)*$,this.y=J.y+(Z.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let $=Math.cos(Z),K=Math.sin(Z),Q=this.x-J.x,W=this.y-J.y;return this.x=Q*$-W*K+J.x,this.y=Q*K+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class I6{constructor(J=0,Z=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=$,this._w=K}static slerpFlat(J,Z,$,K,Q,W,H){let Y=$[K+0],X=$[K+1],U=$[K+2],G=$[K+3],E=Q[W+0],N=Q[W+1],F=Q[W+2],R=Q[W+3];if(G!==R||Y!==E||X!==N||U!==F){let M=Y*E+X*N+U*F+G*R;if(M<0)E=-E,N=-N,F=-F,R=-R,M=-M;let O=1-H;if(M<0.9995){let D=Math.acos(M),I=Math.sin(D);O=Math.sin(O*D)/I,H=Math.sin(H*D)/I,Y=Y*O+E*H,X=X*O+N*H,U=U*O+F*H,G=G*O+R*H}else{Y=Y*O+E*H,X=X*O+N*H,U=U*O+F*H,G=G*O+R*H;let D=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=D,X*=D,U*=D,G*=D}}J[Z]=Y,J[Z+1]=X,J[Z+2]=U,J[Z+3]=G}static multiplyQuaternionsFlat(J,Z,$,K,Q,W){let H=$[K],Y=$[K+1],X=$[K+2],U=$[K+3],G=Q[W],E=Q[W+1],N=Q[W+2],F=Q[W+3];return J[Z]=H*F+U*G+Y*N-X*E,J[Z+1]=Y*F+U*E+X*G-H*N,J[Z+2]=X*F+U*N+H*E-Y*G,J[Z+3]=U*F-H*G-Y*E-X*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,$,K){return this._x=J,this._y=Z,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:$,_y:K,_z:Q,_order:W}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(K/2),G=H(Q/2),E=Y($/2),N=Y(K/2),F=Y(Q/2);switch(W){case"XYZ":this._x=E*U*G+X*N*F,this._y=X*N*G-E*U*F,this._z=X*U*F+E*N*G,this._w=X*U*G-E*N*F;break;case"YXZ":this._x=E*U*G+X*N*F,this._y=X*N*G-E*U*F,this._z=X*U*F-E*N*G,this._w=X*U*G+E*N*F;break;case"ZXY":this._x=E*U*G-X*N*F,this._y=X*N*G+E*U*F,this._z=X*U*F+E*N*G,this._w=X*U*G-E*N*F;break;case"ZYX":this._x=E*U*G-X*N*F,this._y=X*N*G+E*U*F,this._z=X*U*F-E*N*G,this._w=X*U*G+E*N*F;break;case"YZX":this._x=E*U*G+X*N*F,this._y=X*N*G+E*U*F,this._z=X*U*F-E*N*G,this._w=X*U*G-E*N*F;break;case"XZY":this._x=E*U*G-X*N*F,this._y=X*N*G-E*U*F,this._z=X*U*F+E*N*G,this._w=X*U*G+E*N*F;break;default:e1("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let $=Z/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,$=Z[0],K=Z[4],Q=Z[8],W=Z[1],H=Z[5],Y=Z[9],X=Z[2],U=Z[6],G=Z[10],E=$+H+G;if(E>0){let N=0.5/Math.sqrt(E+1);this._w=0.25/N,this._x=(U-Y)*N,this._y=(Q-X)*N,this._z=(W-K)*N}else if($>H&&$>G){let N=2*Math.sqrt(1+$-H-G);this._w=(U-Y)/N,this._x=0.25*N,this._y=(K+W)/N,this._z=(Q+X)/N}else if(H>G){let N=2*Math.sqrt(1+H-$-G);this._w=(Q-X)/N,this._x=(K+W)/N,this._y=0.25*N,this._z=(Y+U)/N}else{let N=2*Math.sqrt(1+G-$-H);this._w=(W-K)/N,this._x=(Q+X)/N,this._y=(Y+U)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let $=J.dot(Z)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(N0(this.dot(J),-1,1)))}rotateTowards(J,Z){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Z/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:$,_y:K,_z:Q,_w:W}=J,H=Z._x,Y=Z._y,X=Z._z,U=Z._w;return this._x=$*U+W*H+K*X-Q*Y,this._y=K*U+W*Y+Q*H-$*X,this._z=Q*U+W*X+$*Y-K*H,this._w=W*U-$*H-K*Y-Q*X,this._onChangeCallback(),this}slerp(J,Z){let{_x:$,_y:K,_z:Q,_w:W}=J,H=this.dot(J);if(H<0)$=-$,K=-K,Q=-Q,W=-W,H=-H;let Y=1-Z;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Z=Math.sin(Z*X)/U,this._x=this._x*Y+$*Z,this._y=this._y*Y+K*Z,this._z=this._z*Y+Q*Z,this._w=this._w*Y+W*Z,this._onChangeCallback()}else this._x=this._x*Y+$*Z,this._y=this._y*Y+K*Z,this._z=this._z*Y+Q*Z,this._w=this._w*Y+W*Z,this.normalize();return this}slerpQuaternions(J,Z,$){return this.copy(J).slerp(Z,$)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Q=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Q*Math.sin(Z),Q*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class g{static{this.prototype.isVector3=!0}constructor(J=0,Z=0,$=0){this.x=J,this.y=Z,this.z=$}set(J,Z,$){if($===void 0)$=this.z;return this.x=J,this.y=Z,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(eQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(eQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,$=this.y,K=this.z,Q=J.elements;return this.x=Q[0]*Z+Q[3]*$+Q[6]*K,this.y=Q[1]*Z+Q[4]*$+Q[7]*K,this.z=Q[2]*Z+Q[5]*$+Q[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,$=this.y,K=this.z,Q=J.elements,W=1/(Q[3]*Z+Q[7]*$+Q[11]*K+Q[15]);return this.x=(Q[0]*Z+Q[4]*$+Q[8]*K+Q[12])*W,this.y=(Q[1]*Z+Q[5]*$+Q[9]*K+Q[13])*W,this.z=(Q[2]*Z+Q[6]*$+Q[10]*K+Q[14])*W,this}applyQuaternion(J){let Z=this.x,$=this.y,K=this.z,Q=J.x,W=J.y,H=J.z,Y=J.w,X=2*(W*K-H*$),U=2*(H*Z-Q*K),G=2*(Q*$-W*Z);return this.x=Z+Y*X+W*G-H*U,this.y=$+Y*U+H*X-Q*G,this.z=K+Y*G+Q*U-W*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,$=this.y,K=this.z,Q=J.elements;return this.x=Q[0]*Z+Q[4]*$+Q[8]*K,this.y=Q[1]*Z+Q[5]*$+Q[9]*K,this.z=Q[2]*Z+Q[6]*$+Q[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=N0(this.x,J.x,Z.x),this.y=N0(this.y,J.y,Z.y),this.z=N0(this.z,J.z,Z.z),this}clampScalar(J,Z){return this.x=N0(this.x,J,Z),this.y=N0(this.y,J,Z),this.z=N0(this.z,J,Z),this}clampLength(J,Z){let $=this.length();return this.divideScalar($||1).multiplyScalar(N0($,J,Z))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,$){return this.x=J.x+(Z.x-J.x)*$,this.y=J.y+(Z.y-J.y)*$,this.z=J.z+(Z.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:$,y:K,z:Q}=J,W=Z.x,H=Z.y,Y=Z.z;return this.x=K*Y-Q*H,this.y=Q*W-$*Y,this.z=$*H-K*W,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let $=J.dot(this)/Z;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return AZ.copy(this).projectOnVector(J),this.sub(AZ)}reflect(J){return this.sub(AZ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let $=this.dot(J)/Z;return Math.acos(N0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Z*Z+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,$){let K=Math.sin(Z)*J;return this.x=K*Math.sin($),this.y=Math.cos(Z)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,$){return this.x=J*Math.sin(Z),this.y=$,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=$,this.z=K,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,$=Math.sqrt(1-Z*Z);return this.x=$*Math.cos(J),this.y=Z,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var AZ=new g,eQ=new I6;class Q0{static{this.prototype.isMatrix3=!0}constructor(J,Z,$,K,Q,W,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,$,K,Q,W,H,Y,X)}set(J,Z,$,K,Q,W,H,Y,X){let U=this.elements;return U[0]=J,U[1]=K,U[2]=H,U[3]=Z,U[4]=Q,U[5]=Y,U[6]=$,U[7]=W,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,$=J.elements;return Z[0]=$[0],Z[1]=$[1],Z[2]=$[2],Z[3]=$[3],Z[4]=$[4],Z[5]=$[5],Z[6]=$[6],Z[7]=$[7],Z[8]=$[8],this}extractBasis(J,Z,$){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let $=J.elements,K=Z.elements,Q=this.elements,W=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],G=$[7],E=$[2],N=$[5],F=$[8],R=K[0],M=K[3],O=K[6],D=K[1],I=K[4],B=K[7],V=K[2],k=K[5],z=K[8];return Q[0]=W*R+H*D+Y*V,Q[3]=W*M+H*I+Y*k,Q[6]=W*O+H*B+Y*z,Q[1]=X*R+U*D+G*V,Q[4]=X*M+U*I+G*k,Q[7]=X*O+U*B+G*z,Q[2]=E*R+N*D+F*V,Q[5]=E*M+N*I+F*k,Q[8]=E*O+N*B+F*z,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],$=J[1],K=J[2],Q=J[3],W=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Z*W*U-Z*H*X-$*Q*U+$*H*Y+K*Q*X-K*W*Y}invert(){let J=this.elements,Z=J[0],$=J[1],K=J[2],Q=J[3],W=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=U*W-H*X,E=H*Y-U*Q,N=X*Q-W*Y,F=Z*G+$*E+K*N;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/F;return J[0]=G*R,J[1]=(K*X-U*$)*R,J[2]=(H*$-K*W)*R,J[3]=E*R,J[4]=(U*Z-K*Y)*R,J[5]=(K*Q-H*Z)*R,J[6]=N*R,J[7]=($*Y-X*Z)*R,J[8]=(W*Z-$*Q)*R,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,$,K,Q,W,H){let Y=Math.cos(Q),X=Math.sin(Q);return this.set($*Y,$*X,-$*(Y*W+X*H)+W+J,-K*X,K*Y,-K*(-X*W+Y*H)+H+Z,0,0,1),this}scale(J,Z){return l6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(TZ.makeScale(J,Z)),this}rotate(J){return l6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(TZ.makeRotation(-J)),this}translate(J,Z){return l6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(TZ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(Z,-$,0,$,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Z[K]!==$[K])return!1;return!0}fromArray(J,Z=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Z];return this}toArray(J=[],Z=0){let $=this.elements;return J[Z]=$[0],J[Z+1]=$[1],J[Z+2]=$[2],J[Z+3]=$[3],J[Z+4]=$[4],J[Z+5]=$[5],J[Z+6]=$[6],J[Z+7]=$[7],J[Z+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var TZ=new Q0,JW=new Q0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ZW=new Q0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function qU(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Q,W,H){if(this.enabled===!1||W===H||!W||!H)return Q;if(this.spaces[W].transfer==="srgb")Q.r=v8(Q.r),Q.g=v8(Q.g),Q.b=v8(Q.b);if(this.spaces[W].primaries!==this.spaces[H].primaries)Q.applyMatrix3(this.spaces[W].toXYZ),Q.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Q.r=B9(Q.r),Q.g=B9(Q.g),Q.b=B9(Q.b);return Q},workingToColorSpace:function(Q,W){return this.convert(Q,this.workingColorSpace,W)},colorSpaceToWorking:function(Q,W){return this.convert(Q,W,this.workingColorSpace)},getPrimaries:function(Q){return this.spaces[Q].primaries},getTransfer:function(Q){if(Q==="")return"linear";return this.spaces[Q].transfer},getToneMappingMode:function(Q){return this.spaces[Q].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Q,W=this.workingColorSpace){return Q.fromArray(this.spaces[W].luminanceCoefficients)},define:function(Q){Object.assign(this.spaces,Q)},_getMatrix:function(Q,W,H){return Q.copy(this.spaces[H].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(Q){return this.spaces[Q].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Q=this.workingColorSpace){return this.spaces[Q].workingColorSpaceConfig.unpackColorSpace}},Z=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Z,whitePoint:K,transfer:"linear",toXYZ:JW,fromXYZ:ZW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Z,whitePoint:K,transfer:"srgb",toXYZ:JW,fromXYZ:ZW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var M0=qU();function v8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function B9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var X9;class YK{static getDataURL(J,Z="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(X9===void 0)X9=X5("canvas");X9.width=J.width,X9.height=J.height;let K=X9.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=X9}return $.toDataURL(Z)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=X5("canvas");Z.width=J.width,Z.height=J.height;let $=Z.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Q=K.data;for(let W=0;W<Q.length;W++)Q[W]=v8(Q[W]/255)*255;return $.putImageData(K,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let $=0;$<Z.length;$++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[$]=Math.floor(v8(Z[$]/255)*255);else Z[$]=v8(Z[$]);return{data:Z,width:J.width,height:J.height}}else return e1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var MU=0;class L5{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:MU++}),this.uuid=x7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Z=this.data;if(typeof HTMLVideoElement<"u"&&Z instanceof HTMLVideoElement)J.set(Z.videoWidth,Z.videoHeight,0);else if(typeof VideoFrame<"u"&&Z instanceof VideoFrame)J.set(Z.displayWidth,Z.displayHeight,0);else if(Z!==null)J.set(Z.width||0,Z.height||0,Z.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Q;if(Array.isArray(K)){Q=[];for(let W=0,H=K.length;W<H;W++)if(K[W].isDataTexture)Q.push(wZ(K[W].image));else Q.push(wZ(K[W]))}else Q=wZ(K);$.url=Q}if(!Z)J.images[this.uuid]=$;return $}}function wZ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return YK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return e1("Texture: Unable to serialize Texture."),{}}var LU=0,SZ=new g;class E6 extends b8{constructor(J=E6.DEFAULT_IMAGE,Z=E6.DEFAULT_MAPPING,$=1001,K=1001,Q=1006,W=1008,H=1023,Y=1009,X=E6.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:LU++}),this.uuid=x7(),this.name="",this.source=new L5(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Q,this.minFilter=W,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new U1(0,0),this.repeat=new U1(1,1),this.center=new U1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(SZ).x}get height(){return this.source.getSize(SZ).y}get depth(){return this.source.getSize(SZ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Z in J){let $=J[Z];if($===void 0){e1(`Texture.setValues(): parameter '${Z}' has value of undefined.`);continue}let K=this[Z];if(K===void 0){e1(`Texture.setValues(): property '${Z}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Z]=$}}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Z)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}E6.DEFAULT_IMAGE=null;E6.DEFAULT_MAPPING=300;E6.DEFAULT_ANISOTROPY=1;class f0{static{this.prototype.isVector4=!0}constructor(J=0,Z=0,$=0,K=1){this.x=J,this.y=Z,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,$,K){return this.x=J,this.y=Z,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,$=this.y,K=this.z,Q=this.w,W=J.elements;return this.x=W[0]*Z+W[4]*$+W[8]*K+W[12]*Q,this.y=W[1]*Z+W[5]*$+W[9]*K+W[13]*Q,this.z=W[2]*Z+W[6]*$+W[10]*K+W[14]*Q,this.w=W[3]*Z+W[7]*$+W[11]*K+W[15]*Q,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Z=N0(J.w,-1,1);this.w=2*Math.acos(Z);let $=Math.sqrt(1-Z*Z);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Z,$,K,Q,W=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],E=Y[1],N=Y[5],F=Y[9],R=Y[2],M=Y[6],O=Y[10];if(Math.abs(U-E)<0.01&&Math.abs(G-R)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+R)<0.1&&Math.abs(F+M)<0.1&&Math.abs(X+N+O-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let I=(X+1)/2,B=(N+1)/2,V=(O+1)/2,k=(U+E)/4,z=(G+R)/4,q=(F+M)/4;if(I>B&&I>V)if(I<0.01)$=0,K=0.707106781,Q=0.707106781;else $=Math.sqrt(I),K=k/$,Q=z/$;else if(B>V)if(B<0.01)$=0.707106781,K=0,Q=0.707106781;else K=Math.sqrt(B),$=k/K,Q=q/K;else if(V<0.01)$=0.707106781,K=0.707106781,Q=0;else Q=Math.sqrt(V),$=z/Q,K=q/Q;return this.set($,K,Q,Z),this}let D=Math.sqrt((M-F)*(M-F)+(G-R)*(G-R)+(E-U)*(E-U));if(Math.abs(D)<0.001)D=1;return this.x=(M-F)/D,this.y=(G-R)/D,this.z=(E-U)/D,this.w=Math.acos((X+N+O-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=N0(this.x,J.x,Z.x),this.y=N0(this.y,J.y,Z.y),this.z=N0(this.z,J.z,Z.z),this.w=N0(this.w,J.w,Z.w),this}clampScalar(J,Z){return this.x=N0(this.x,J,Z),this.y=N0(this.y,J,Z),this.z=N0(this.z,J,Z),this.w=N0(this.w,J,Z),this}clampLength(J,Z){let $=this.length();return this.divideScalar($||1).multiplyScalar(N0($,J,Z))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,$){return this.x=J.x+(Z.x-J.x)*$,this.y=J.y+(Z.y-J.y)*$,this.z=J.z+(Z.z-J.z)*$,this.w=J.w+(Z.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class XK extends b8{constructor(J=1,Z=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=$.depth,this.scissor=new f0(0,0,J,Z),this.scissorTest=!1,this.viewport=new f0(0,0,J,Z),this.textures=[];let K=$.count;for(let Q=0;Q<K;Q++)this.textures[Q]=new E6({width:J,height:Z,depth:$.depth}),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Z={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Z.mapping=J.mapping;if(J.wrapS!==void 0)Z.wrapS=J.wrapS;if(J.wrapT!==void 0)Z.wrapT=J.wrapT;if(J.wrapR!==void 0)Z.wrapR=J.wrapR;if(J.magFilter!==void 0)Z.magFilter=J.magFilter;if(J.minFilter!==void 0)Z.minFilter=J.minFilter;if(J.format!==void 0)Z.format=J.format;if(J.type!==void 0)Z.type=J.type;if(J.anisotropy!==void 0)Z.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Z.colorSpace=J.colorSpace;if(J.flipY!==void 0)Z.flipY=J.flipY;if(J.generateMipmaps!==void 0)Z.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Z.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Z.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Z)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Z,$=1){if(this.width!==J||this.height!==Z||this.depth!==$){this.width=J,this.height=Z,this.depth=$;for(let Q=0,W=this.textures.length;Q<W;Q++){let H=this.textures[Q],Y=H.images?H.images[0]:H.image;if(Y.width=J,Y.height=Z,Y.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=Y.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Z,K.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Z=0,$=J.textures.length;Z<$;Z++){this.textures[Z]=J.textures[Z].clone(),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;let K=Object.assign({},J.textures[Z].image);this.textures[Z].source=new L5(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Z=J.depthTexture.clone();Z.renderTarget=null,this.depthTexture=Z}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class s6 extends XK{constructor(J=1,Z=1,$={}){super(J,Z,$);this.isWebGLRenderTarget=!0}}class vJ extends E6{constructor(J=null,Z=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class UK extends E6{constructor(J=null,Z=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class P0{static{this.prototype.isMatrix4=!0}constructor(J,Z,$,K,Q,W,H,Y,X,U,G,E,N,F,R,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,$,K,Q,W,H,Y,X,U,G,E,N,F,R,M)}set(J,Z,$,K,Q,W,H,Y,X,U,G,E,N,F,R,M){let O=this.elements;return O[0]=J,O[4]=Z,O[8]=$,O[12]=K,O[1]=Q,O[5]=W,O[9]=H,O[13]=Y,O[2]=X,O[6]=U,O[10]=G,O[14]=E,O[3]=N,O[7]=F,O[11]=R,O[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new P0().fromArray(this.elements)}copy(J){let Z=this.elements,$=J.elements;return Z[0]=$[0],Z[1]=$[1],Z[2]=$[2],Z[3]=$[3],Z[4]=$[4],Z[5]=$[5],Z[6]=$[6],Z[7]=$[7],Z[8]=$[8],Z[9]=$[9],Z[10]=$[10],Z[11]=$[11],Z[12]=$[12],Z[13]=$[13],Z[14]=$[14],Z[15]=$[15],this}copyPosition(J){let Z=this.elements,$=J.elements;return Z[12]=$[12],Z[13]=$[13],Z[14]=$[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,$){if(this.determinantAffine()===0)return J.set(1,0,0),Z.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Z,$){return this.set(J.x,Z.x,$.x,0,J.y,Z.y,$.y,0,J.z,Z.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Z=this.elements,$=J.elements,K=1/U9.setFromMatrixColumn(J,0).length(),Q=1/U9.setFromMatrixColumn(J,1).length(),W=1/U9.setFromMatrixColumn(J,2).length();return Z[0]=$[0]*K,Z[1]=$[1]*K,Z[2]=$[2]*K,Z[3]=0,Z[4]=$[4]*Q,Z[5]=$[5]*Q,Z[6]=$[6]*Q,Z[7]=0,Z[8]=$[8]*W,Z[9]=$[9]*W,Z[10]=$[10]*W,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,$=J.x,K=J.y,Q=J.z,W=Math.cos($),H=Math.sin($),Y=Math.cos(K),X=Math.sin(K),U=Math.cos(Q),G=Math.sin(Q);if(J.order==="XYZ"){let E=W*U,N=W*G,F=H*U,R=H*G;Z[0]=Y*U,Z[4]=-Y*G,Z[8]=X,Z[1]=N+F*X,Z[5]=E-R*X,Z[9]=-H*Y,Z[2]=R-E*X,Z[6]=F+N*X,Z[10]=W*Y}else if(J.order==="YXZ"){let E=Y*U,N=Y*G,F=X*U,R=X*G;Z[0]=E+R*H,Z[4]=F*H-N,Z[8]=W*X,Z[1]=W*G,Z[5]=W*U,Z[9]=-H,Z[2]=N*H-F,Z[6]=R+E*H,Z[10]=W*Y}else if(J.order==="ZXY"){let E=Y*U,N=Y*G,F=X*U,R=X*G;Z[0]=E-R*H,Z[4]=-W*G,Z[8]=F+N*H,Z[1]=N+F*H,Z[5]=W*U,Z[9]=R-E*H,Z[2]=-W*X,Z[6]=H,Z[10]=W*Y}else if(J.order==="ZYX"){let E=W*U,N=W*G,F=H*U,R=H*G;Z[0]=Y*U,Z[4]=F*X-N,Z[8]=E*X+R,Z[1]=Y*G,Z[5]=R*X+E,Z[9]=N*X-F,Z[2]=-X,Z[6]=H*Y,Z[10]=W*Y}else if(J.order==="YZX"){let E=W*Y,N=W*X,F=H*Y,R=H*X;Z[0]=Y*U,Z[4]=R-E*G,Z[8]=F*G+N,Z[1]=G,Z[5]=W*U,Z[9]=-H*U,Z[2]=-X*U,Z[6]=N*G+F,Z[10]=E-R*G}else if(J.order==="XZY"){let E=W*Y,N=W*X,F=H*Y,R=H*X;Z[0]=Y*U,Z[4]=-G,Z[8]=X*U,Z[1]=E*G+R,Z[5]=W*U,Z[9]=N*G-F,Z[2]=F*G-N,Z[6]=H*U,Z[10]=R*G+E}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(VU,J,IU)}lookAt(J,Z,$){let K=this.elements;if(T6.subVectors(J,Z),T6.lengthSq()===0)T6.z=1;if(T6.normalize(),$7.crossVectors($,T6),$7.lengthSq()===0){if(Math.abs($.z)===1)T6.x+=0.0001;else T6.z+=0.0001;T6.normalize(),$7.crossVectors($,T6)}return $7.normalize(),o5.crossVectors(T6,$7),K[0]=$7.x,K[4]=o5.x,K[8]=T6.x,K[1]=$7.y,K[5]=o5.y,K[9]=T6.y,K[2]=$7.z,K[6]=o5.z,K[10]=T6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let $=J.elements,K=Z.elements,Q=this.elements,W=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],G=$[5],E=$[9],N=$[13],F=$[2],R=$[6],M=$[10],O=$[14],D=$[3],I=$[7],B=$[11],V=$[15],k=K[0],z=K[4],q=K[8],L=K[12],A=K[1],w=K[5],T=K[9],j=K[13],y=K[2],x=K[6],h=K[10],o=K[14],f=K[3],l=K[7],u=K[11],i=K[15];return Q[0]=W*k+H*A+Y*y+X*f,Q[4]=W*z+H*w+Y*x+X*l,Q[8]=W*q+H*T+Y*h+X*u,Q[12]=W*L+H*j+Y*o+X*i,Q[1]=U*k+G*A+E*y+N*f,Q[5]=U*z+G*w+E*x+N*l,Q[9]=U*q+G*T+E*h+N*u,Q[13]=U*L+G*j+E*o+N*i,Q[2]=F*k+R*A+M*y+O*f,Q[6]=F*z+R*w+M*x+O*l,Q[10]=F*q+R*T+M*h+O*u,Q[14]=F*L+R*j+M*o+O*i,Q[3]=D*k+I*A+B*y+V*f,Q[7]=D*z+I*w+B*x+V*l,Q[11]=D*q+I*T+B*h+V*u,Q[15]=D*L+I*j+B*o+V*i,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],$=J[4],K=J[8],Q=J[12],W=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],E=J[10],N=J[14],F=J[3],R=J[7],M=J[11],O=J[15],D=Y*N-X*E,I=H*N-X*G,B=H*E-Y*G,V=W*N-X*U,k=W*E-Y*U,z=W*G-H*U;return Z*(R*D-M*I+O*B)-$*(F*D-M*V+O*k)+K*(F*I-R*V+O*z)-Q*(F*B-R*k+M*z)}determinantAffine(){let J=this.elements,Z=J[0],$=J[4],K=J[8],Q=J[1],W=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Z*(W*U-H*X)-$*(Q*U-H*Y)+K*(Q*X-W*Y)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Z,K[14]=$;return this}invert(){let J=this.elements,Z=J[0],$=J[1],K=J[2],Q=J[3],W=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],E=J[10],N=J[11],F=J[12],R=J[13],M=J[14],O=J[15],D=Z*H-$*W,I=Z*Y-K*W,B=Z*X-Q*W,V=$*Y-K*H,k=$*X-Q*H,z=K*X-Q*Y,q=U*R-G*F,L=U*M-E*F,A=U*O-N*F,w=G*M-E*R,T=G*O-N*R,j=E*O-N*M,y=D*j-I*T+B*w+V*A-k*L+z*q;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/y;return J[0]=(H*j-Y*T+X*w)*x,J[1]=(K*T-$*j-Q*w)*x,J[2]=(R*z-M*k+O*V)*x,J[3]=(E*k-G*z-N*V)*x,J[4]=(Y*A-W*j-X*L)*x,J[5]=(Z*j-K*A+Q*L)*x,J[6]=(M*B-F*z-O*I)*x,J[7]=(U*z-E*B+N*I)*x,J[8]=(W*T-H*A+X*q)*x,J[9]=($*A-Z*T-Q*q)*x,J[10]=(F*k-R*B+O*D)*x,J[11]=(G*B-U*k-N*D)*x,J[12]=(H*L-W*w-Y*q)*x,J[13]=(Z*w-$*L+K*q)*x,J[14]=(R*I-F*V-M*D)*x,J[15]=(U*V-G*I+E*D)*x,this}scale(J){let Z=this.elements,$=J.x,K=J.y,Q=J.z;return Z[0]*=$,Z[4]*=K,Z[8]*=Q,Z[1]*=$,Z[5]*=K,Z[9]*=Q,Z[2]*=$,Z[6]*=K,Z[10]*=Q,Z[3]*=$,Z[7]*=K,Z[11]*=Q,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,$,K))}makeTranslation(J,Z,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Z,-$,0,0,$,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(Z,0,$,0,0,1,0,0,-$,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(Z,-$,0,0,$,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let $=Math.cos(Z),K=Math.sin(Z),Q=1-$,W=J.x,H=J.y,Y=J.z,X=Q*W,U=Q*H;return this.set(X*W+$,X*H-K*Y,X*Y+K*H,0,X*H+K*Y,U*H+$,U*Y-K*W,0,X*Y-K*H,U*Y+K*W,Q*Y*Y+$,0,0,0,0,1),this}makeScale(J,Z,$){return this.set(J,0,0,0,0,Z,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Z,$,K,Q,W){return this.set(1,$,Q,0,J,1,W,0,Z,K,1,0,0,0,0,1),this}compose(J,Z,$){let K=this.elements,Q=Z._x,W=Z._y,H=Z._z,Y=Z._w,X=Q+Q,U=W+W,G=H+H,E=Q*X,N=Q*U,F=Q*G,R=W*U,M=W*G,O=H*G,D=Y*X,I=Y*U,B=Y*G,V=$.x,k=$.y,z=$.z;return K[0]=(1-(R+O))*V,K[1]=(N+B)*V,K[2]=(F-I)*V,K[3]=0,K[4]=(N-B)*k,K[5]=(1-(E+O))*k,K[6]=(M+D)*k,K[7]=0,K[8]=(F+I)*z,K[9]=(M-D)*z,K[10]=(1-(E+R))*z,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Z,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Q=this.determinantAffine();if(Q===0)return $.set(1,1,1),Z.identity(),this;let W=U9.set(K[0],K[1],K[2]).length(),H=U9.set(K[4],K[5],K[6]).length(),Y=U9.set(K[8],K[9],K[10]).length();if(Q<0)W=-W;$8.copy(this);let X=1/W,U=1/H,G=1/Y;return $8.elements[0]*=X,$8.elements[1]*=X,$8.elements[2]*=X,$8.elements[4]*=U,$8.elements[5]*=U,$8.elements[6]*=U,$8.elements[8]*=G,$8.elements[9]*=G,$8.elements[10]*=G,Z.setFromRotationMatrix($8),$.x=W,$.y=H,$.z=Y,this}makePerspective(J,Z,$,K,Q,W,H=2000,Y=!1){let X=this.elements,U=2*Q/(Z-J),G=2*Q/($-K),E=(Z+J)/(Z-J),N=($+K)/($-K),F,R;if(Y)F=Q/(W-Q),R=W*Q/(W-Q);else if(H===2000)F=-(W+Q)/(W-Q),R=-2*W*Q/(W-Q);else if(H===2001)F=-W/(W-Q),R=-W*Q/(W-Q);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=G,X[9]=N,X[13]=0,X[2]=0,X[6]=0,X[10]=F,X[14]=R,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Z,$,K,Q,W,H=2000,Y=!1){let X=this.elements,U=2/(Z-J),G=2/($-K),E=-(Z+J)/(Z-J),N=-($+K)/($-K),F,R;if(Y)F=1/(W-Q),R=W/(W-Q);else if(H===2000)F=-2/(W-Q),R=-(W+Q)/(W-Q);else if(H===2001)F=-1/(W-Q),R=-Q/(W-Q);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=G,X[9]=0,X[13]=N,X[2]=0,X[6]=0,X[10]=F,X[14]=R,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Z=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Z[K]!==$[K])return!1;return!0}fromArray(J,Z=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Z];return this}toArray(J=[],Z=0){let $=this.elements;return J[Z]=$[0],J[Z+1]=$[1],J[Z+2]=$[2],J[Z+3]=$[3],J[Z+4]=$[4],J[Z+5]=$[5],J[Z+6]=$[6],J[Z+7]=$[7],J[Z+8]=$[8],J[Z+9]=$[9],J[Z+10]=$[10],J[Z+11]=$[11],J[Z+12]=$[12],J[Z+13]=$[13],J[Z+14]=$[14],J[Z+15]=$[15],J}}var U9=new g,$8=new P0,VU=new g(0,0,0),IU=new g(1,1,1),$7=new g,o5=new g,T6=new g,$W=new P0,KW=new I6;class j6{constructor(J=0,Z=0,$=0,K=j6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,$,K=this._order){return this._x=J,this._y=Z,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,$=!0){let K=J.elements,Q=K[0],W=K[4],H=K[8],Y=K[1],X=K[5],U=K[9],G=K[2],E=K[6],N=K[10];switch(Z){case"XYZ":if(this._y=Math.asin(N0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,N),this._z=Math.atan2(-W,Q);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-N0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,N),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Q),this._z=0;break;case"ZXY":if(this._x=Math.asin(N0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,N),this._z=Math.atan2(-W,X);else this._y=0,this._z=Math.atan2(Y,Q);break;case"ZYX":if(this._y=Math.asin(-N0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,N),this._z=Math.atan2(Y,Q);else this._x=0,this._z=Math.atan2(-W,X);break;case"YZX":if(this._z=Math.asin(N0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Q);else this._x=0,this._y=Math.atan2(H,N);break;case"XZY":if(this._z=Math.asin(-N0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(H,Q);else this._x=Math.atan2(-U,N),this._y=0;break;default:e1("Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,$){return $W.makeRotationFromQuaternion(J),this.setFromRotationMatrix($W,Z,$)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return KW.setFromEuler(this),this.setFromQuaternion(KW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}j6.DEFAULT_ORDER="XYZ";class V5{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var BU=0,QW=new g,G9=new I6,A8=new P0,a5=new g,r9=new g,zU=new g,kU=new I6,WW=new g(1,0,0),HW=new g(0,1,0),YW=new g(0,0,1),XW={type:"added"},CU={type:"removed"},E9={type:"childadded",child:null},jZ={type:"childremoved",child:null},fZ=!0,vZ=!0;class q6 extends b8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:BU++}),this.uuid=x7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=q6.DEFAULT_UP.clone();let J=new g,Z=new j6,$=new I6,K=new g(1,1,1);function Q(){$.setFromEuler(Z,!1)}function W(){Z.setFromQuaternion($,void 0,!1)}Z._onChange(Q),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new P0},normalMatrix:{value:new Q0}}),this.matrix=new P0,this.matrixWorld=new P0,this.matrixAutoUpdate=fZ,this.matrixWorldAutoUpdate=vZ,this.matrixWorldNeedsUpdate=!1,this.layers=new V5,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return G9.setFromAxisAngle(J,Z),this.quaternion.multiply(G9),this}rotateOnWorldAxis(J,Z){return G9.setFromAxisAngle(J,Z),this.quaternion.premultiply(G9),this}rotateX(J){return this.rotateOnAxis(WW,J)}rotateY(J){return this.rotateOnAxis(HW,J)}rotateZ(J){return this.rotateOnAxis(YW,J)}translateOnAxis(J,Z){return QW.copy(J).applyQuaternion(this.quaternion),this.position.add(QW.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(WW,J)}translateY(J){return this.translateOnAxis(HW,J)}translateZ(J){return this.translateOnAxis(YW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(A8.copy(this.matrixWorld).invert())}lookAt(J,Z,$){if(J.isVector3)a5.copy(J);else a5.set(J,Z,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),r9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)A8.lookAt(r9,a5,this.up);else A8.lookAt(a5,r9,this.up);if(this.quaternion.setFromRotationMatrix(A8),K)A8.extractRotation(K.matrixWorld),G9.setFromRotationMatrix(A8),this.quaternion.premultiply(G9.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return t1("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XW),E9.child=J,this.dispatchEvent(E9),E9.child=null;else t1("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(CU),jZ.child=J,this.dispatchEvent(jZ),jZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),A8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),A8.multiply(J.parent.matrixWorld);return J.applyMatrix4(A8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XW),E9.child=J,this.dispatchEvent(E9),E9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let $=0,K=this.children.length;$<K;$++){let W=this.children[$].getObjectByProperty(J,Z);if(W!==void 0)return W}return}getObjectsByProperty(J,Z,$=[]){if(this[J]===Z)$.push(this);let K=this.children;for(let Q=0,W=K.length;Q<W;Q++)K[Q].getObjectsByProperty(J,Z,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(r9,J,zU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(r9,kU,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Z=this.children;for(let $=0,K=Z.length;$<K;$++)Z[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let $=0,K=Z.length;$<K;$++)Z[$].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Z,y:$,z:K}=J,Q=this.matrix.elements;Q[12]+=Z-Q[0]*Z-Q[4]*$-Q[8]*K,Q[13]+=$-Q[1]*Z-Q[5]*$-Q[9]*K,Q[14]+=K-Q[2]*Z-Q[6]*$-Q[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let $=0,K=Z.length;$<K;$++)Z[$].updateMatrixWorld(J)}updateWorldMatrix(J,Z,$=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Z===!0){let Q=this.children;for(let W=0,H=Q.length;W<H;W++)Q[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Z=J===void 0||typeof J==="string",$={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((H)=>({...H})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Q(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Q(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Q(J.shapes,G)}else Q(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Q(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Q(J.materials,this.material[Y]));K.material=H}else K.material=Q(J.materials,this.material);if(this.children.length>0){K.children=[];for(let H=0;H<this.children.length;H++)K.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];K.animations.push(Q(J.animations,Y))}}if(Z){let H=W(J.geometries),Y=W(J.materials),X=W(J.textures),U=W(J.images),G=W(J.shapes),E=W(J.skeletons),N=W(J.animations),F=W(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(N.length>0)$.animations=N;if(F.length>0)$.nodes=F}return $.object=K,$;function W(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return l6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fZ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){l6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fZ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return l6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vZ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){l6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vZ=J}}q6.DEFAULT_UP=new g(0,1,0);class K0 extends q6{constructor(){super();this.isGroup=!0,this.type="Group"}}var _U={type:"move"};class I5{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new K0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new K0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new g,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new g;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new K0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new g,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new g,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let $ of J.hand.values())this._getHandJoint(Z,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,$){let K=null,Q=null,W=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(X&&J.hand){W=!0;for(let R of J.hand.values()){let M=Z.getJointPose(R,$),O=this._getHandJoint(X,R);if(M!==null)O.matrix.fromArray(M.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=M.radius;O.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],E=U.position.distanceTo(G.position),N=0.02,F=0.005;if(X.inputState.pinching&&E>N+F)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=N-F)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Q=Z.getPose(J.gripSpace,$),Q!==null){if(Y.matrix.fromArray(Q.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Q.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Q.linearVelocity);else Y.hasLinearVelocity=!1;if(Q.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Q.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(K=Z.getPose(J.targetRaySpace,$),K===null&&Q!==null)K=Q;if(K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(_U)}}}if(H!==null)H.visible=K!==null;if(Y!==null)Y.visible=Q!==null;if(X!==null)X.visible=W!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let $=new K0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Z.jointName]=$,J.add($)}return J.joints[Z.jointName]}}var yH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},K8={h:0,s:0,l:0},I7={h:0,s:0,l:0};function yZ(J,Z,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Z-J)*6*$;if($<0.5)return Z;if($<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-$);return J}class U0{constructor(J,Z,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,$)}set(J,Z,$){if(Z===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Z,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,M0.colorSpaceToWorking(this,Z),this}setRGB(J,Z,$,K=M0.workingColorSpace){return this.r=J,this.g=Z,this.b=$,M0.colorSpaceToWorking(this,K),this}setHSL(J,Z,$,K=M0.workingColorSpace){if(J=WK(J,1),Z=N0(Z,0,1),$=N0($,0,1),Z===0)this.r=this.g=this.b=$;else{let Q=$<=0.5?$*(1+Z):$+Z-$*Z,W=2*$-Q;this.r=yZ(W,Q,J+0.3333333333333333),this.g=yZ(W,Q,J),this.b=yZ(W,Q,J-0.3333333333333333)}return M0.colorSpaceToWorking(this,K),this}setStyle(J,Z="srgb"){function $(Q){if(Q===void 0)return;if(parseFloat(Q)<1)e1("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Q,W=K[1],H=K[2];switch(W){case"rgb":case"rgba":if(Q=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Q[4]),this.setRGB(Math.min(255,parseInt(Q[1],10))/255,Math.min(255,parseInt(Q[2],10))/255,Math.min(255,parseInt(Q[3],10))/255,Z);if(Q=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Q[4]),this.setRGB(Math.min(100,parseFloat(Q[1]))/100,Math.min(100,parseFloat(Q[2]))/100,Math.min(100,parseFloat(Q[3]))/100,Z);break;case"hsl":case"hsla":if(Q=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Q[4]),this.setHSL(parseFloat(Q[1])/360,parseFloat(Q[2])/100,parseFloat(Q[3])/100,Z);break;default:e1("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Q=K[1],W=Q.length;if(W===3)return this.setRGB(parseInt(Q.charAt(0),16)/15,parseInt(Q.charAt(1),16)/15,parseInt(Q.charAt(2),16)/15,Z);else if(W===6)return this.setHex(parseInt(Q,16),Z);else e1("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let $=yH[J.toLowerCase()];if($!==void 0)this.setHex($,Z);else e1("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=v8(J.r),this.g=v8(J.g),this.b=v8(J.b),this}copyLinearToSRGB(J){return this.r=B9(J.r),this.g=B9(J.g),this.b=B9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return M0.workingToColorSpace(R6.copy(this),J),Math.round(N0(R6.r*255,0,255))*65536+Math.round(N0(R6.g*255,0,255))*256+Math.round(N0(R6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=M0.workingColorSpace){M0.workingToColorSpace(R6.copy(this),Z);let{r:$,g:K,b:Q}=R6,W=Math.max($,K,Q),H=Math.min($,K,Q),Y,X,U=(H+W)/2;if(H===W)Y=0,X=0;else{let G=W-H;switch(X=U<=0.5?G/(W+H):G/(2-W-H),W){case $:Y=(K-Q)/G+(K<Q?6:0);break;case K:Y=(Q-$)/G+2;break;case Q:Y=($-K)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Z=M0.workingColorSpace){return M0.workingToColorSpace(R6.copy(this),Z),J.r=R6.r,J.g=R6.g,J.b=R6.b,J}getStyle(J="srgb"){M0.workingToColorSpace(R6.copy(this),J);let{r:Z,g:$,b:K}=R6;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Z,$){return this.getHSL(K8),this.setHSL(K8.h+J,K8.s+Z,K8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,$){return this.r=J.r+(Z.r-J.r)*$,this.g=J.g+(Z.g-J.g)*$,this.b=J.b+(Z.b-J.b)*$,this}lerpHSL(J,Z){if(this.getHSL(K8),J.getHSL(I7),K8.s===0)K8.h=I7.h;if(I7.s===0)I7.h=K8.h;let $=W5(K8.h,I7.h,Z),K=W5(K8.s,I7.s,Z),Q=W5(K8.l,I7.l,Z);return this.setHSL($,K,Q),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,$=this.g,K=this.b,Q=J.elements;return this.r=Q[0]*Z+Q[3]*$+Q[6]*K,this.g=Q[1]*Z+Q[4]*$+Q[7]*K,this.b=Q[2]*Z+Q[5]*$+Q[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var R6=new U0;U0.NAMES=yH;class w9 extends q6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new j6,this.environmentIntensity=1,this.environmentRotation=new j6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){return super.copy(J,Z),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();return Z.object.backgroundBlurriness=this.backgroundBlurriness,Z.object.backgroundIntensity=this.backgroundIntensity,Z.object.backgroundRotation=this.backgroundRotation.toArray(),Z.object.environmentIntensity=this.environmentIntensity,Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}var Q8=new g,T8=new g,xZ=new g,w8=new g,N9=new g,F9=new g,UW=new g,bZ=new g,hZ=new g,gZ=new g,pZ=new f0,mZ=new f0,uZ=new f0;class f8{constructor(J=new g,Z=new g,$=new g){this.a=J,this.b=Z,this.c=$}static getNormal(J,Z,$,K){K.subVectors($,Z),Q8.subVectors(J,Z),K.cross(Q8);let Q=K.lengthSq();if(Q>0)return K.multiplyScalar(1/Math.sqrt(Q));return K.set(0,0,0)}static getBarycoord(J,Z,$,K,Q){Q8.subVectors(K,Z),T8.subVectors($,Z),xZ.subVectors(J,Z);let W=Q8.dot(Q8),H=Q8.dot(T8),Y=Q8.dot(xZ),X=T8.dot(T8),U=T8.dot(xZ),G=W*X-H*H;if(G===0)return Q.set(0,0,0),null;let E=1/G,N=(X*Y-H*U)*E,F=(W*U-H*Y)*E;return Q.set(1-N-F,F,N)}static containsPoint(J,Z,$,K){if(this.getBarycoord(J,Z,$,K,w8)===null)return!1;return w8.x>=0&&w8.y>=0&&w8.x+w8.y<=1}static getInterpolation(J,Z,$,K,Q,W,H,Y){if(this.getBarycoord(J,Z,$,K,w8)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Q,w8.x),Y.addScaledVector(W,w8.y),Y.addScaledVector(H,w8.z),Y}static getInterpolatedAttribute(J,Z,$,K,Q,W){return pZ.setScalar(0),mZ.setScalar(0),uZ.setScalar(0),pZ.fromBufferAttribute(J,Z),mZ.fromBufferAttribute(J,$),uZ.fromBufferAttribute(J,K),W.setScalar(0),W.addScaledVector(pZ,Q.x),W.addScaledVector(mZ,Q.y),W.addScaledVector(uZ,Q.z),W}static isFrontFacing(J,Z,$,K){return Q8.subVectors($,Z),T8.subVectors(J,Z),Q8.cross(T8).dot(K)<0}set(J,Z,$){return this.a.copy(J),this.b.copy(Z),this.c.copy($),this}setFromPointsAndIndices(J,Z,$,K){return this.a.copy(J[Z]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Z,$,K){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return Q8.subVectors(this.c,this.b),T8.subVectors(this.a,this.b),Q8.cross(T8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return f8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return f8.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,$,K,Q){return f8.getInterpolation(J,this.a,this.b,this.c,Z,$,K,Q)}containsPoint(J){return f8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return f8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let $=this.a,K=this.b,Q=this.c,W,H;N9.subVectors(K,$),F9.subVectors(Q,$),bZ.subVectors(J,$);let Y=N9.dot(bZ),X=F9.dot(bZ);if(Y<=0&&X<=0)return Z.copy($);hZ.subVectors(J,K);let U=N9.dot(hZ),G=F9.dot(hZ);if(U>=0&&G<=U)return Z.copy(K);let E=Y*G-U*X;if(E<=0&&Y>=0&&U<=0&&Y-U>0)return W=Y/(Y-U),Z.copy($).addScaledVector(N9,W);gZ.subVectors(J,Q);let N=N9.dot(gZ),F=F9.dot(gZ);if(F>=0&&N<=F)return Z.copy(Q);let R=N*X-Y*F;if(R<=0&&X>=0&&F<=0)return H=X/(X-F),Z.copy($).addScaledVector(F9,H);let M=U*F-N*G;if(M<=0&&G-U>=0&&N-F>=0)return UW.subVectors(Q,K),H=(G-U)/(G-U+(N-F)),Z.copy(K).addScaledVector(UW,H);let O=1/(M+R+E);return W=R*O,H=E*O,Z.copy($).addScaledVector(N9,W).addScaledVector(F9,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class h8{constructor(J=new g(1/0,1/0,1/0),Z=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,$=J.length;Z<$;Z+=3)this.expandByPoint(W8.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,$=J.count;Z<$;Z++)this.expandByPoint(W8.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,$=J.length;Z<$;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let $=W8.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Q=$.getAttribute("position");if(Z===!0&&Q!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,H=Q.count;W<H;W++){if(J.isMesh===!0)J.getVertexPosition(W,W8);else W8.fromBufferAttribute(Q,W);W8.applyMatrix4(J.matrixWorld),this.expandByPoint(W8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();r5.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();r5.copy($.boundingBox)}r5.applyMatrix4(J.matrixWorld),this.union(r5)}}let K=J.children;for(let Q=0,W=K.length;Q<W;Q++)this.expandByObject(K[Q],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,W8),W8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,$;if(J.normal.x>0)Z=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Z<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(t9),t5.subVectors(this.max,t9),D9.subVectors(J.a,t9),O9.subVectors(J.b,t9),R9.subVectors(J.c,t9),!lZ(PU,D9,O9,R9,t5))return!1;K7.subVectors(O9,D9),Q7.subVectors(R9,O9),B7.subVectors(D9,R9);let Z=[0,-K7.z,K7.y,0,-Q7.z,Q7.y,0,-B7.z,B7.y,K7.z,0,-K7.x,Q7.z,0,-Q7.x,B7.z,0,-B7.x,-K7.y,K7.x,0,-Q7.y,Q7.x,0,-B7.y,B7.x,0];if(!lZ(Z,D9,O9,R9,t5))return!1;return e5.crossVectors(K7,Q7),Z=[e5.x,e5.y,e5.z],lZ(Z,D9,O9,R9,t5)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,W8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(W8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return S8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),S8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),S8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),S8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),S8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),S8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),S8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),S8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(S8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var S8=[new g,new g,new g,new g,new g,new g,new g,new g],W8=new g,r5=new h8,D9=new g,O9=new g,R9=new g,K7=new g,Q7=new g,B7=new g,t9=new g,t5=new g,e5=new g,z7=new g,PU=[1,0,0,0,1,0,0,0,1];function lZ(J,Z,$,K,Q){for(let W=0,H=J.length-3;W<=H;W+=3){z7.fromArray(J,W);let Y=Q.x*Math.abs(z7.x)+Q.y*Math.abs(z7.y)+Q.z*Math.abs(z7.z),X=Z.dot(z7),U=$.dot(z7),G=K.dot(z7);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var a0=new g,JJ=new U1,AU=0;class d6 extends b8{constructor(J,Z,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:AU++}),this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?HK(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Z,$){J*=this.itemSize,$*=Z.itemSize;for(let K=0,Q=this.itemSize;K<Q;K++)this.array[J+K]=Z.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,$=this.count;Z<$;Z++)JJ.fromBufferAttribute(this,Z),JJ.applyMatrix3(J),this.setXY(Z,JJ.x,JJ.y);else if(this.itemSize===3)for(let Z=0,$=this.count;Z<$;Z++)a0.fromBufferAttribute(this,Z),a0.applyMatrix3(J),this.setXYZ(Z,a0.x,a0.y,a0.z);return this}applyMatrix4(J){for(let Z=0,$=this.count;Z<$;Z++)a0.fromBufferAttribute(this,Z),a0.applyMatrix4(J),this.setXYZ(Z,a0.x,a0.y,a0.z);return this}applyNormalMatrix(J){for(let Z=0,$=this.count;Z<$;Z++)a0.fromBufferAttribute(this,Z),a0.applyNormalMatrix(J),this.setXYZ(Z,a0.x,a0.y,a0.z);return this}transformDirection(J){for(let Z=0,$=this.count;Z<$;Z++)a0.fromBufferAttribute(this,Z),a0.transformDirection(J),this.setXYZ(Z,a0.x,a0.y,a0.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let $=this.array[J*this.itemSize+Z];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Z,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Z]=$,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=this._denormalize(Z);return Z}setX(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=this._denormalize(Z);return Z}setY(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=this._denormalize(Z);return Z}setZ(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=this._denormalize(Z);return Z}setW(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,$){if(J*=this.itemSize,this.normalized)Z=this._normalize(Z),$=this._normalize($);return this.array[J+0]=Z,this.array[J+1]=$,this}setXYZ(J,Z,$,K){if(J*=this.itemSize,this.normalized)Z=this._normalize(Z),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Z,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Z,$,K,Q){if(J*=this.itemSize,this.normalized)Z=this._normalize(Z),$=this._normalize($),K=this._normalize(K),Q=this._normalize(Q);return this.array[J+0]=Z,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Q,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Z=this._normalizationScale;return Z!==void 0?Math.max(J/Z,-1):fH(J,this.array)}_normalize(J){let Z=this._normalizationScale;return Z!==void 0?Math.round(J*Z):vH(J,this.array)}}class S9 extends d6{constructor(J,Z,$){super(new Uint16Array(J),Z,$)}}class j9 extends d6{constructor(J,Z,$){super(new Uint32Array(J),Z,$)}}class L0 extends d6{constructor(J,Z,$){super(new Float32Array(J),Z,$)}}var TU=new h8,e9=new g,dZ=new g;class b7{constructor(J=new g,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let $=this.center;if(Z!==void 0)$.copy(Z);else TU.setFromPoints(J).getCenter($);let K=0;for(let Q=0,W=J.length;Q<W;Q++)K=Math.max(K,$.distanceToSquared(J[Q]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let $=this.center.distanceToSquared(J);if(Z.copy(J),$>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;e9.subVectors(J,this.center);let Z=e9.lengthSq();if(Z>this.radius*this.radius){let $=Math.sqrt(Z),K=($-this.radius)*0.5;this.center.addScaledVector(e9,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else dZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(e9.copy(J.center).add(dZ)),this.expandByPoint(e9.copy(J.center).sub(dZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var wU=0,u6=new P0,cZ=new q6,q9=new g,w6=new h8,J5=new h8,O8=new g,ZJ=new g,$J=new g;class U6 extends b8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wU++}),this.uuid=x7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((eX(J))?j9:S9)(J,1);else this.index=J;return this}setIndirect(J,Z=0){return this.indirect=J,this.indirectOffset=Z,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,$=0){this.groups.push({start:J,count:Z,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Q=new Q0().getNormalMatrix(J);$.applyNormalMatrix(Q),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return u6.makeRotationFromQuaternion(J),this.applyMatrix4(u6),this}rotateX(J){return u6.makeRotationX(J),this.applyMatrix4(u6),this}rotateY(J){return u6.makeRotationY(J),this.applyMatrix4(u6),this}rotateZ(J){return u6.makeRotationZ(J),this.applyMatrix4(u6),this}translate(J,Z,$){return u6.makeTranslation(J,Z,$),this.applyMatrix4(u6),this}scale(J,Z,$){return u6.makeScale(J,Z,$),this.applyMatrix4(u6),this}lookAt(J){return cZ.lookAt(J),cZ.updateMatrix(),this.applyMatrix4(cZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(q9).negate(),this.translate(q9.x,q9.y,q9.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let $=[];for(let K=0,Q=J.length;K<Q;K++){let W=J[K];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new L0($,3))}else{let $=Math.min(J.length,Z.count);for(let K=0;K<$;K++){let Q=J[K];Z.setXYZ(K,Q.x,Q.y,Q.z||0)}if(J.length>Z.count)e1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new h8;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){t1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let $=0,K=Z.length;$<K;$++){let Q=Z[$];if(w6.setFromBufferAttribute(Q),this.morphTargetsRelative)ZJ.addVectors(this.boundingBox.min,w6.min),$J.addVectors(this.boundingBox.max,w6.max),this.boundingBox.expandByPoint(ZJ),this.boundingBox.expandByPoint($J);else this.boundingBox.expandByPoint(w6.min),this.boundingBox.expandByPoint(w6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))t1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new b7;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){t1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(J){let $=this.boundingSphere.center;if(w6.setFromBufferAttribute(J),Z)for(let Q=0,W=Z.length;Q<W;Q++){let H=Z[Q];if(J5.setFromBufferAttribute(H),this.morphTargetsRelative)ZJ.addVectors(w6.min,J5.min),$J.addVectors(w6.max,J5.max),w6.expandByPoint(ZJ),w6.expandByPoint($J);else w6.expandByPoint(J5.min),w6.expandByPoint(J5.max)}w6.getCenter($);let K=0;for(let Q=0,W=J.count;Q<W;Q++)O8.fromBufferAttribute(J,Q),K=Math.max(K,$.distanceToSquared(O8));if(Z)for(let Q=0,W=Z.length;Q<W;Q++){let H=Z[Q],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(O8.fromBufferAttribute(H,X),Y)q9.fromBufferAttribute(J,X),O8.add(q9);K=Math.max(K,$.distanceToSquared(O8))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))t1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){t1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Q}=Z,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new d6(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let H=[],Y=[],X=new Uint8Array($.count);for(let L=0;L<$.count;L++)H[L]=new g,Y[L]=new g;let U=new g,G=new g,E=new g,N=new U1,F=new U1,R=new U1,M=new g,O=new g;function D(L,A,w){X[L]=X[A]=X[w]=1,U.fromBufferAttribute($,L),G.fromBufferAttribute($,A),E.fromBufferAttribute($,w),N.fromBufferAttribute(Q,L),F.fromBufferAttribute(Q,A),R.fromBufferAttribute(Q,w),G.sub(U),E.sub(U),F.sub(N),R.sub(N);let T=1/(F.x*R.y-R.x*F.y);if(!isFinite(T))return;M.copy(G).multiplyScalar(R.y).addScaledVector(E,-F.y).multiplyScalar(T),O.copy(E).multiplyScalar(F.x).addScaledVector(G,-R.x).multiplyScalar(T),H[L].add(M),H[A].add(M),H[w].add(M),Y[L].add(O),Y[A].add(O),Y[w].add(O)}let I=this.groups;if(I.length===0)I=[{start:0,count:J.count}];for(let L=0,A=I.length;L<A;++L){let w=I[L],T=w.start,j=w.count;for(let y=T,x=Math.min(J.count,T+j);y<x;y+=3)D(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let B=new g,V=new g,k=new g,z=new g;function q(L){k.fromBufferAttribute(K,L),z.copy(k);let A=H[L];if(B.copy(A),B.sub(k.multiplyScalar(k.dot(A))).normalize(),B.lengthSq()===0){if(Math.abs(z.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(z,B).normalize()}V.crossVectors(z,A);let T=V.dot(Y[L])<0?-1:1;W.setXYZW(L,B.x,B.y,B.z,T)}for(let L=0,A=$.count;L<A;++L)if(X[L])q(L);this._transformed=!0}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Z.count)$=new d6(new Float32Array(Z.count*3),3),this.setAttribute("normal",$);else for(let E=0,N=$.count;E<N;E++)$.setXYZ(E,0,0,0);let K=new g,Q=new g,W=new g,H=new g,Y=new g,X=new g,U=new g,G=new g;if(J)for(let E=0,N=J.count;E<N;E+=3){let F=J.getX(E+0),R=J.getX(E+1),M=J.getX(E+2);K.fromBufferAttribute(Z,F),Q.fromBufferAttribute(Z,R),W.fromBufferAttribute(Z,M),U.subVectors(W,Q),G.subVectors(K,Q),U.cross(G),H.fromBufferAttribute($,F),Y.fromBufferAttribute($,R),X.fromBufferAttribute($,M),H.add(U),Y.add(U),X.add(U),$.setXYZ(F,H.x,H.y,H.z),$.setXYZ(R,Y.x,Y.y,Y.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let E=0,N=Z.count;E<N;E+=3)K.fromBufferAttribute(Z,E+0),Q.fromBufferAttribute(Z,E+1),W.fromBufferAttribute(Z,E+2),U.subVectors(W,Q),G.subVectors(K,Q),U.cross(G),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,$=J.count;Z<$;Z++)O8.fromBufferAttribute(J,Z),O8.normalize(),J.setXYZ(Z,O8.x,O8.y,O8.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:G}=H,E=new X.constructor(Y.length*U),N=0,F=0;for(let R=0,M=Y.length;R<M;R++){if(H.isInterleavedBufferAttribute)N=Y[R]*H.data.stride+H.offset;else N=Y[R]*U;for(let O=0;O<U;O++)E[F++]=X[N++]}return new d6(E,U,G)}if(this.index===null)return e1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new U6,$=this.index.array,K=this.attributes;for(let H in K){let Y=K[H],X=J(Y,$);Z.setAttribute(H,X)}let Q=this.morphAttributes;for(let H in Q){let Y=[],X=Q[H];for(let U=0,G=X.length;U<G;U++){let E=X[U],N=J(E,$);Y.push(N)}Z.morphAttributes[H]=Y}Z.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let H=0,Y=W.length;H<Y;H++){let X=W[H];Z.addGroup(X.start,X.count,X.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let K={},Q=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,E=X.length;G<E;G++){let N=X[G];U.push(N.toJSON(J.data))}if(U.length>0)K[Y]=U,Q=!0}if(Q)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let X in K){let U=K[X];this.setAttribute(X,U.clone(Z))}let Q=J.morphAttributes;for(let X in Q){let U=[],G=Q[X];for(let E=0,N=G.length;E<N;E++)U.push(G[E].clone(Z));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let X=0,U=W.length;X<U;X++){let G=W[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var nZ=new g,SU=new g,jU=new Q0;class S6{constructor(J=new g(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,$,K){return this.normal.set(J,Z,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,$){let K=nZ.subVectors($,Z).cross(SU.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z,$=!0){let K=J.delta(nZ),Q=this.normal.dot(K);if(Q===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Q;if($===!0&&(W<0||W>1))return null;return Z.copy(J.start).addScaledVector(K,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Z<0&&$>0||$<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let $=Z||jU.getNormalMatrix(J),K=this.coplanarPoint(nZ).applyMatrix4(J),Q=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Q),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var fU=0;class U7 extends b8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:fU++}),this.uuid=x7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let $=J[Z];if($===void 0){e1(`Material: parameter '${Z}' has value of undefined.`);continue}let K=this[Z];if(K===void 0){e1(`Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Z]=$}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Q)=>Q.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Q){let W=[];for(let H in Q){let Y=Q[H];delete Y.metadata,W.push(Y)}return W}if(Z){let Q=K(J.textures),W=K(J.images);if(Q.length>0)$.textures=Q;if(W.length>0)$.images=W}return $}fromJSON(J,Z){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new U0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new S6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Z[J.map]||null;if(J.matcap!==void 0)this.matcap=Z[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Z[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Z[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Z[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new U1().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Z[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Z[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Z[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Z[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Z[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Z[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Z[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Z[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Z[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Z[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Z[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Z[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Z[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Z[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new U1().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Z[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Z[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Z[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Z[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Z[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Z[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Z[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Z[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,$=null;if(Z!==null){let K=Z.length;$=Array(K);for(let Q=0;Q!==K;++Q)$[Q]=Z[Q].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var j8=new g,sZ=new g,KJ=new g,QJ=new g;class yJ{constructor(J=new g,Z=new g(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,j8)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let $=Z.dot(this.direction);if($<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=j8.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return j8.copy(this.origin).addScaledVector(this.direction,Z),j8.distanceToSquared(J)}distanceSqToSegment(J,Z,$,K){sZ.copy(J).add(Z).multiplyScalar(0.5),KJ.copy(Z).sub(J).normalize(),QJ.copy(this.origin).sub(sZ);let Q=J.distanceTo(Z)*0.5,W=-this.direction.dot(KJ),H=QJ.dot(this.direction),Y=-QJ.dot(KJ),X=QJ.lengthSq(),U=Math.abs(1-W*W),G,E,N,F;if(U>0)if(G=W*Y-H,E=W*H-Y,F=Q*U,G>=0)if(E>=-F)if(E<=F){let R=1/U;G*=R,E*=R,N=G*(G+W*E+2*H)+E*(W*G+E+2*Y)+X}else E=Q,G=Math.max(0,-(W*E+H)),N=-G*G+E*(E+2*Y)+X;else E=-Q,G=Math.max(0,-(W*E+H)),N=-G*G+E*(E+2*Y)+X;else if(E<=-F)G=Math.max(0,-(-W*Q+H)),E=G>0?-Q:Math.min(Math.max(-Q,-Y),Q),N=-G*G+E*(E+2*Y)+X;else if(E<=F)G=0,E=Math.min(Math.max(-Q,-Y),Q),N=E*(E+2*Y)+X;else G=Math.max(0,-(W*Q+H)),E=G>0?Q:Math.min(Math.max(-Q,-Y),Q),N=-G*G+E*(E+2*Y)+X;else E=W>0?-Q:Q,G=Math.max(0,-(W*E+H)),N=-G*G+E*(E+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(K)K.copy(sZ).addScaledVector(KJ,E);return N}intersectSphere(J,Z){if(J.radius<0)return null;j8.subVectors(J.center,this.origin);let $=j8.dot(this.direction),K=j8.dot(j8)-$*$,Q=J.radius*J.radius;if(K>Q)return null;let W=Math.sqrt(Q-K),H=$-W,Y=$+W;if(Y<0)return null;if(H<0)return this.at(Y,Z);return this.at(H,Z)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Z;return $>=0?$:null}intersectPlane(J,Z){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let $,K,Q,W,H,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(X>=0)$=(J.min.x-E.x)*X,K=(J.max.x-E.x)*X;else $=(J.max.x-E.x)*X,K=(J.min.x-E.x)*X;if(U>=0)Q=(J.min.y-E.y)*U,W=(J.max.y-E.y)*U;else Q=(J.max.y-E.y)*U,W=(J.min.y-E.y)*U;if($>W||Q>K)return null;if(Q>$||isNaN($))$=Q;if(W<K||isNaN(K))K=W;if(G>=0)H=(J.min.z-E.z)*G,Y=(J.max.z-E.z)*G;else H=(J.max.z-E.z)*G,Y=(J.min.z-E.z)*G;if($>Y||H>K)return null;if(H>$||$!==$)$=H;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Z)}intersectsBox(J){return this.intersectBox(J,j8)!==null}intersectTriangle(J,Z,$,K,Q){let W=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,G=J.x-W.x,E=J.y-W.y,N=J.z-W.z,F=Z.x-W.x,R=Z.y-W.y,M=Z.z-W.z,O=$.x-W.x,D=$.y-W.y,I=$.z-W.z,B=Math.abs(Y),V=Math.abs(X),k=Math.abs(U),z,q,L,A,w,T,j,y,x,h,o,f;if(B>=V&&B>=k)if(L=Y,T=G,x=F,f=O,Y>=0)z=X,q=U,A=E,w=N,j=R,y=M,h=D,o=I;else z=U,q=X,A=N,w=E,j=M,y=R,h=I,o=D;else if(V>=k)if(L=X,T=E,x=R,f=D,X>=0)z=U,q=Y,A=N,w=G,j=M,y=F,h=I,o=O;else z=Y,q=U,A=G,w=N,j=F,y=M,h=O,o=I;else if(L=U,T=N,x=M,f=I,U>=0)z=Y,q=X,A=G,w=E,j=F,y=R,h=O,o=D;else z=X,q=Y,A=E,w=G,j=R,y=F,h=D,o=O;if(L===0)return null;let l=z/L,u=q/L,i=1/L,e=A-l*T,G1=w-u*T,r=j-l*x,Y1=y-u*x,T1=h-l*f,C1=o-u*f,y1=T1*Y1-C1*r,L1=e*C1-G1*T1,J0=r*G1-Y1*e;if(K){if(y1<0||L1<0||J0<0)return null}else if((y1<0||L1<0||J0<0)&&(y1>0||L1>0||J0>0))return null;let i1=y1+L1+J0;if(i1===0)return null;let p1=i*(y1*T+L1*x+J0*f);if(i1>0?p1<0:p1>0)return null;return this.at(p1/i1,Q)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class g8 extends U7{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new U0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new j6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var GW=new P0,k7=new yJ,WJ=new b7,EW=new g,HJ=new g,YJ=new g,XJ=new g,NW=new g,FW=new g,DW=new g,UJ=new U1,GJ=new U1,EJ=new U1,iZ=new f0,NJ=new f0,OW=new g,FJ=new g;class c0 extends q6{constructor(J=new U6,Z=new g8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,$=Object.keys(Z);if($.length>0){let K=Z[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Q=0,W=K.length;Q<W;Q++){let H=K[Q].name||String(Q);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Q}}}}getVertexPosition(J,Z){return this.getVertexAttribute("position",J,Z)}getVertexAttribute(J,Z,$){let K=this.geometry,Q=K.attributes[J],W=K.morphAttributes[J],H=K.morphTargetsRelative;$.fromBufferAttribute(Q,Z);let Y=this.morphTargetInfluences;if(W&&Y){NJ.setScalar(0);for(let X=0,U=W.length;X<U;X++){let G=Y[X];if(G===0)continue;if(iZ.fromBufferAttribute(W[X],Z),H)NJ.addScaledVector(iZ,G);else NJ.addScaledVector(iZ.sub($),G)}$.add(NJ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Z){let $=this.geometry,K=this.material,Q=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(WJ.copy($.boundingSphere),WJ.applyMatrix4(Q),k7.copy(J.ray).recast(J.near),WJ.containsPoint(k7.origin)===!1){if(k7.intersectSphere(WJ,EW)===null)return;if(k7.origin.distanceToSquared(EW)>(J.far-J.near)**2)return}if(GW.copy(Q).invert(),k7.copy(J.ray).applyMatrix4(GW),$.boundingBox!==null){if(k7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Z,k7)}_computeIntersections(J,Z,$){let K,Q=this.geometry,W=this.material,H=Q.index,Y=Q.attributes.position,X=Q.attributes.uv,U=Q.attributes.uv1,G=Q.attributes.normal,E=Q.groups,N=Q.drawRange;if(H!==null)if(Array.isArray(W))for(let F=0,R=E.length;F<R;F++){let M=E[F],O=W[M.materialIndex],D=Math.max(M.start,N.start),I=Math.min(H.count,Math.min(M.start+M.count,N.start+N.count));for(let B=D,V=I;B<V;B+=3){let k=H.getX(B),z=H.getX(B+1),q=H.getX(B+2);if(K=DJ(this,O,J,$,X,U,G,k,z,q),K)K.faceIndex=Math.floor(B/3),K.face.materialIndex=M.materialIndex,Z.push(K)}}else{let F=Math.max(0,N.start),R=Math.min(H.count,N.start+N.count);for(let M=F,O=R;M<O;M+=3){let D=H.getX(M),I=H.getX(M+1),B=H.getX(M+2);if(K=DJ(this,W,J,$,X,U,G,D,I,B),K)K.faceIndex=Math.floor(M/3),Z.push(K)}}else if(Y!==void 0)if(Array.isArray(W))for(let F=0,R=E.length;F<R;F++){let M=E[F],O=W[M.materialIndex],D=Math.max(M.start,N.start),I=Math.min(Y.count,Math.min(M.start+M.count,N.start+N.count));for(let B=D,V=I;B<V;B+=3){let k=B,z=B+1,q=B+2;if(K=DJ(this,O,J,$,X,U,G,k,z,q),K)K.faceIndex=Math.floor(B/3),K.face.materialIndex=M.materialIndex,Z.push(K)}}else{let F=Math.max(0,N.start),R=Math.min(Y.count,N.start+N.count);for(let M=F,O=R;M<O;M+=3){let D=M,I=M+1,B=M+2;if(K=DJ(this,W,J,$,X,U,G,D,I,B),K)K.faceIndex=Math.floor(M/3),Z.push(K)}}}}function vU(J,Z,$,K,Q,W,H,Y){let X;if(Z.side===1)X=K.intersectTriangle(H,W,Q,!0,Y);else X=K.intersectTriangle(Q,W,H,Z.side===0,Y);if(X===null)return null;FJ.copy(Y),FJ.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(FJ);if(U<$.near||U>$.far)return null;return{distance:U,point:FJ.clone(),object:J}}function DJ(J,Z,$,K,Q,W,H,Y,X,U){J.getVertexAttribute("position",Y,HJ),J.getVertexAttribute("position",X,YJ),J.getVertexAttribute("position",U,XJ);let G=vU(J,Z,$,K,HJ,YJ,XJ,OW);if(G){let E=new g;if(f8.getBarycoord(OW,HJ,YJ,XJ,E),Q)J.getVertexAttribute("uv",Y,UJ),J.getVertexAttribute("uv",X,GJ),J.getVertexAttribute("uv",U,EJ),G.uv=new U1().addScaledVector(UJ,E.x).addScaledVector(GJ,E.y).addScaledVector(EJ,E.z);if(W)J.getVertexAttribute("uv1",Y,UJ),J.getVertexAttribute("uv1",X,GJ),J.getVertexAttribute("uv1",U,EJ),G.uv1=new U1().addScaledVector(UJ,E.x).addScaledVector(GJ,E.y).addScaledVector(EJ,E.z);if(H){if(J.getVertexAttribute("normal",Y,NW),J.getVertexAttribute("normal",X,FW),J.getVertexAttribute("normal",U,DW),G.normal=new g().addScaledVector(NW,E.x).addScaledVector(FW,E.y).addScaledVector(DW,E.z),G.normal.dot(K.direction)>0)G.normal.multiplyScalar(-1)}let N={a:Y,b:X,c:U,normal:new g,materialIndex:0};f8.getNormal(HJ,YJ,XJ,N.normal),G.face=N,G.barycoord=E}return G}class xJ extends E6{constructor(J=null,Z=1,$=1,K,Q,W,H,Y,X=1003,U=1003,G,E){super(null,W,H,Y,X,U,K,Q,G,E);this.isDataTexture=!0,this.image={data:J,width:Z,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class U5 extends d6{constructor(J,Z,$,K=1){super(J,Z,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var M9=new P0,RW=new P0,OJ=[],qW=new h8,yU=new P0,Z5=new c0,$5=new b7;class bJ extends c0{constructor(J,Z,$){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new U5(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,yU)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new h8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Z;$++)this.getMatrixAt($,M9),qW.copy(J.boundingBox).applyMatrix4(M9),this.boundingBox.union(qW)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new b7;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Z;$++)this.getMatrixAt($,M9),$5.copy(J.boundingSphere).applyMatrix4(M9),this.boundingSphere.union($5)}copy(J,Z){return super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Z){if(this.instanceColor===null)return Z.setRGB(1,1,1);else return Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){return Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let $=Z.morphTargetInfluences,K=this.morphTexture.source.data.data,Q=$.length+1,W=J*Q+1;for(let H=0;H<$.length;H++)$[H]=K[W+H]}raycast(J,Z){let $=this.matrixWorld,K=this.count;if(Z5.geometry=this.geometry,Z5.material=this.material,Z5.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if($5.copy(this.boundingSphere),$5.applyMatrix4($),J.ray.intersectsSphere($5)===!1)return;for(let Q=0;Q<K;Q++){this.getMatrixAt(Q,M9),RW.multiplyMatrices($,M9),Z5.matrixWorld=RW,Z5.raycast(J,OJ);for(let W=0,H=OJ.length;W<H;W++){let Y=OJ[W];Y.instanceId=Q,Y.object=this,Z.push(Y)}OJ.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new U5(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Z.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Z){return Z.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Z){let $=Z.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new xJ(new Float32Array(K*this.count),K,this.count,1028,1015);let Q=this.morphTexture.source.data.data,W=0;for(let X=0;X<$.length;X++)W+=$[X];let H=this.geometry.morphTargetsRelative?1:1-W,Y=K*J;return Q[Y]=H,Q.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var C7=new b7,xU=new U1(0.5,0.5),RJ=new g;class P7{constructor(J=new S6,Z=new S6,$=new S6,K=new S6,Q=new S6,W=new S6){this.planes=[J,Z,$,K,Q,W]}set(J,Z,$,K,Q,W){let H=this.planes;return H[0].copy(J),H[1].copy(Z),H[2].copy($),H[3].copy(K),H[4].copy(Q),H[5].copy(W),this}copy(J){let Z=this.planes;for(let $=0;$<6;$++)Z[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Z=2000,$=!1){let K=this.planes,Q=J.elements,W=Q[0],H=Q[1],Y=Q[2],X=Q[3],U=Q[4],G=Q[5],E=Q[6],N=Q[7],F=Q[8],R=Q[9],M=Q[10],O=Q[11],D=Q[12],I=Q[13],B=Q[14],V=Q[15];if(K[0].setComponents(X-W,N-U,O-F,V-D).normalize(),K[1].setComponents(X+W,N+U,O+F,V+D).normalize(),K[2].setComponents(X+H,N+G,O+R,V+I).normalize(),K[3].setComponents(X-H,N-G,O-R,V-I).normalize(),$)K[4].setComponents(Y,E,M,B).normalize(),K[5].setComponents(X-Y,N-E,O-M,V-B).normalize();else if(K[4].setComponents(X-Y,N-E,O-M,V-B).normalize(),Z===2000)K[5].setComponents(X+Y,N+E,O+M,V+B).normalize();else if(Z===2001)K[5].setComponents(Y,E,M,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();C7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();C7.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(C7)}intersectsSprite(J){C7.center.set(0,0,0);let Z=xU.distanceTo(J.center);return C7.radius=0.7071067811865476+Z,C7.applyMatrix4(J.matrixWorld),this.intersectsSphere(C7)}intersectsSphere(J){let Z=this.planes,$=J.center,K=-J.radius;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let $=0;$<6;$++){let K=Z[$];if(RJ.x=K.normal.x>0?J.max.x:J.min.x,RJ.y=K.normal.y>0?J.max.y:J.min.y,RJ.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(RJ)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let $=0;$<6;$++)if(Z[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var MW=new P0;class hJ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Z=J.cameras,$=this._frustums;for(let K=0;K<Z.length;K++){let Q=Z[K];if(MW.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),$[K]===void 0)$[K]=new P7;$[K].setFromProjectionMatrix(MW,Q.coordinateSystem,Q.reversedDepth)}return this._count=Z.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Z=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Z[K]===void 0)Z[K]=new P7;Z[K].copy($[K])}return this._count=J._count,this}clone(){return new hJ().copy(this)}}class gJ extends E6{constructor(J=[],Z=301,$,K,Q,W,H,Y,X,U){super(J,Z,$,K,Q,W,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class pJ extends E6{constructor(J,Z,$,K,Q,W,H,Y,X){super(J,Z,$,K,Q,W,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class G7 extends E6{constructor(J,Z,$=1014,K,Q,W,H=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Z,depth:G};super(E,K,Q,W,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new L5(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);return Z.compareFunction=this.compareFunction,Z}}class mJ extends G7{constructor(J,Z=1014,$=301,K,Q,W=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Z,$,K,Q,W,H,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class uJ extends E6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class v6 extends U6{constructor(J=1,Z=1,$=1,K=1,Q=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:$,widthSegments:K,heightSegments:Q,depthSegments:W};let H=this;K=Math.floor(K),Q=Math.floor(Q),W=Math.floor(W);let Y=[],X=[],U=[],G=[],E=0,N=0;F("z","y","x",-1,-1,$,Z,J,W,Q,0),F("z","y","x",1,-1,$,Z,-J,W,Q,1),F("x","z","y",1,1,J,$,Z,K,W,2),F("x","z","y",1,-1,J,$,-Z,K,W,3),F("x","y","z",1,-1,J,Z,$,K,Q,4),F("x","y","z",-1,-1,J,Z,-$,K,Q,5),this.setIndex(Y),this.setAttribute("position",new L0(X,3)),this.setAttribute("normal",new L0(U,3)),this.setAttribute("uv",new L0(G,2));function F(R,M,O,D,I,B,V,k,z,q,L){let A=B/z,w=V/q,T=B/2,j=V/2,y=k/2,x=z+1,h=q+1,o=0,f=0,l=new g;for(let u=0;u<h;u++){let i=u*w-j;for(let e=0;e<x;e++){let G1=e*A-T;l[R]=G1*D,l[M]=i*I,l[O]=y,X.push(l.x,l.y,l.z),l[R]=0,l[M]=0,l[O]=k>0?1:-1,U.push(l.x,l.y,l.z),G.push(e/z),G.push(1-u/q),o+=1}}for(let u=0;u<q;u++)for(let i=0;i<z;i++){let e=E+i+x*u,G1=E+i+x*(u+1),r=E+(i+1)+x*(u+1),Y1=E+(i+1)+x*u;Y.push(e,G1,Y1),Y.push(G1,r,Y1),f+=6}H.addGroup(N,f,L),N+=f,E+=o}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new v6(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class h7 extends U6{constructor(J=1,Z=1,$=4,K=8,Q=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Z,capSegments:$,radialSegments:K,heightSegments:Q},Z=Math.max(0,Z),$=Math.max(1,Math.floor($)),K=Math.max(3,Math.floor(K)),Q=Math.max(1,Math.floor(Q));let W=[],H=[],Y=[],X=[],U=Z/2,G=Math.PI/2*J,E=Z,N=2*G+E,F=$*2+Q,R=K+1,M=new g,O=new g;for(let D=0;D<=F;D++){let I=0,B=0,V=0,k=0;if(D<=$){let L=D/$,A=L*Math.PI/2;B=-U-J*Math.cos(A),V=J*Math.sin(A),k=-J*Math.cos(A),I=L*G}else if(D<=$+Q){let L=(D-$)/Q;B=-U+L*Z,V=J,k=0,I=G+L*E}else{let L=(D-$-Q)/$,A=L*Math.PI/2;B=U+J*Math.sin(A),V=J*Math.cos(A),k=J*Math.sin(A),I=G+E+L*G}let z=Math.max(0,Math.min(1,I/N)),q=0;if(D===0)q=-0.5/K;else if(D===F)q=0.5/K;for(let L=0;L<=K;L++){let A=L/K,w=A*Math.PI*2,T=Math.sin(w),j=Math.cos(w);O.x=-V*j,O.y=B,O.z=V*T,H.push(O.x,O.y,O.z),M.set(-V*j,k,V*T),M.normalize(),Y.push(M.x,M.y,M.z),X.push(A+q,z)}if(D>0){let L=(D-1)*R;for(let A=0;A<K;A++){let w=L+A,T=L+A+1,j=D*R+A,y=D*R+A+1;W.push(w,T,j),W.push(T,y,j)}}}this.setIndex(W),this.setAttribute("position",new L0(H,3)),this.setAttribute("normal",new L0(Y,3)),this.setAttribute("uv",new L0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h7(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class f9 extends U6{constructor(J=1,Z=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:$,thetaLength:K},Z=Math.max(3,Z);let Q=[],W=[],H=[],Y=[],X=new g,U=new U1;W.push(0,0,0),H.push(0,0,1),Y.push(0.5,0.5);for(let G=0,E=3;G<=Z;G++,E+=3){let N=$+G/Z*K;X.x=J*Math.cos(N),X.y=J*Math.sin(N),W.push(X.x,X.y,X.z),H.push(0,0,1),U.x=(W[E]/J+1)/2,U.y=(W[E+1]/J+1)/2,Y.push(U.x,U.y)}for(let G=1;G<=Z;G++)Q.push(G,G+1,0);this.setIndex(Q),this.setAttribute("position",new L0(W,3)),this.setAttribute("normal",new L0(H,3)),this.setAttribute("uv",new L0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class $6 extends U6{constructor(J=1,Z=1,$=1,K=32,Q=1,W=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:$,radialSegments:K,heightSegments:Q,openEnded:W,thetaStart:H,thetaLength:Y};let X=this;K=Math.floor(K),Q=Math.floor(Q);let U=[],G=[],E=[],N=[],F=0,R=[],M=$/2,O=0;if(D(),W===!1){if(J>0)I(!0);if(Z>0)I(!1)}this.setIndex(U),this.setAttribute("position",new L0(G,3)),this.setAttribute("normal",new L0(E,3)),this.setAttribute("uv",new L0(N,2));function D(){let B=new g,V=new g,k=0,z=(Z-J)/$;for(let q=0;q<=Q;q++){let L=[],A=q/Q,w=A*(Z-J)+J;for(let T=0;T<=K;T++){let j=T/K,y=j*Y+H,x=Math.sin(y),h=Math.cos(y);V.x=w*x,V.y=-A*$+M,V.z=w*h,G.push(V.x,V.y,V.z),B.set(x,z,h).normalize(),E.push(B.x,B.y,B.z),N.push(j,1-A),L.push(F++)}R.push(L)}for(let q=0;q<K;q++)for(let L=0;L<Q;L++){let A=R[L][q],w=R[L+1][q],T=R[L+1][q+1],j=R[L][q+1];if(J>0||L!==0)U.push(A,w,j),k+=3;if(Z>0||L!==Q-1)U.push(w,T,j),k+=3}X.addGroup(O,k,0),O+=k}function I(B){let V=F,k=new U1,z=new g,q=0,L=B===!0?J:Z,A=B===!0?1:-1;for(let T=1;T<=K;T++)G.push(0,M*A,0),E.push(0,A,0),N.push(0.5,0.5),F++;let w=F;for(let T=0;T<=K;T++){let y=T/K*Y+H,x=Math.cos(y),h=Math.sin(y);z.x=L*h,z.y=M*A,z.z=L*x,G.push(z.x,z.y,z.z),E.push(0,A,0),k.x=x*0.5+0.5,k.y=h*0.5*A+0.5,N.push(k.x,k.y),F++}for(let T=0;T<K;T++){let j=V+T,y=w+T;if(B===!0)U.push(y,y+1,j);else U.push(y+1,y,j);q+=3}X.addGroup(O,q,B===!0?1:2),O+=q}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class p8 extends $6{constructor(J=1,Z=1,$=32,K=1,Q=!1,W=0,H=Math.PI*2){super(0,J,Z,$,K,Q,W,H);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:$,heightSegments:K,openEnded:Q,thetaStart:W,thetaLength:H}}static fromJSON(J){return new p8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class i6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){e1("Curve: .getPoint() not implemented.")}getPointAt(J,Z){let $=this.getUtoTmapping(J);return this.getPoint($,Z)}getPoints(J=5){let Z=[];for(let $=0;$<=J;$++)Z.push(this.getPoint($/J));return Z}getSpacedPoints(J=5){let Z=[];for(let $=0;$<=J;$++)Z.push(this.getPointAt($/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],$,K=this.getPoint(0),Q=0;Z.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),Q+=$.distanceTo(K),Z.push(Q),K=$;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z=null){let $=this.getLengths(),K=0,Q=$.length,W;if(Z)W=Z;else W=J*$[Q-1];let H=0,Y=Q-1,X;while(H<=Y)if(K=Math.floor(H+(Y-H)/2),X=$[K]-W,X<0)H=K+1;else if(X>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===W)return K/(Q-1);let U=$[K],E=$[K+1]-U,N=(W-U)/E;return(K+N)/(Q-1)}getTangent(J,Z){let K=J-0.0001,Q=J+0.0001;if(K<0)K=0;if(Q>1)Q=1;let W=this.getPoint(K),H=this.getPoint(Q),Y=Z||(W.isVector2?new U1:new g);return Y.copy(H).sub(W).normalize(),Y}getTangentAt(J,Z){let $=this.getUtoTmapping(J);return this.getTangent($,Z)}computeFrenetFrames(J,Z=!1){let $=new g,K=[],Q=[],W=[],H=new g,Y=new P0;for(let N=0;N<=J;N++){let F=N/J;K[N]=this.getTangentAt(F,new g)}Q[0]=new g,W[0]=new g;let X=Number.MAX_VALUE,U=Math.abs(K[0].x),G=Math.abs(K[0].y),E=Math.abs(K[0].z);if(U<=X)X=U,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(E<=X)$.set(0,0,1);H.crossVectors(K[0],$).normalize(),Q[0].crossVectors(K[0],H),W[0].crossVectors(K[0],Q[0]);for(let N=1;N<=J;N++){if(Q[N]=Q[N-1].clone(),W[N]=W[N-1].clone(),H.crossVectors(K[N-1],K[N]),H.length()>Number.EPSILON){H.normalize();let F=Math.acos(N0(K[N-1].dot(K[N]),-1,1));Q[N].applyMatrix4(Y.makeRotationAxis(H,F))}W[N].crossVectors(K[N],Q[N])}if(Z===!0){let N=Math.acos(N0(Q[0].dot(Q[J]),-1,1));if(N/=J,K[0].dot(H.crossVectors(Q[0],Q[J]))>0)N=-N;for(let F=1;F<=J;F++)Q[F].applyMatrix4(Y.makeRotationAxis(K[F],N*F)),W[F].crossVectors(K[F],Q[F])}return{tangents:K,normals:Q,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class B5 extends i6{constructor(J=0,Z=0,$=1,K=1,Q=0,W=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=$,this.yRadius=K,this.aStartAngle=Q,this.aEndAngle=W,this.aClockwise=H,this.aRotation=Y}getPoint(J,Z=new U1){let $=Z,K=Math.PI*2,Q=this.aEndAngle-this.aStartAngle,W=Math.abs(Q)<Number.EPSILON;while(Q<0)Q+=K;while(Q>K)Q-=K;if(Q<Number.EPSILON)if(W)Q=0;else Q=K;if(this.aClockwise===!0&&!W)if(Q===K)Q=-K;else Q=Q-K;let H=this.aStartAngle+J*Q,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=Y-this.aX,N=X-this.aY;Y=E*U-N*G+this.aX,X=E*G+N*U+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class GK extends B5{constructor(J,Z,$,K,Q,W){super(J,Z,$,$,K,Q,W);this.isArcCurve=!0,this.type="ArcCurve"}}function EK(){let J=0,Z=0,$=0,K=0;function Q(W,H,Y,X){J=W,Z=Y,$=-3*W+3*H-2*Y-X,K=2*W-2*H+Y+X}return{initCatmullRom:function(W,H,Y,X,U){Q(H,Y,U*(Y-W),U*(X-H))},initNonuniformCatmullRom:function(W,H,Y,X,U,G,E){let N=(H-W)/U-(Y-W)/(U+G)+(Y-H)/G,F=(Y-H)/G-(X-H)/(G+E)+(X-Y)/E;N*=G,F*=G,Q(H,Y,N,F)},calc:function(W){let H=W*W,Y=H*W;return J+Z*W+$*H+K*Y}}}var LW=new g,VW=new g,oZ=new EK,aZ=new EK,rZ=new EK;class g7 extends i6{constructor(J=[],Z=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=$,this.tension=K}getPoint(J,Z=new g){let $=Z,K=this.points,Q=K.length,W=(Q-(this.closed?0:1))*J,H=Math.floor(W),Y=W-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Q)+1)*Q;else if(Y===0&&H===Q-1)H=Q-2,Y=1;let X,U;if(this.closed||H>0)X=K[(H-1)%Q];else VW.subVectors(K[0],K[1]).add(K[0]),X=VW;let G=K[H%Q],E=K[(H+1)%Q];if(this.closed||H+2<Q)U=K[(H+2)%Q];else LW.subVectors(K[Q-1],K[Q-2]).add(K[Q-1]),U=LW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let N=this.curveType==="chordal"?0.5:0.25,F=Math.pow(X.distanceToSquared(G),N),R=Math.pow(G.distanceToSquared(E),N),M=Math.pow(E.distanceToSquared(U),N);if(R<0.0001)R=1;if(F<0.0001)F=R;if(M<0.0001)M=R;oZ.initNonuniformCatmullRom(X.x,G.x,E.x,U.x,F,R,M),aZ.initNonuniformCatmullRom(X.y,G.y,E.y,U.y,F,R,M),rZ.initNonuniformCatmullRom(X.z,G.z,E.z,U.z,F,R,M)}else if(this.curveType==="catmullrom")oZ.initCatmullRom(X.x,G.x,E.x,U.x,this.tension),aZ.initCatmullRom(X.y,G.y,E.y,U.y,this.tension),rZ.initCatmullRom(X.z,G.z,E.z,U.z,this.tension);return $.set(oZ.calc(Y),aZ.calc(Y),rZ.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,$=this.points.length;Z<$;Z++){let K=this.points[Z];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(new g().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function IW(J,Z,$,K,Q){let W=(K-Z)*0.5,H=(Q-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*K+W+H)*X+(-3*$+3*K-2*W-H)*Y+W*J+$}function bU(J,Z){let $=1-J;return $*$*Z}function hU(J,Z){return 2*(1-J)*J*Z}function gU(J,Z){return J*J*Z}function H5(J,Z,$,K){return bU(J,Z)+hU(J,$)+gU(J,K)}function pU(J,Z){let $=1-J;return $*$*$*Z}function mU(J,Z){let $=1-J;return 3*$*$*J*Z}function uU(J,Z){return 3*(1-J)*J*J*Z}function lU(J,Z){return J*J*J*Z}function Y5(J,Z,$,K,Q){return pU(J,Z)+mU(J,$)+uU(J,K)+lU(J,Q)}class lJ extends i6{constructor(J=new U1,Z=new U1,$=new U1,K=new U1){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=$,this.v3=K}getPoint(J,Z=new U1){let $=Z,K=this.v0,Q=this.v1,W=this.v2,H=this.v3;return $.set(Y5(J,K.x,Q.x,W.x,H.x),Y5(J,K.y,Q.y,W.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class NK extends i6{constructor(J=new g,Z=new g,$=new g,K=new g){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=$,this.v3=K}getPoint(J,Z=new g){let $=Z,K=this.v0,Q=this.v1,W=this.v2,H=this.v3;return $.set(Y5(J,K.x,Q.x,W.x,H.x),Y5(J,K.y,Q.y,W.y,H.y),Y5(J,K.z,Q.z,W.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class dJ extends i6{constructor(J=new U1,Z=new U1){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new U1){let $=Z;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new U1){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class FK extends i6{constructor(J=new g,Z=new g){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new g){let $=Z;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new g){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class cJ extends i6{constructor(J=new U1,Z=new U1,$=new U1){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=$}getPoint(J,Z=new U1){let $=Z,K=this.v0,Q=this.v1,W=this.v2;return $.set(H5(J,K.x,Q.x,W.x),H5(J,K.y,Q.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class nJ extends i6{constructor(J=new g,Z=new g,$=new g){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=$}getPoint(J,Z=new g){let $=Z,K=this.v0,Q=this.v1,W=this.v2;return $.set(H5(J,K.x,Q.x,W.x),H5(J,K.y,Q.y,W.y),H5(J,K.z,Q.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class sJ extends i6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new U1){let $=Z,K=this.points,Q=(K.length-1)*J,W=Math.floor(Q),H=Q-W,Y=K[W===0?W:W-1],X=K[W],U=K[W>K.length-2?K.length-1:W+1],G=K[W>K.length-3?K.length-1:W+2];return $.set(IW(H,Y.x,X.x,U.x,G.x),IW(H,Y.y,X.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,$=this.points.length;Z<$;Z++){let K=this.points[Z];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(new U1().fromArray(K))}return this}}var zJ=Object.freeze({__proto__:null,ArcCurve:GK,CatmullRomCurve3:g7,CubicBezierCurve:lJ,CubicBezierCurve3:NK,EllipseCurve:B5,LineCurve:dJ,LineCurve3:FK,QuadraticBezierCurve:cJ,QuadraticBezierCurve3:nJ,SplineCurve:sJ});class DK extends i6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zJ[$](Z,J))}return this}getPoint(J,Z){let $=J*this.getLength(),K=this.getCurveLengths(),Q=0;while(Q<K.length){if(K[Q]>=$){let W=K[Q]-$,H=this.curves[Q],Y=H.getLength(),X=Y===0?0:1-W/Y;return H.getPointAt(X,Z)}Q++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let $=0,K=this.curves.length;$<K;$++)Z+=this.curves[$].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let $=0;$<=J;$++)Z.push(this.getPoint($/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],$;for(let K=0,Q=this.curves;K<Q.length;K++){let W=Q[K],H=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,Y=W.getPoints(H);for(let X=0;X<Y.length;X++){let U=Y[X];if($&&$.equals(U))continue;Z.push(U),$=U}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,$=J.curves.length;Z<$;Z++){let K=J.curves[Z];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,$=this.curves.length;Z<$;Z++){let K=this.curves[Z];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,$=J.curves.length;Z<$;Z++){let K=J.curves[Z];this.curves.push(new zJ[K.type]().fromJSON(K))}return this.cacheLengths=null,this}}class H7 extends DK{constructor(J){super();if(this.type="Path",this.currentPoint=new U1,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,$=J.length;Z<$;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let $=new dJ(this.currentPoint.clone(),new U1(J,Z));return this.curves.push($),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,$,K){let Q=new cJ(this.currentPoint.clone(),new U1(J,Z),new U1($,K));return this.curves.push(Q),this.currentPoint.set($,K),this}bezierCurveTo(J,Z,$,K,Q,W){let H=new lJ(this.currentPoint.clone(),new U1(J,Z),new U1($,K),new U1(Q,W));return this.curves.push(H),this.currentPoint.set(Q,W),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),$=new sJ(Z);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,$,K,Q,W){let H=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+H,Z+Y,$,K,Q,W),this}absarc(J,Z,$,K,Q,W){return this.absellipse(J,Z,$,$,K,Q,W),this}ellipse(J,Z,$,K,Q,W,H,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Z+U,$,K,Q,W,H,Y),this}absellipse(J,Z,$,K,Q,W,H,Y){let X=new B5(J,Z,$,K,Q,W,H,Y);if(this.curves.length>0){let G=X.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class p7 extends H7{constructor(J){super(J);this.uuid=x7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let $=0,K=this.holes.length;$<K;$++)Z[$]=this.holes[$].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,$=J.holes.length;Z<$;Z++){let K=J.holes[Z];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,$=this.holes.length;Z<$;Z++){let K=this.holes[Z];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,$=J.holes.length;Z<$;Z++){let K=J.holes[Z];this.holes.push(new H7().fromJSON(K))}return this}}function dU(J,Z,$=2){let K=Z&&Z.length,Q=K?Z[0]*$:J.length,W=xH(J,0,Q,$,!0),H=[];if(!W||W.next===W.prev)return H;let Y,X,U;if(K)W=oU(J,Z,W,$);if(J.length>80*$){Y=J[0],X=J[1];let G=Y,E=X;for(let N=$;N<Q;N+=$){let F=J[N],R=J[N+1];if(F<Y)Y=F;if(R<X)X=R;if(F>G)G=F;if(R>E)E=R}U=Math.max(G-Y,E-X),U=U!==0?32767/U:0}return G5(W,H,$,Y,X,U,0),H}function xH(J,Z,$,K,Q){let W;if(Q===HG(J,Z,$,K)>0)for(let H=Z;H<$;H+=K)W=BW(H/K|0,J[H],J[H+1],W);else for(let H=$-K;H>=Z;H-=K)W=BW(H/K|0,J[H],J[H+1],W);if(W&&C9(W,W.next))N5(W),W=W.next;return W}function A7(J,Z){if(!J)return J;if(!Z)Z=J;let $=J,K;do if(K=!1,!$.steiner&&(C9($,$.next)||m0($.prev,$,$.next)===0)){if(N5($),$=Z=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Z);return Z}function G5(J,Z,$,K,Q,W,H){if(!J)return;if(!H&&W)JG(J,K,Q,W);let Y=J;while(J.prev!==J.next){let{prev:X,next:U}=J;if(W?nU(J,K,Q,W):cU(J)){Z.push(X.i,J.i,U.i),N5(J),J=U.next,Y=U.next;continue}if(J=U,J===Y){if(!H)G5(A7(J),Z,$,K,Q,W,1);else if(H===1)J=sU(A7(J),Z),G5(J,Z,$,K,Q,W,2);else if(H===2)iU(J,Z,$,K,Q,W);break}}}function cU(J){let Z=J.prev,$=J,K=J.next;if(m0(Z,$,K)>=0)return!1;let Q=Z.x,W=$.x,H=K.x,Y=Z.y,X=$.y,U=K.y,G=Math.min(Q,W,H),E=Math.min(Y,X,U),N=Math.max(Q,W,H),F=Math.max(Y,X,U),R=K.next;while(R!==Z){if(R.x>=G&&R.x<=N&&R.y>=E&&R.y<=F&&K5(Q,Y,W,X,H,U,R.x,R.y)&&m0(R.prev,R,R.next)>=0)return!1;R=R.next}return!0}function nU(J,Z,$,K){let Q=J.prev,W=J,H=J.next;if(m0(Q,W,H)>=0)return!1;let Y=Q.x,X=W.x,U=H.x,G=Q.y,E=W.y,N=H.y,F=Math.min(Y,X,U),R=Math.min(G,E,N),M=Math.max(Y,X,U),O=Math.max(G,E,N),D=eZ(F,R,Z,$,K),I=eZ(M,O,Z,$,K),B=J.prevZ,V=J.nextZ;while(B&&B.z>=D&&V&&V.z<=I){if(B.x>=F&&B.x<=M&&B.y>=R&&B.y<=O&&B!==Q&&B!==H&&K5(Y,G,X,E,U,N,B.x,B.y)&&m0(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,V.x>=F&&V.x<=M&&V.y>=R&&V.y<=O&&V!==Q&&V!==H&&K5(Y,G,X,E,U,N,V.x,V.y)&&m0(V.prev,V,V.next)>=0)return!1;V=V.nextZ}while(B&&B.z>=D){if(B.x>=F&&B.x<=M&&B.y>=R&&B.y<=O&&B!==Q&&B!==H&&K5(Y,G,X,E,U,N,B.x,B.y)&&m0(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(V&&V.z<=I){if(V.x>=F&&V.x<=M&&V.y>=R&&V.y<=O&&V!==Q&&V!==H&&K5(Y,G,X,E,U,N,V.x,V.y)&&m0(V.prev,V,V.next)>=0)return!1;V=V.nextZ}return!0}function sU(J,Z){let $=J;do{let K=$.prev,Q=$.next.next;if(!C9(K,Q)&&hH(K,$,$.next,Q)&&E5(K,Q)&&E5(Q,K))Z.push(K.i,$.i,Q.i),N5($),N5($.next),$=J=Q;$=$.next}while($!==J);return A7($)}function iU(J,Z,$,K,Q,W){let H=J;do{let Y=H.next.next;while(Y!==H.prev){if(H.i!==Y.i&&KG(H,Y)){let X=gH(H,Y);H=A7(H,H.next),X=A7(X,X.next),G5(H,Z,$,K,Q,W,0),G5(X,Z,$,K,Q,W,0);return}Y=Y.next}H=H.next}while(H!==J)}function oU(J,Z,$,K){let Q=[];for(let W=0,H=Z.length;W<H;W++){let Y=Z[W]*K,X=W<H-1?Z[W+1]*K:J.length,U=xH(J,Y,X,K,!1);if(U===U.next)U.steiner=!0;Q.push($G(U))}Q.sort(aU);for(let W=0;W<Q.length;W++)$=rU(Q[W],$);return $}function aU(J,Z){let $=J.x-Z.x;if($===0){if($=J.y-Z.y,$===0){let K=(J.next.y-J.y)/(J.next.x-J.x),Q=(Z.next.y-Z.y)/(Z.next.x-Z.x);$=K-Q}}return $}function rU(J,Z){let $=tU(J,Z);if(!$)return Z;let K=gH($,J);return A7(K,K.next),A7($,$.next)}function tU(J,Z){let $=Z,K=J.x,Q=J.y,W=-1/0,H;if(C9(J,$))return $;do{if(C9(J,$.next))return $.next;else if(Q<=$.y&&Q>=$.next.y&&$.next.y!==$.y){let E=$.x+(Q-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=K&&E>W){if(W=E,H=$.x<$.next.x?$:$.next,E===K)return H}}$=$.next}while($!==Z);if(!H)return null;let Y=H,X=H.x,U=H.y,G=1/0;$=H;do{if(K>=$.x&&$.x>=X&&K!==$.x&&bH(Q<U?K:W,Q,X,U,Q<U?W:K,Q,$.x,$.y)){let E=Math.abs(Q-$.y)/(K-$.x);if(E5($,J)&&(E<G||E===G&&($.x>H.x||$.x===H.x&&eU(H,$))))H=$,G=E}$=$.next}while($!==Y);return H}function eU(J,Z){return m0(J.prev,J,Z.prev)<0&&m0(Z.next,J,J.next)<0}function JG(J,Z,$,K){let Q=J;do{if(Q.z===0)Q.z=eZ(Q.x,Q.y,Z,$,K);Q.prevZ=Q.prev,Q.nextZ=Q.next,Q=Q.next}while(Q!==J);Q.prevZ.nextZ=null,Q.prevZ=null,ZG(Q)}function ZG(J){let Z,$=1;do{let K=J,Q;J=null;let W=null;Z=0;while(K){Z++;let H=K,Y=0;for(let U=0;U<$;U++)if(Y++,H=H.nextZ,!H)break;let X=$;while(Y>0||X>0&&H){if(Y!==0&&(X===0||!H||K.z<=H.z))Q=K,K=K.nextZ,Y--;else Q=H,H=H.nextZ,X--;if(W)W.nextZ=Q;else J=Q;Q.prevZ=W,W=Q}K=H}W.nextZ=null,$*=2}while(Z>1);return J}function eZ(J,Z,$,K,Q){return J=(J-$)*Q|0,Z=(Z-K)*Q|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function $G(J){let Z=J,$=J;do{if(Z.x<$.x||Z.x===$.x&&Z.y<$.y)$=Z;Z=Z.next}while(Z!==J);return $}function bH(J,Z,$,K,Q,W,H,Y){return(Q-H)*(Z-Y)>=(J-H)*(W-Y)&&(J-H)*(K-Y)>=($-H)*(Z-Y)&&($-H)*(W-Y)>=(Q-H)*(K-Y)}function K5(J,Z,$,K,Q,W,H,Y){return!(J===H&&Z===Y)&&bH(J,Z,$,K,Q,W,H,Y)}function KG(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!QG(J,Z)&&(E5(J,Z)&&E5(Z,J)&&WG(J,Z)&&(m0(J.prev,J,Z.prev)||m0(J,Z.prev,Z))||C9(J,Z)&&m0(J.prev,J,J.next)>0&&m0(Z.prev,Z,Z.next)>0)}function m0(J,Z,$){return(Z.y-J.y)*($.x-Z.x)-(Z.x-J.x)*($.y-Z.y)}function C9(J,Z){return J.x===Z.x&&J.y===Z.y}function hH(J,Z,$,K){let Q=MJ(m0(J,Z,$)),W=MJ(m0(J,Z,K)),H=MJ(m0($,K,J)),Y=MJ(m0($,K,Z));if(Q!==W&&H!==Y)return!0;if(Q===0&&qJ(J,$,Z))return!0;if(W===0&&qJ(J,K,Z))return!0;if(H===0&&qJ($,J,K))return!0;if(Y===0&&qJ($,Z,K))return!0;return!1}function qJ(J,Z,$){return Z.x<=Math.max(J.x,$.x)&&Z.x>=Math.min(J.x,$.x)&&Z.y<=Math.max(J.y,$.y)&&Z.y>=Math.min(J.y,$.y)}function MJ(J){return J>0?1:J<0?-1:0}function QG(J,Z){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Z.i&&$.next.i!==Z.i&&hH($,$.next,J,Z))return!0;$=$.next}while($!==J);return!1}function E5(J,Z){return m0(J.prev,J,J.next)<0?m0(J,Z,J.next)>=0&&m0(J,J.prev,Z)>=0:m0(J,Z,J.prev)<0||m0(J,J.next,Z)<0}function WG(J,Z){let $=J,K=!1,Q=(J.x+Z.x)/2,W=(J.y+Z.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&Q<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function gH(J,Z){let $=J$(J.i,J.x,J.y),K=J$(Z.i,Z.x,Z.y),Q=J.next,W=Z.prev;return J.next=Z,Z.prev=J,$.next=Q,Q.prev=$,K.next=$,$.prev=K,W.next=K,K.prev=W,K}function BW(J,Z,$,K){let Q=J$(J,Z,$);if(!K)Q.prev=Q,Q.next=Q;else Q.next=K.next,Q.prev=K,K.next.prev=Q,K.next=Q;return Q}function N5(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function J$(J,Z,$){return{i:J,x:Z,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function HG(J,Z,$,K){let Q=0;for(let W=Z,H=$-K;W<$;W+=K)Q+=(J[H]-J[W])*(J[W+1]+J[H+1]),H=W;return Q}class pH{static triangulate(J,Z,$=2){return dU(J,Z,$)}}class _7{static area(J){let Z=J.length,$=0;for(let K=Z-1,Q=0;Q<Z;K=Q++)$+=J[K].x*J[Q].y-J[Q].x*J[K].y;return $*0.5}static isClockWise(J){return _7.area(J)<0}static triangulateShape(J,Z){let $=[],K=[],Q=[];zW(J),kW($,J);let W=J.length;Z.forEach(zW);for(let Y=0;Y<Z.length;Y++)K.push(W),W+=Z[Y].length,kW($,Z[Y]);let H=pH.triangulate($,K);for(let Y=0;Y<H.length;Y+=3)Q.push(H.slice(Y,Y+3));return Q}}function zW(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function kW(J,Z){for(let $=0;$<Z.length;$++)J.push(Z[$].x),J.push(Z[$].y)}class m7 extends U6{constructor(J=new p7([new U1(0.5,0.5),new U1(-0.5,0.5),new U1(-0.5,-0.5),new U1(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let $=this,K=[],Q=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H];W(X)}this.setAttribute("position",new L0(K,3)),this.setAttribute("uv",new L0(Q,2)),this.computeVertexNormals();function W(H){let Y=[],X=Z.curveSegments!==void 0?Z.curveSegments:12,U=Z.steps!==void 0?Z.steps:1,G=Z.depth!==void 0?Z.depth:1,E=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,N=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,F=Z.bevelSize!==void 0?Z.bevelSize:N-0.1,R=Z.bevelOffset!==void 0?Z.bevelOffset:0,M=Z.bevelSegments!==void 0?Z.bevelSegments:3,O=Z.extrudePath,D=Z.UVGenerator!==void 0?Z.UVGenerator:YG,I,B=!1,V,k,z,q;if(O){I=O.getSpacedPoints(U),B=!0,E=!1;let K1=O.isCatmullRomCurve3?O.closed:!1;V=O.computeFrenetFrames(U,K1),k=new g,z=new g,q=new g}if(!E)M=0,N=0,F=0,R=0;let L=H.extractPoints(X),A=L.shape,w=L.holes;if(!_7.isClockWise(A))A=A.reverse();for(let K1=0,D1=w.length;K1<D1;K1++){let R1=w[K1];if(_7.isClockWise(R1))w[K1]=R1.reverse()}function j(K1){let j1=K1[0];for(let x1=1;x1<=K1.length;x1++){let m1=x1%K1.length,l1=K1[m1],Z0=l1.x-j1.x,E0=l1.y-j1.y,B0=Z0*Z0+E0*E0,m=Math.max(Math.abs(l1.x),Math.abs(l1.y),Math.abs(j1.x),Math.abs(j1.y)),u0=0.000000000000000000010000000000000001*m*m;if(B0<=u0){K1.splice(m1,1),x1--;continue}j1=l1}}j(A),w.forEach(j);let y=w.length,x=A;for(let K1=0;K1<y;K1++){let D1=w[K1];A=A.concat(D1)}function h(K1,D1,R1){if(!D1)t1("ExtrudeGeometry: vec does not exist");return K1.clone().addScaledVector(D1,R1)}let o=A.length;function f(K1,D1,R1){let j1,x1,m1,l1=K1.x-D1.x,Z0=K1.y-D1.y,E0=R1.x-K1.x,B0=R1.y-K1.y,m=l1*l1+Z0*Z0,u0=l1*B0-Z0*E0;if(Math.abs(u0)>Number.EPSILON){let W0=Math.sqrt(m),b0=Math.sqrt(E0*E0+B0*B0),z1=D1.x-Z0/W0,V0=D1.y+l1/W0,o1=R1.x-B0/b0,s1=R1.y+E0/b0,i0=((o1-z1)*B0-(s1-V0)*E0)/(l1*B0-Z0*E0);j1=z1+l1*i0-K1.x,x1=V0+Z0*i0-K1.y;let S=j1*j1+x1*x1;if(S<=2)return new U1(j1,x1);else m1=Math.sqrt(S/2)}else{let W0=!1;if(l1>Number.EPSILON){if(E0>Number.EPSILON)W0=!0}else if(l1<-Number.EPSILON){if(E0<-Number.EPSILON)W0=!0}else if(Math.sign(Z0)===Math.sign(B0))W0=!0;if(W0)j1=-Z0,x1=l1,m1=Math.sqrt(m);else j1=l1,x1=Z0,m1=Math.sqrt(m/2)}return new U1(j1/m1,x1/m1)}let l=[];for(let K1=0,D1=x.length,R1=D1-1,j1=K1+1;K1<D1;K1++,R1++,j1++){if(R1===D1)R1=0;if(j1===D1)j1=0;l[K1]=f(x[K1],x[R1],x[j1])}let u=[],i,e=l.concat();for(let K1=0,D1=y;K1<D1;K1++){let R1=w[K1];i=[];for(let j1=0,x1=R1.length,m1=x1-1,l1=j1+1;j1<x1;j1++,m1++,l1++){if(m1===x1)m1=0;if(l1===x1)l1=0;i[j1]=f(R1[j1],R1[m1],R1[l1])}u.push(i),e=e.concat(i)}let G1;if(M===0)G1=_7.triangulateShape(x,w);else{let K1=[],D1=[];for(let R1=0;R1<M;R1++){let j1=R1/M,x1=N*Math.cos(j1*Math.PI/2),m1=F*Math.sin(j1*Math.PI/2)+R;for(let l1=0,Z0=x.length;l1<Z0;l1++){let E0=h(x[l1],l[l1],m1);if(L1(E0.x,E0.y,-x1),j1===0)K1.push(E0)}for(let l1=0,Z0=y;l1<Z0;l1++){let E0=w[l1];i=u[l1];let B0=[];for(let m=0,u0=E0.length;m<u0;m++){let W0=h(E0[m],i[m],m1);if(L1(W0.x,W0.y,-x1),j1===0)B0.push(W0)}if(j1===0)D1.push(B0)}}G1=_7.triangulateShape(K1,D1)}let r=G1.length,Y1=F+R;for(let K1=0;K1<o;K1++){let D1=E?h(A[K1],e[K1],Y1):A[K1];if(!B)L1(D1.x,D1.y,0);else z.copy(V.normals[0]).multiplyScalar(D1.x),k.copy(V.binormals[0]).multiplyScalar(D1.y),q.copy(I[0]).add(z).add(k),L1(q.x,q.y,q.z)}for(let K1=1;K1<=U;K1++)for(let D1=0;D1<o;D1++){let R1=E?h(A[D1],e[D1],Y1):A[D1];if(!B)L1(R1.x,R1.y,G/U*K1);else z.copy(V.normals[K1]).multiplyScalar(R1.x),k.copy(V.binormals[K1]).multiplyScalar(R1.y),q.copy(I[K1]).add(z).add(k),L1(q.x,q.y,q.z)}for(let K1=M-1;K1>=0;K1--){let D1=K1/M,R1=N*Math.cos(D1*Math.PI/2),j1=F*Math.sin(D1*Math.PI/2)+R;for(let x1=0,m1=x.length;x1<m1;x1++){let l1=h(x[x1],l[x1],j1);L1(l1.x,l1.y,G+R1)}for(let x1=0,m1=w.length;x1<m1;x1++){let l1=w[x1];i=u[x1];for(let Z0=0,E0=l1.length;Z0<E0;Z0++){let B0=h(l1[Z0],i[Z0],j1);if(!B)L1(B0.x,B0.y,G+R1);else L1(B0.x,B0.y+I[U-1].y,I[U-1].x+R1)}}}T1(),C1();function T1(){let K1=K.length/3;if(E){let D1=0,R1=o*D1;for(let j1=0;j1<r;j1++){let x1=G1[j1];J0(x1[2]+R1,x1[1]+R1,x1[0]+R1)}D1=U+M*2,R1=o*D1;for(let j1=0;j1<r;j1++){let x1=G1[j1];J0(x1[0]+R1,x1[1]+R1,x1[2]+R1)}}else{for(let D1=0;D1<r;D1++){let R1=G1[D1];J0(R1[2],R1[1],R1[0])}for(let D1=0;D1<r;D1++){let R1=G1[D1];J0(R1[0]+o*U,R1[1]+o*U,R1[2]+o*U)}}$.addGroup(K1,K.length/3-K1,0)}function C1(){let K1=K.length/3,D1=0;y1(x,D1),D1+=x.length;for(let R1=0,j1=w.length;R1<j1;R1++){let x1=w[R1];y1(x1,D1),D1+=x1.length}$.addGroup(K1,K.length/3-K1,1)}function y1(K1,D1){let R1=K1.length;while(--R1>=0){let j1=R1,x1=R1-1;if(x1<0)x1=K1.length-1;for(let m1=0,l1=U+M*2;m1<l1;m1++){let Z0=o*m1,E0=o*(m1+1),B0=D1+j1+Z0,m=D1+x1+Z0,u0=D1+x1+E0,W0=D1+j1+E0;i1(B0,m,u0,W0)}}}function L1(K1,D1,R1){Y.push(K1),Y.push(D1),Y.push(R1)}function J0(K1,D1,R1){p1(K1),p1(D1),p1(R1);let j1=K.length/3,x1=D.generateTopUV($,K,j1-3,j1-2,j1-1);O0(x1[0]),O0(x1[1]),O0(x1[2])}function i1(K1,D1,R1,j1){p1(K1),p1(D1),p1(j1),p1(D1),p1(R1),p1(j1);let x1=K.length/3,m1=D.generateSideWallUV($,K,x1-6,x1-3,x1-2,x1-1);O0(m1[0]),O0(m1[1]),O0(m1[3]),O0(m1[1]),O0(m1[2]),O0(m1[3])}function p1(K1){K.push(Y[K1*3+0]),K.push(Y[K1*3+1]),K.push(Y[K1*3+2])}function O0(K1){Q.push(K1.x),Q.push(K1.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,$=this.parameters.options;return XG(Z,$,J)}static fromJSON(J,Z){let $=[];for(let Q=0,W=J.shapes.length;Q<W;Q++){let H=Z[J.shapes[Q]];$.push(H)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new zJ[K.type]().fromJSON(K);return new m7($,J.options)}}var YG={generateTopUV:function(J,Z,$,K,Q){let W=Z[$*3],H=Z[$*3+1],Y=Z[K*3],X=Z[K*3+1],U=Z[Q*3],G=Z[Q*3+1];return[new U1(W,H),new U1(Y,X),new U1(U,G)]},generateSideWallUV:function(J,Z,$,K,Q,W){let H=Z[$*3],Y=Z[$*3+1],X=Z[$*3+2],U=Z[K*3],G=Z[K*3+1],E=Z[K*3+2],N=Z[Q*3],F=Z[Q*3+1],R=Z[Q*3+2],M=Z[W*3],O=Z[W*3+1],D=Z[W*3+2];if(Math.abs(Y-G)<Math.abs(H-U))return[new U1(H,1-X),new U1(U,1-E),new U1(N,1-R),new U1(M,1-D)];else return[new U1(Y,1-X),new U1(G,1-E),new U1(F,1-R),new U1(O,1-D)]}};function XG(J,Z,$){if($.shapes=[],Array.isArray(J))for(let K=0,Q=J.length;K<Q;K++){let W=J[K];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Z),Z.extrudePath!==void 0)$.options.extrudePath=Z.extrudePath.toJSON();return $}class z5 extends U6{constructor(J=[new U1(0,-0.5),new U1(0.5,0),new U1(0,0.5)],Z=12,$=0,K=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:$,phiLength:K},Z=Math.floor(Z),K=N0(K,0,Math.PI*2);let Q=[],W=[],H=[],Y=[],X=[],U=1/Z,G=new g,E=new U1,N=new g,F=new g,R=new g,M=0,O=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:M=J[D+1].x-J[D].x,O=J[D+1].y-J[D].y,N.x=O*1,N.y=-M,N.z=O*0,R.copy(N),N.normalize(),Y.push(N.x,N.y,N.z);break;case J.length-1:R.normalize(),Y.push(R.x,R.y,R.z);break;default:M=J[D+1].x-J[D].x,O=J[D+1].y-J[D].y,N.x=O*1,N.y=-M,N.z=O*0,F.copy(N),N.x+=R.x,N.y+=R.y,N.z+=R.z,N.normalize(),Y.push(N.x,N.y,N.z),R.copy(F)}for(let D=0;D<=Z;D++){let I=$+D*U*K,B=Math.sin(I),V=Math.cos(I);for(let k=0;k<=J.length-1;k++){G.x=J[k].x*B,G.y=J[k].y,G.z=J[k].x*V,W.push(G.x,G.y,G.z),E.x=D/Z,E.y=k/(J.length-1),H.push(E.x,E.y);let z=Y[3*k+0]*B,q=Y[3*k+1],L=Y[3*k+0]*V;X.push(z,q,L)}}for(let D=0;D<Z;D++)for(let I=0;I<J.length-1;I++){let B=I+D*J.length,V=B,k=B+J.length,z=B+J.length+1,q=B+1;Q.push(V,k,q),Q.push(z,q,k)}this.setIndex(Q),this.setAttribute("position",new L0(W,3)),this.setAttribute("uv",new L0(H,2)),this.setAttribute("normal",new L0(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new z5(J.points,J.segments,J.phiStart,J.phiLength)}}class r0 extends U6{constructor(J=1,Z=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:$,heightSegments:K};let Q=J/2,W=Z/2,H=Math.floor($),Y=Math.floor(K),X=H+1,U=Y+1,G=J/H,E=Z/Y,N=[],F=[],R=[],M=[];for(let O=0;O<U;O++){let D=O*E-W;for(let I=0;I<X;I++){let B=I*G-Q;F.push(B,-D,0),R.push(0,0,1),M.push(I/H),M.push(1-O/Y)}}for(let O=0;O<Y;O++)for(let D=0;D<H;D++){let I=D+X*O,B=D+X*(O+1),V=D+1+X*(O+1),k=D+1+X*O;N.push(I,B,k),N.push(B,V,k)}this.setIndex(N),this.setAttribute("position",new L0(F,3)),this.setAttribute("normal",new L0(R,3)),this.setAttribute("uv",new L0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r0(J.width,J.height,J.widthSegments,J.heightSegments)}}class M6 extends U6{constructor(J=1,Z=32,$=16,K=0,Q=Math.PI*2,W=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:$,phiStart:K,phiLength:Q,thetaStart:W,thetaLength:H},Z=Math.max(3,Math.floor(Z)),$=Math.max(2,Math.floor($));let Y=Math.min(W+H,Math.PI),X=0,U=[],G=new g,E=new g,N=[],F=[],R=[],M=[];for(let O=0;O<=$;O++){let D=[],I=O/$,B=W+I*H,V=J*Math.cos(B),k=Math.sqrt(J*J-V*V),z=0;if(O===0&&W===0)z=0.5/Z;else if(O===$&&Y===Math.PI)z=-0.5/Z;for(let q=0;q<=Z;q++){let L=q/Z,A=K+L*Q;G.x=-k*Math.cos(A),G.y=V,G.z=k*Math.sin(A),F.push(G.x,G.y,G.z),E.copy(G).normalize(),R.push(E.x,E.y,E.z),M.push(L+z,1-I),D.push(X++)}U.push(D)}for(let O=0;O<$;O++)for(let D=0;D<Z;D++){let I=U[O][D+1],B=U[O][D],V=U[O+1][D],k=U[O+1][D+1];if(O!==0||W>0)N.push(I,B,k);if(O!==$-1||Y<Math.PI)N.push(B,V,k)}this.setIndex(N),this.setAttribute("position",new L0(F,3)),this.setAttribute("normal",new L0(R,3)),this.setAttribute("uv",new L0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class X8 extends U6{constructor(J=1,Z=0.4,$=12,K=48,Q=Math.PI*2,W=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:$,tubularSegments:K,arc:Q,thetaStart:W,thetaLength:H},$=Math.floor($),K=Math.floor(K);let Y=[],X=[],U=[],G=[],E=new g,N=new g,F=new g;for(let R=0;R<=$;R++){let M=W+R/$*H;for(let O=0;O<=K;O++){let D=O/K*Q;N.x=(J+Z*Math.cos(M))*Math.cos(D),N.y=(J+Z*Math.cos(M))*Math.sin(D),N.z=Z*Math.sin(M),X.push(N.x,N.y,N.z),E.x=J*Math.cos(D),E.y=J*Math.sin(D),F.subVectors(N,E).normalize(),U.push(F.x,F.y,F.z),G.push(O/K),G.push(R/$)}}for(let R=1;R<=$;R++)for(let M=1;M<=K;M++){let O=(K+1)*R+M-1,D=(K+1)*(R-1)+M-1,I=(K+1)*(R-1)+M,B=(K+1)*R+M;Y.push(O,D,B),Y.push(D,I,B)}this.setIndex(Y),this.setAttribute("position",new L0(X,3)),this.setAttribute("normal",new L0(U,3)),this.setAttribute("uv",new L0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class u7 extends U6{constructor(J=new nJ(new g(-1,-1,0),new g(-1,1,0),new g(1,1,0)),Z=64,$=1,K=8,Q=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Z,radius:$,radialSegments:K,closed:Q};let W=J.computeFrenetFrames(Z,Q);this.tangents=W.tangents,this.normals=W.normals,this.binormals=W.binormals;let H=new g,Y=new g,X=new U1,U=new g,G=[],E=[],N=[],F=[];R(),this.setIndex(F),this.setAttribute("position",new L0(G,3)),this.setAttribute("normal",new L0(E,3)),this.setAttribute("uv",new L0(N,2));function R(){for(let I=0;I<Z;I++)M(I);M(Q===!1?Z:0),D(),O()}function M(I){U=J.getPointAt(I/Z,U);let B=W.normals[I],V=W.binormals[I];for(let k=0;k<=K;k++){let z=k/K*Math.PI*2,q=Math.sin(z),L=-Math.cos(z);Y.x=L*B.x+q*V.x,Y.y=L*B.y+q*V.y,Y.z=L*B.z+q*V.z,Y.normalize(),E.push(Y.x,Y.y,Y.z),H.x=U.x+$*Y.x,H.y=U.y+$*Y.y,H.z=U.z+$*Y.z,G.push(H.x,H.y,H.z)}}function O(){for(let I=1;I<=Z;I++)for(let B=1;B<=K;B++){let V=(K+1)*(I-1)+(B-1),k=(K+1)*I+(B-1),z=(K+1)*I+B,q=(K+1)*(I-1)+B;F.push(V,k,q),F.push(k,z,q)}}function D(){for(let I=0;I<=Z;I++)for(let B=0;B<=K;B++)X.x=I/Z,X.y=B/K,N.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new u7(new zJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function l7(J){let Z={};for(let $ in J){Z[$]={};for(let K in J[$]){let Q=J[$][K];if(CW(Q))if(Q.isRenderTargetTexture)e1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[$][K]=null;else Z[$][K]=Q.clone();else if(Array.isArray(Q))if(CW(Q[0])){let W=[];for(let H=0,Y=Q.length;H<Y;H++)W[H]=Q[H].clone();Z[$][K]=W}else Z[$][K]=Q.slice();else Z[$][K]=Q}}return Z}function L6(J){let Z={};for(let $=0;$<J.length;$++){let K=l7(J[$]);for(let Q in K)Z[Q]=K[Q]}return Z}function CW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function UG(J){let Z=[];for(let $=0;$<J.length;$++)Z.push(J[$].clone());return Z}function OK(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return M0.workingColorSpace}var mH={clone:l7,merge:L6},GG=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,EG=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class U8 extends U7{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GG,this.fragmentShader=EG,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=l7(J.uniforms),this.uniformsGroups=UG(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let K in this.uniforms){let W=this.uniforms[K].value;if(W&&W.isTexture)Z.uniforms[K]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Z.uniforms[K]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Z.uniforms[K]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Z.uniforms[K]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Z.uniforms[K]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Z.uniforms[K]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Z.uniforms[K]={type:"m4",value:W.toArray()};else Z.uniforms[K]={value:W}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Z.extensions=$;return Z}fromJSON(J,Z){if(super.fromJSON(J,Z),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Z[K.value]||null;break;case"c":this.uniforms[$].value=new U0().setHex(K.value);break;case"v2":this.uniforms[$].value=new U1().fromArray(K.value);break;case"v3":this.uniforms[$].value=new g().fromArray(K.value);break;case"v4":this.uniforms[$].value=new f0().fromArray(K.value);break;case"m3":this.uniforms[$].value=new Q0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new P0().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class RK extends U8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class m8 extends U7{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new U0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new j6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class u8 extends m8{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U1(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return N0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return l6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){l6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class iJ extends U7{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new U0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new j6,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class qK extends U7{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class MK extends U7{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function L9(J,Z){if(!J||J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function LJ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class d7{constructor(J,Z,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Z.constructor($),this.sampleValues=Z,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,$=this._cachedIndex,K=Z[$],Q=Z[$-1];$:{J:{let W;Z:{K:if(!(J<K)){for(let H=$+2;;){if(K===void 0){if(J<Q)break K;return $=Z.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Q=K,K=Z[++$],J<K)break J}W=Z.length;break Z}if(!(J>=Q)){let H=Z[1];if(J<H)$=2,Q=H;for(let Y=$-2;;){if(Q===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=Q,Q=Z[--$-1],J>=Q)break J}W=$,$=0;break Z}break $}while($<W){let H=$+W>>>1;if(J<Z[H])W=H;else $=H+1}if(K=Z[$],Q=Z[$-1],Q===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Z.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Q,K)}return this.interpolate_($,Q,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Q=J*K;for(let W=0;W!==K;++W)Z[W]=$[Q+W];return Z}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class LK extends d7{constructor(J,Z,$,K){super(J,Z,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,$){let K=this.parameterPositions,Q=J-2,W=J+1,H=K[Q],Y=K[W];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Q=J,H=2*Z-$;break;case 2402:Q=K.length-2,H=Z+K[Q]-K[Q+1];break;default:Q=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*$-Z;break;case 2402:W=1,Y=$+K[1]-K[0];break;default:W=J-1,Y=Z}let X=($-Z)*0.5,U=this.valueSize;this._weightPrev=X/(Z-H),this._weightNext=X/(Y-$),this._offsetPrev=Q*U,this._offsetNext=W*U}interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,N=this._weightNext,F=($-Z)/(K-Z),R=F*F,M=R*F,O=-E*M+2*E*R-E*F,D=(1+E)*M+(-1.5-2*E)*R+(-0.5+E)*F+1,I=(-1-N)*M+(1.5+N)*R+0.5*F,B=N*M-N*R;for(let V=0;V!==H;++V)Q[V]=O*W[U+V]+D*W[X+V]+I*W[Y+V]+B*W[G+V];return Q}}class VK extends d7{constructor(J,Z,$,K){super(J,Z,$,K)}interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Z)/(K-Z),G=1-U;for(let E=0;E!==H;++E)Q[E]=W[X+E]*G+W[Y+E]*U;return Q}}class IK extends d7{constructor(J,Z,$,K){super(J,Z,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class BK extends d7{interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let F=($-Z)/(K-Z),R=1-F;for(let M=0;M!==H;++M)Q[M]=W[X+M]*R+W[Y+M]*F;return Q}let E=H*2,N=J-1;for(let F=0;F!==H;++F){let R=W[X+F],M=W[Y+F],O=N*E+F*2,D=G[O],I=G[O+1],B=J*E+F*2,V=U[B],k=U[B+1],z=FG($,Z,D,V,K);Q[F]=uH(z,R,I,k,M)}return Q}}function uH(J,Z,$,K,Q){let W=1-J;return W*W*W*Z+3*W*W*J*$+3*W*J*J*K+J*J*J*Q}function NG(J,Z,$,K,Q){let W=1-J;return 3*W*W*($-Z)+6*W*J*(K-$)+3*J*J*(Q-K)}function FG(J,Z,$,K,Q){let W=(J-Z)/(Q-Z);for(let H=0;H<8;H++){let Y=uH(W,Z,$,K,Q)-J;if(Math.abs(Y)<0.0000000001)break;let X=NG(W,Z,$,K,Q);if(Math.abs(X)<0.0000000001)break;W=Math.max(0,Math.min(1,W-Y/X))}return W}class o6{constructor(J,Z,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=L9(Z,this.TimeBufferType),this.values=L9($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,$;if(Z.toJSON!==this.toJSON)$=Z.toJSON(J);else{$={name:J.name,times:L9(J.times,Array),values:L9(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(LJ(J.settings))$.settings={inTangents:L9(J.settings.inTangents,Array),outTangents:L9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new IK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new VK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new LK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Z=new BK(this.times,this.values,this.getValueSize(),J);if(this.settings)Z.inTangents=this.settings.inTangents,Z.outTangents=this.settings.outTangents;return Z}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break;case 2303:Z=this.InterpolantFactoryMethodBezier;break}if(Z===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return e1("KeyframeTrack:",$),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let $=0,K=Z.length;$!==K;++$)Z[$]+=J;if(LJ(this.settings))_W(this.settings.inTangents,J),_W(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Z=this.times;for(let $=0,K=Z.length;$!==K;++$)Z[$]*=J;if(LJ(this.settings))PW(this.settings.inTangents,J),PW(this.settings.outTangents,J)}return this}trim(J,Z){let $=this.times,K=$.length,Q=0,W=K-1;while(Q!==K&&$[Q]<J)++Q;while(W!==-1&&$[W]>Z)--W;if(++W,Q!==0||W!==K){if(Q>=W)W=Math.max(W,1),Q=W-1;let H=this.getValueSize();this.times=$.slice(Q,W),this.values=this.values.slice(Q*H,W*H)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)t1("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Q=$.length;if(Q===0)t1("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let H=0;H!==Q;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){t1("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(W!==null&&W>Y){t1("KeyframeTrack: Out of order keys.",this,H,Y,W),J=!1;break}W=Y}if(K!==void 0){if(ZU(K))for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];if(isNaN(X)){t1("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Q=J.length-1,W=1;for(let H=1;H<Q;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!K){let G=H*$,E=G-$,N=G+$;for(let F=0;F!==$;++F){let R=Z[G+F];if(R!==Z[E+F]||R!==Z[N+F]){Y=!0;break}}}else Y=!0;if(Y){if(H!==W){J[W]=J[H];let G=H*$,E=W*$;for(let N=0;N!==$;++N)Z[E+N]=Z[G+N]}++W}}if(Q>0){J[W]=J[Q];for(let H=Q*$,Y=W*$,X=0;X!==$;++X)Z[Y+X]=Z[H+X];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Z.slice(0,W*$);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),K=new this.constructor(this.name,J,Z);if(K.createInterpolant=this.createInterpolant,LJ(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function _W(J,Z){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Z}function PW(J,Z){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Z}o6.prototype.ValueTypeName="";o6.prototype.TimeBufferType=Float32Array;o6.prototype.ValueBufferType=Float32Array;o6.prototype.DefaultInterpolation=2301;class c7 extends o6{constructor(J,Z,$){super(J,Z,$)}}c7.prototype.ValueTypeName="bool";c7.prototype.ValueBufferType=Array;c7.prototype.DefaultInterpolation=2300;c7.prototype.InterpolantFactoryMethodLinear=void 0;c7.prototype.InterpolantFactoryMethodSmooth=void 0;class zK extends o6{constructor(J,Z,$,K){super(J,Z,$,K)}}zK.prototype.ValueTypeName="color";class kK extends o6{constructor(J,Z,$,K){super(J,Z,$,K)}}kK.prototype.ValueTypeName="number";class CK extends d7{constructor(J,Z,$,K){super(J,Z,$,K)}interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=($-Z)/(K-Z),X=J*H;for(let U=X+H;X!==U;X+=4)I6.slerpFlat(Q,0,W,X-H,W,X,Y);return Q}}class oJ extends o6{constructor(J,Z,$,K){super(J,Z,$,K)}InterpolantFactoryMethodLinear(J){return new CK(this.times,this.values,this.getValueSize(),J)}}oJ.prototype.ValueTypeName="quaternion";oJ.prototype.InterpolantFactoryMethodSmooth=void 0;class n7 extends o6{constructor(J,Z,$){super(J,Z,$)}}n7.prototype.ValueTypeName="string";n7.prototype.ValueBufferType=Array;n7.prototype.DefaultInterpolation=2300;n7.prototype.InterpolantFactoryMethodLinear=void 0;n7.prototype.InterpolantFactoryMethodSmooth=void 0;class _K extends o6{constructor(J,Z,$,K){super(J,Z,$,K)}}_K.prototype.ValueTypeName="vector";class PK{constructor(J,Z,$){let K=this,Q=!1,W=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Q===!1){if(K.onStart!==void 0)K.onStart(U,W,H)}Q=!0},this.itemEnd=function(U){if(W++,K.onProgress!==void 0)K.onProgress(U,W,H);if(W===H){if(Q=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(U){if(K.onError!==void 0)K.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=X.length;G<E;G+=2){let N=X[G],F=X[G+1];if(N.global)N.lastIndex=0;if(N.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var lH=new PK;class AK{constructor(J){if(this.manager=J!==void 0?J:lH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Z){let $=this;return new Promise(function(K,Q){$.load(J,K,Z,Q)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}AK.DEFAULT_MATERIAL_NAME="__DEFAULT";class k5 extends q6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new U0(J),this.intensity=Z}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);return Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,Z}}class aJ extends k5{constructor(J,Z,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(q6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}toJSON(J){let Z=super.toJSON(J);return Z.object.groundColor=this.groundColor.getHex(),Z}}var tZ=new P0,AW=new g,TW=new g;class rJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U1(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new P0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new P7,this._frameExtents=new U1(1,1),this._viewportCount=1,this._viewports=[new f0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera;AW.setFromMatrixPosition(J.matrixWorld),Z.position.copy(AW),TW.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(TW),Z.updateMatrixWorld(),this._updateMatrix(Z,this.matrix,this._frustum)}_updateMatrix(J,Z,$,K){tZ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(tZ,J.coordinateSystem,J.reversedDepth);let Q=this._frameExtents,W=K?K.z/Q.x:1,H=K?K.w/Q.y:1,Y=K?K.x/Q.x:0,X=K?K.y/Q.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Z.set(0.5*W,0,0,0.5*W+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Z.set(0.5*W,0,0,0.5*W+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Z.multiply(tZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var VJ=new g,IJ=new I6,R8=new g;class tJ extends q6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new P0,this.projectionMatrix=new P0,this.projectionMatrixInverse=new P0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(VJ,IJ,R8),R8.x===1&&R8.y===1&&R8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(VJ,IJ,R8.set(1,1,1)).invert()}updateWorldMatrix(J,Z,$=!1){let K=super.updateWorldMatrix(J,Z,$);if(this.matrixWorld.decompose(VJ,IJ,R8),R8.x===1&&R8.y===1&&R8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(VJ,IJ,R8.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var W7=new g,wW=new U1,SW=new U1;class V6 extends tJ{constructor(J=50,Z=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=k9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(Q5*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return k9*2*Math.atan(Math.tan(Q5*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,$){W7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(W7.x,W7.y).multiplyScalar(-J/W7.z),W7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(W7.x,W7.y).multiplyScalar(-J/W7.z)}getViewSize(J,Z){return this.getViewBounds(J,wW,SW),Z.subVectors(SW,wW)}setViewOffset(J,Z,$,K,Q,W){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Q,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(Q5*0.5*this.fov)/this.zoom,$=2*Z,K=this.aspect*$,Q=-0.5*K,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=W;Q+=W.offsetX*K/Y,Z-=W.offsetY*$/X,K*=W.width/Y,$*=W.height/X}let H=this.filmOffset;if(H!==0)Q+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Q,Q+K,Z,Z-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}class dH extends rJ{constructor(){super(new V6(90,1,0.5,500));this.isPointLightShadow=!0}}class s7 extends k5{constructor(J,Z,$=0,K=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new dH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Z=super.toJSON(J);return Z.object.distance=this.distance,Z.object.decay=this.decay,Z.object.shadow=this.shadow.toJSON(),Z}}class eJ extends tJ{constructor(J=-1,Z=1,$=1,K=-1,Q=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=$,this.bottom=K,this.near=Q,this.far=W,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,$,K,Q,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Q,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Q=$-J,W=$+J,H=K+Z,Y=K-Z;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Q+=X*this.view.offsetX,W=Q+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Q,W,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}class cH extends rJ{constructor(){super(new eJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class JZ extends k5{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(q6.DEFAULT_UP),this.updateMatrix(),this.target=new q6,this.shadow=new cH}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Z=super.toJSON(J);return Z.object.shadow=this.shadow.toJSON(),Z.object.target=this.target.uuid,Z}}var V9=-90,I9=1;class C5 extends q6{constructor(J,Z,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new V6(V9,I9,J,Z);K.layers=this.layers,this.add(K);let Q=new V6(V9,I9,J,Z);Q.layers=this.layers,this.add(Q);let W=new V6(V9,I9,J,Z);W.layers=this.layers,this.add(W);let H=new V6(V9,I9,J,Z);H.layers=this.layers,this.add(H);let Y=new V6(V9,I9,J,Z);Y.layers=this.layers,this.add(Y);let X=new V6(V9,I9,J,Z);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[$,K,Q,W,H,Y]=Z;for(let X of Z)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Q.up.set(0,0,-1),Q.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Q.up.set(0,0,1),Q.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Z)this.add(X),X.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Q,W,H,Y,X,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let R=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,Q),J.setRenderTarget($,1,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,W),J.setRenderTarget($,2,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,H),J.setRenderTarget($,3,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,Y),J.setRenderTarget($,4,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,X),$.texture.mipmapsAutoUpdate=R,J.setRenderTarget($,5,K),M&&J.autoClear===!1)J.clearDepth();J.render(Z,U),J.setRenderTarget(G,E,N),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class TK extends V6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var wK="\\[\\]\\.:\\/",DG=new RegExp("["+wK+"]","g"),SK="[^"+wK+"]",OG="[^"+wK.replace("\\.","")+"]",RG=/((?:WC+[\/:])*)/.source.replace("WC",SK),qG=/(WCOD+)?/.source.replace("WCOD",OG),MG=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",SK),LG=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",SK),VG=new RegExp("^"+RG+qG+MG+LG+"$"),IG=["material","materials","bones","map"],BJ=["__proto__","constructor","prototype"];class nH{constructor(J,Z,$){let K=$||_0.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,K)}getValue(J,Z){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Z)}setValue(J,Z){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Q=$.length;K!==Q;++K)$[K].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,$=J.length;Z!==$;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,$=J.length;Z!==$;++Z)J[Z].unbind()}}class _0{constructor(J,Z,$){this.path=Z,this.parsedPath=$||_0.parseTrackName(Z),this.node=_0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,$){if(!(J&&J.isAnimationObjectGroup))return new _0(J,Z,$);else return new _0.Composite(J,Z,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(DG,"")}static parseTrackName(J){let Z=VG.exec(J);if(Z===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Q=$.nodeName.substring(K+1);if(IG.indexOf(Q)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Q}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Z);if($!==void 0)return $}if(J.children){let $=function(Q){for(let W=0;W<Q.length;W++){let H=Q[W];if(H.name===Z||H.uuid===Z)return H;let Y=$(H.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)J[Z++]=$[K]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)$[K]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)$[K]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)$[K]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,$=Z.objectName,K=Z.propertyName,Q=Z.propertyIndex;if(!J)J=_0.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){e1("PropertyBinding: No target node found for track: "+this.path+".");return}if(BJ.includes($)||BJ.includes(Z.objectIndex)||BJ.includes(K)||BJ.includes(Q)){t1("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let X=Z.objectIndex;switch($){case"materials":if(!J.material){t1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){t1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){t1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){t1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){t1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){t1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){t1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let W=J[K];if(W===void 0){let X=Z.nodeName;t1("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Q!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){t1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){t1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Q]!==void 0)Q=J.morphTargetDictionary[Q]}if(W[Q]===void 0){t1("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=Q}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_0.Composite=nH;_0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_0.prototype.GetterByBindingType=[_0.prototype._getValue_direct,_0.prototype._getValue_array,_0.prototype._getValue_arrayElement,_0.prototype._getValue_toArray];_0.prototype.SetterByBindingTypeAndVersioning=[[_0.prototype._setValue_direct,_0.prototype._setValue_direct_setNeedsUpdate,_0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_array,_0.prototype._setValue_array_setNeedsUpdate,_0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_arrayElement,_0.prototype._setValue_arrayElement_setNeedsUpdate,_0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_fromArray,_0.prototype._setValue_fromArray_setNeedsUpdate,_0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var jW=new P0;class ZZ{constructor(J,Z,$=0,K=1/0){this.ray=new yJ(J,Z),this.near=$,this.far=K,this.camera=null,this.layers=new V5,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Z){this.ray.set(J,Z)}setFromCamera(J,Z){if(Z.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Z.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Z).sub(this.ray.origin).normalize(),this.camera=Z;else if(Z.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Z.projectionMatrix.elements[14]).unproject(Z),this.ray.direction.set(0,0,-1).transformDirection(Z.matrixWorld),this.camera=Z;else t1("Raycaster: Unsupported camera type: "+Z.type)}setFromXRController(J){return jW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jW),this}intersectObject(J,Z=!0,$=[]){return Z$(J,this,$,Z),$.sort(fW),$}intersectObjects(J,Z=!0,$=[]){for(let K=0,Q=J.length;K<Q;K++)Z$(J[K],this,$,Z);return $.sort(fW),$}}function fW(J,Z){return J.distance-Z.distance}function Z$(J,Z,$,K){let Q=!0;if(J.layers.test(Z.layers)){if(J.raycast(Z,$)===!1)Q=!1}if(Q===!0&&K===!0){let W=J.children;for(let H=0,Y=W.length;H<Y;H++)Z$(W[H],Z,$,!0)}}class sH{static{this.prototype.isMatrix2=!0}constructor(J,Z,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Z,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Z=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Z];return this}set(J,Z,$,K){let Q=this.elements;return Q[0]=J,Q[2]=Z,Q[1]=$,Q[3]=K,this}}function jK(J,Z,$,K){let Q=BG(K);switch($){case 1021:return J*Z;case 1028:return J*Z/Q.components*Q.byteLength;case 1029:return J*Z/Q.components*Q.byteLength;case 1030:return J*Z*2/Q.components*Q.byteLength;case 1031:return J*Z*2/Q.components*Q.byteLength;case 1022:return J*Z*3/Q.components*Q.byteLength;case 1023:return J*Z*4/Q.components*Q.byteLength;case 1033:return J*Z*4/Q.components*Q.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function BG(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)e1("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function OY(){let J=null,Z=!1,$=null,K=null;function Q(W,H){K=J.requestAnimationFrame(Q),$(W,H)}return{start:function(){if(Z===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Q),Z=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Z=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function AG(J){let Z=new WeakMap;function $(X,U){let{array:G,usage:E}=X,N=G.byteLength,F=J.createBuffer();J.bindBuffer(U,F),J.bufferData(U,G,E),X.onUploadCallback();let R;if(G instanceof Float32Array)R=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)R=J.HALF_FLOAT;else if(G instanceof Uint16Array)R=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)R=J.SHORT;else if(G instanceof Uint32Array)R=J.UNSIGNED_INT;else if(G instanceof Int32Array)R=J.INT;else if(G instanceof Int8Array)R=J.BYTE;else if(G instanceof Uint8Array)R=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)R=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:F,type:R,bytesPerElement:G.BYTES_PER_ELEMENT,version:X.version,size:N}}function K(X,U,G){let{array:E,updateRanges:N}=U;if(J.bindBuffer(G,X),N.length===0)J.bufferSubData(G,0,E);else{N.sort(Q);let F=0;for(let R=1;R<N.length;R++){let M=N[F],O=N[R];if(O.start<=M.start+M.count+1)M.count=Math.max(M.count,O.start+O.count-M.start);else++F,N[F]=O}N.length=F+1;for(let R=0,M=N.length;R<M;R++){let O=N[R];J.bufferSubData(G,O.start*E.BYTES_PER_ELEMENT,E,O.start,O.count)}U.clearUpdateRanges()}U.onUploadCallback()}function Q(X,U){return X.start-U.start}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Z.get(X)}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;let U=Z.get(X);if(U)J.deleteBuffer(U.buffer),Z.delete(X)}function Y(X,U){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let E=Z.get(X);if(!E||E.version<X.version)Z.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let G=Z.get(X);if(G===void 0)Z.set(X,$(X,U));else if(G.version<X.version){if(G.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(G.buffer,X,U),G.version=X.version}}return{get:W,remove:H,update:Y}}var TG=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wG=`#ifdef USE_ALPHAHASH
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
#endif`,SG=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jG=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fG=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yG=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xG=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bG=`#ifdef USE_BATCHING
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
#endif`,hG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uG=`#ifdef USE_IRIDESCENCE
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
#endif`,lG=`#ifdef USE_BUMPMAP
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
#endif`,dG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tG=`#define PI 3.141592653589793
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
} // validated`,eG=`vec3 transformedNormal = objectNormal;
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
#endif`,JE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$E=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QE="gl_FragColor = linearToOutputTexel( gl_FragColor );",WE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,HE=`#ifdef USE_ENVMAP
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
#endif`,YE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XE=`#ifdef USE_ENVMAP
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
#endif`,UE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,GE=`#ifdef USE_ENVMAP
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
#endif`,EE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,RE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ME=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,VE=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,IE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CE=`PhysicalMaterial material;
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
#endif`,_E=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,PE=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,AE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,TE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,SE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hE=`#if defined( USE_POINTS_UV )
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
#endif`,gE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uE=`#if defined( USE_MORPHCOLORS )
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
#endif`,lE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dE=`#ifdef USE_MORPHTARGETS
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
#endif`,cE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rE=`#ifdef USE_NORMALMAP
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
#endif`,tE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$N=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,QN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,EN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FN=`float getShadowMask() {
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
}`,DN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ON=`#ifdef USE_SKINNING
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
#endif`,RN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qN=`#ifdef USE_SKINNING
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
#endif`,MN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BN=`#ifdef USE_TRANSMISSION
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
#endif`,zN=`#ifdef USE_TRANSMISSION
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
#endif`,kN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_N=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TN=`uniform sampler2D t2D;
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
}`,wN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SN=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vN=`#include <common>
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
}`,yN=`#if DEPTH_PACKING == 3200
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
}`,xN=`#define DISTANCE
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
}`,bN=`#define DISTANCE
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
}`,hN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pN=`uniform float scale;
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
}`,mN=`uniform vec3 diffuse;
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
}`,uN=`#include <common>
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
}`,lN=`uniform vec3 diffuse;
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
}`,dN=`#define LAMBERT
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
}`,cN=`#define LAMBERT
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
}`,nN=`#define MATCAP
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
}`,sN=`#define MATCAP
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
}`,iN=`#define NORMAL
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
}`,oN=`#define NORMAL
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
}`,aN=`#define PHONG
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
}`,rN=`#define PHONG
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
}`,tN=`#define STANDARD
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
}`,eN=`#define STANDARD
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
}`,JF=`#define TOON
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
}`,ZF=`#define TOON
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
}`,$F=`uniform float size;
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
}`,KF=`uniform vec3 diffuse;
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
}`,QF=`#include <common>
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
}`,WF=`uniform vec3 color;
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
}`,HF=`uniform float rotation;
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
}`,YF=`uniform vec3 diffuse;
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
}`,D0={alphahash_fragment:TG,alphahash_pars_fragment:wG,alphamap_fragment:SG,alphamap_pars_fragment:jG,alphatest_fragment:fG,alphatest_pars_fragment:vG,aomap_fragment:yG,aomap_pars_fragment:xG,batching_pars_vertex:bG,batching_vertex:hG,begin_vertex:gG,beginnormal_vertex:pG,bsdfs:mG,iridescence_fragment:uG,bumpmap_pars_fragment:lG,clipping_planes_fragment:dG,clipping_planes_pars_fragment:cG,clipping_planes_pars_vertex:nG,clipping_planes_vertex:sG,color_fragment:iG,color_pars_fragment:oG,color_pars_vertex:aG,color_vertex:rG,common:tG,defaultnormal_vertex:eG,displacementmap_pars_vertex:JE,displacementmap_vertex:ZE,emissivemap_fragment:$E,emissivemap_pars_fragment:KE,colorspace_fragment:QE,colorspace_pars_fragment:WE,envmap_fragment:HE,envmap_common_pars_fragment:YE,envmap_pars_fragment:XE,envmap_pars_vertex:UE,envmap_physical_pars_fragment:VE,envmap_vertex:GE,fog_vertex:EE,fog_pars_vertex:NE,fog_fragment:FE,fog_pars_fragment:DE,gradientmap_pars_fragment:OE,lightmap_pars_fragment:RE,lights_lambert_fragment:qE,lights_lambert_pars_fragment:ME,lights_pars_begin:LE,lights_toon_fragment:IE,lights_toon_pars_fragment:BE,lights_phong_fragment:zE,lights_phong_pars_fragment:kE,lights_physical_fragment:CE,lights_physical_pars_fragment:_E,lights_fragment_begin:PE,lights_fragment_maps:AE,lights_fragment_end:TE,lightprobes_pars_fragment:wE,logdepthbuf_fragment:SE,logdepthbuf_pars_fragment:jE,logdepthbuf_pars_vertex:fE,logdepthbuf_vertex:vE,map_fragment:yE,map_pars_fragment:xE,map_particle_fragment:bE,map_particle_pars_fragment:hE,metalnessmap_fragment:gE,metalnessmap_pars_fragment:pE,morphinstance_vertex:mE,morphcolor_vertex:uE,morphnormal_vertex:lE,morphtarget_pars_vertex:dE,morphtarget_vertex:cE,normal_fragment_begin:nE,normal_fragment_maps:sE,normal_pars_fragment:iE,normal_pars_vertex:oE,normal_vertex:aE,normalmap_pars_fragment:rE,clearcoat_normal_fragment_begin:tE,clearcoat_normal_fragment_maps:eE,clearcoat_pars_fragment:JN,iridescence_pars_fragment:ZN,opaque_fragment:$N,packing:KN,premultiplied_alpha_fragment:QN,project_vertex:WN,dithering_fragment:HN,dithering_pars_fragment:YN,roughnessmap_fragment:XN,roughnessmap_pars_fragment:UN,shadowmap_pars_fragment:GN,shadowmap_pars_vertex:EN,shadowmap_vertex:NN,shadowmask_pars_fragment:FN,skinbase_vertex:DN,skinning_pars_vertex:ON,skinning_vertex:RN,skinnormal_vertex:qN,specularmap_fragment:MN,specularmap_pars_fragment:LN,tonemapping_fragment:VN,tonemapping_pars_fragment:IN,transmission_fragment:BN,transmission_pars_fragment:zN,uv_pars_fragment:kN,uv_pars_vertex:CN,uv_vertex:_N,worldpos_vertex:PN,background_vert:AN,background_frag:TN,backgroundCube_vert:wN,backgroundCube_frag:SN,cube_vert:jN,cube_frag:fN,depth_vert:vN,depth_frag:yN,distance_vert:xN,distance_frag:bN,equirect_vert:hN,equirect_frag:gN,linedashed_vert:pN,linedashed_frag:mN,meshbasic_vert:uN,meshbasic_frag:lN,meshlambert_vert:dN,meshlambert_frag:cN,meshmatcap_vert:nN,meshmatcap_frag:sN,meshnormal_vert:iN,meshnormal_frag:oN,meshphong_vert:aN,meshphong_frag:rN,meshphysical_vert:tN,meshphysical_frag:eN,meshtoon_vert:JF,meshtoon_frag:ZF,points_vert:$F,points_frag:KF,shadow_vert:QF,shadow_frag:WF,sprite_vert:HF,sprite_frag:YF};class WZ extends s6{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new gJ(K),this._setTextureOptions(Z),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new v6(5,5,5),Q=new U8({name:"CubemapFromEquirect",uniforms:l7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:X6,blending:w7});Q.uniforms.tEquirect.value=Z;let W=new c0(K,Q),H=Z.minFilter;if(Z.minFilter===T9)Z.minFilter=c6;return new C5(1,10,this).update(J,W),Z.minFilter=H,W.geometry.dispose(),W.material.dispose(),this}clear(J,Z=!0,$=!0,K=!0){let Q=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Z,$,K);J.setRenderTarget(Q)}}class xK{constructor(J,Z){this._renderer=J,this._name=Z,this._cubeCamera=new C5(1,10,null),this._boxMesh=new c0(new v6(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Z){let $;if(J.mapping===S7||J.mapping===Y7){if(this._cubemapMaterial===null)this._cubemapMaterial=oH(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=iH(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Z,0,$),Z}render(J,Z,$){let K=this._boxMesh,Q=this._cubeCamera;K.material=$,Q.renderTarget=J,Q.activeMipmapLevel=Z;let W=J.width>>Z;J.viewport.set(0,0,W,W),Q.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=oH(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=iH(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function QZ(J,Z,$){return new WZ(J,{minFilter:T9,generateMipmaps:Z,type:M8,colorSpace:r$,depthBuffer:$})}function y9(J,Z,$){return new U8({name:J,uniforms:Z,vertexShader:D0.cube_vert,fragmentShader:$,side:X6,blending:w7,depthTest:!1,depthWrite:!1})}function iH(J){return y9(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oH(J){return y9(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var XF=256,aH=256,UF=512;class RY{constructor(J){this._cubeMapGenerator=new xK(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Z,$=null){let K=Z*9-1,Q=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,W=Math.min(Math.max(M5(6/Q),16),XF),H=Math.min(2*W,aH),Y=2/H,X=2/W,U=Math.max(Math.sqrt(Math.max(Q*Q-X*X/3-Y*Y/6,0)),0.25*X);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=QZ(W,!1,!1),$.texture.minFilter=c6;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=GF();let E=this._blurMaterial.uniforms;return E.envMap.value=G.texture,E.falloff.value=-0.5/(U*U),E.level.value=Math.log2(G.width/H),E.sourceSize.value=H,E.radius.value=W>16?Math.ceil(4*U/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Z=J.image,K=J.mapping===S7||J.mapping===Y7?Z[0].width||Z[0].image.width:Z.width/8,Q=Math.min(Math.max(M5(K),aH),UF);if(this._sourceTarget!==null&&this._sourceTarget.width!==Q)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=QZ(Q,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function GF(){return y9("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var S1={common:{diffuse:{value:new U0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q0},alphaMap:{value:null},alphaMapTransform:{value:new Q0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q0}},envmap:{envMap:{value:null},envMapRotation:{value:new Q0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q0},normalScale:{value:new U1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new U0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q0},alphaTest:{value:0},uvTransform:{value:new Q0}},sprite:{diffuse:{value:new U0(16777215)},opacity:{value:1},center:{value:new U1(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q0},alphaMap:{value:null},alphaMapTransform:{value:new Q0},alphaTest:{value:0}}},V8={basic:{uniforms:L6([S1.common,S1.specularmap,S1.envmap,S1.aomap,S1.lightmap,S1.fog]),vertexShader:D0.meshbasic_vert,fragmentShader:D0.meshbasic_frag},lambert:{uniforms:L6([S1.common,S1.specularmap,S1.envmap,S1.aomap,S1.lightmap,S1.emissivemap,S1.bumpmap,S1.normalmap,S1.displacementmap,S1.fog,S1.lights,{emissive:{value:new U0(0)},envMapIntensity:{value:1}}]),vertexShader:D0.meshlambert_vert,fragmentShader:D0.meshlambert_frag},phong:{uniforms:L6([S1.common,S1.specularmap,S1.envmap,S1.aomap,S1.lightmap,S1.emissivemap,S1.bumpmap,S1.normalmap,S1.displacementmap,S1.fog,S1.lights,{emissive:{value:new U0(0)},specular:{value:new U0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:D0.meshphong_vert,fragmentShader:D0.meshphong_frag},standard:{uniforms:L6([S1.common,S1.envmap,S1.aomap,S1.lightmap,S1.emissivemap,S1.bumpmap,S1.normalmap,S1.displacementmap,S1.roughnessmap,S1.metalnessmap,S1.fog,S1.lights,{emissive:{value:new U0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:D0.meshphysical_vert,fragmentShader:D0.meshphysical_frag},toon:{uniforms:L6([S1.common,S1.aomap,S1.lightmap,S1.emissivemap,S1.bumpmap,S1.normalmap,S1.displacementmap,S1.gradientmap,S1.fog,S1.lights,{emissive:{value:new U0(0)}}]),vertexShader:D0.meshtoon_vert,fragmentShader:D0.meshtoon_frag},matcap:{uniforms:L6([S1.common,S1.bumpmap,S1.normalmap,S1.displacementmap,S1.fog,{matcap:{value:null}}]),vertexShader:D0.meshmatcap_vert,fragmentShader:D0.meshmatcap_frag},points:{uniforms:L6([S1.points,S1.fog]),vertexShader:D0.points_vert,fragmentShader:D0.points_frag},dashed:{uniforms:L6([S1.common,S1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:D0.linedashed_vert,fragmentShader:D0.linedashed_frag},depth:{uniforms:L6([S1.common,S1.displacementmap]),vertexShader:D0.depth_vert,fragmentShader:D0.depth_frag},normal:{uniforms:L6([S1.common,S1.bumpmap,S1.normalmap,S1.displacementmap,{opacity:{value:1}}]),vertexShader:D0.meshnormal_vert,fragmentShader:D0.meshnormal_frag},sprite:{uniforms:L6([S1.sprite,S1.fog]),vertexShader:D0.sprite_vert,fragmentShader:D0.sprite_frag},background:{uniforms:{uvTransform:{value:new Q0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:D0.background_vert,fragmentShader:D0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q0}},vertexShader:D0.backgroundCube_vert,fragmentShader:D0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:D0.cube_vert,fragmentShader:D0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:D0.equirect_vert,fragmentShader:D0.equirect_frag},distance:{uniforms:L6([S1.common,S1.displacementmap,{referencePosition:{value:new g},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:D0.distance_vert,fragmentShader:D0.distance_frag},shadow:{uniforms:L6([S1.lights,S1.fog,{color:{value:new U0(0)},opacity:{value:1}}]),vertexShader:D0.shadow_vert,fragmentShader:D0.shadow_frag}};V8.physical={uniforms:L6([V8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q0},clearcoatNormalScale:{value:new U1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Q0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q0},sheen:{value:0},sheenColor:{value:new U0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q0},transmissionSamplerSize:{value:new U1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q0},attenuationDistance:{value:0},attenuationColor:{value:new U0(0)},specularColor:{value:new U0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q0},anisotropyVector:{value:new U1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q0}}]),vertexShader:D0.meshphysical_vert,fragmentShader:D0.meshphysical_frag};var $Z={r:0,b:0,g:0},EF=new P0,qY=new Q0;qY.set(-1,0,0,0,1,0,0,0,1);function NF(J,Z,$,K,Q,W){let H=new U0(0),Y=Q===!0?0:1,X,U,G=null,E=0,N=null,F=new WeakMap,R=null;function M(k){let z=k.isScene===!0?k.background:null;if(z&&z.isTexture){let q=z.mapping;if((q===S7||q===Y7||q===O5||q===R5)&&k.backgroundBlurriness>0&&z.isPMREMTexture===!1)z=O(k);else z=Z.get(z)}return z}function O(k){let z=k.background,q=F.get(k);if(q===void 0)q={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){q.texture.removeEventListener("dispose",q.onTextureDispose),q.texture=null,q.renderTarget.dispose(),q.renderTarget=null}},F.set(k,q);let L=k.backgroundBlurriness;if(q.texture!==z||q.version!==z.pmremVersion||q.blurriness!==L){let A=z.image;if(!(A&&(z.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(R===null)R=new RY(J);if(q.renderTarget=R.fromTexture(z,L,q.renderTarget),q.texture!==z){if(q.texture!==null)q.texture.removeEventListener("dispose",q.onTextureDispose);z.addEventListener("dispose",q.onTextureDispose),q.texture=z}q.version=z.pmremVersion,q.blurriness=L}return q.renderTarget.texture}function D(k){let z=!1,q=M(k);if(q===null)B(H,Y);else if(q&&q.isColor)B(q,1),z=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(L==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||z)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function I(k,z){let q=M(z);if(q&&q.isCubeTexture){if(U===void 0)U=new c0(new v6(1,1,1),new U8({name:"BackgroundCubeMaterial",uniforms:l7(V8.backgroundCube.uniforms),vertexShader:V8.backgroundCube.vertexShader,fragmentShader:V8.backgroundCube.fragmentShader,side:X6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(L,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(U);if(U.material.uniforms.envMap.value=q,U.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(EF.makeRotationFromEuler(z.backgroundRotation)).transpose(),q.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(qY);if(U.material.toneMapped=M0.getTransfer(q.colorSpace)!==S0,G!==q||E!==q.version||N!==J.toneMapping)U.material.needsUpdate=!0,G=q,E=q.version,N=J.toneMapping;U.layers.enableAll(),k.unshift(U,U.geometry,U.material,0,0,null)}else if(q&&q.isTexture){if(X===void 0)X=new c0(new r0(2,2),new U8({name:"BackgroundMaterial",uniforms:l7(V8.background.uniforms),vertexShader:V8.background.vertexShader,fragmentShader:V8.background.fragmentShader,side:P9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=q,X.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,X.material.toneMapped=M0.getTransfer(q.colorSpace)!==S0,q.matrixAutoUpdate===!0)q.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(q.matrix),G!==q||E!==q.version||N!==J.toneMapping)X.material.needsUpdate=!0,G=q,E=q.version,N=J.toneMapping;X.layers.enableAll(),k.unshift(X,X.geometry,X.material,0,0,null)}}function B(k,z){k.getRGB($Z,OK(J)),$.buffers.color.setClear($Z.r,$Z.g,$Z.b,z,W)}function V(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(F=new WeakMap,R!==null)R.dispose(),R=null}return{getClearColor:function(){return H},setClearColor:function(k,z=1){H.set(k),Y=z,B(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(k){Y=k,B(H,Y)},render:D,addToRenderList:I,dispose:V}}function FF(J,Z){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Q=N(null),W=Q,H=!1;function Y(T,j,y,x,h){let o=!1,f=E(T,x,y,j);if(W!==f)W=f,U(W.object);if(o=F(T,x,y,h),o)R(T,x,y,h);if(h!==null)Z.update(h,J.ELEMENT_ARRAY_BUFFER);if(o||H){if(H=!1,V(T,j,y,x),h!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(h).buffer)}}function X(){return J.createVertexArray()}function U(T){return J.bindVertexArray(T)}function G(T){return J.deleteVertexArray(T)}function E(T,j,y,x){let h=x.wireframe===!0,o=K[j.id];if(o===void 0)o={},K[j.id]=o;let f=T.isInstancedMesh===!0?T.id:0,l=o[f];if(l===void 0)l={},o[f]=l;let u=l[y.id];if(u===void 0)u={},l[y.id]=u;let i=u[h];if(i===void 0)i=N(X()),u[h]=i;return i}function N(T){let j=[],y=[],x=[];for(let h=0;h<$;h++)j[h]=0,y[h]=0,x[h]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:y,attributeDivisors:x,object:T,attributes:{},index:null}}function F(T,j,y,x){let h=W.attributes,o=j.attributes,f=0,l=y.getAttributes();for(let u in l)if(l[u].location>=0){let e=h[u],G1=o[u];if(G1===void 0){if(u==="instanceMatrix"&&T.instanceMatrix)G1=T.instanceMatrix;if(u==="instanceColor"&&T.instanceColor)G1=T.instanceColor}if(e===void 0)return!0;if(e.attribute!==G1)return!0;if(G1&&e.data!==G1.data)return!0;f++}if(W.attributesNum!==f)return!0;if(W.index!==x)return!0;return!1}function R(T,j,y,x){let h={},o=j.attributes,f=0,l=y.getAttributes();for(let u in l)if(l[u].location>=0){let e=o[u];if(e===void 0){if(u==="instanceMatrix"&&T.instanceMatrix)e=T.instanceMatrix;if(u==="instanceColor"&&T.instanceColor)e=T.instanceColor}let G1={};if(G1.attribute=e,e&&e.data)G1.data=e.data;h[u]=G1,f++}W.attributes=h,W.attributesNum=f,W.index=x}function M(){let T=W.newAttributes;for(let j=0,y=T.length;j<y;j++)T[j]=0}function O(T){D(T,0)}function D(T,j){let{newAttributes:y,enabledAttributes:x,attributeDivisors:h}=W;if(y[T]=1,x[T]===0)J.enableVertexAttribArray(T),x[T]=1;if(h[T]!==j)J.vertexAttribDivisor(T,j),h[T]=j}function I(){let{newAttributes:T,enabledAttributes:j}=W;for(let y=0,x=j.length;y<x;y++)if(j[y]!==T[y])J.disableVertexAttribArray(y),j[y]=0}function B(T,j,y,x,h,o,f){if(f===!0)J.vertexAttribIPointer(T,j,y,h,o);else J.vertexAttribPointer(T,j,y,x,h,o)}function V(T,j,y,x){M();let h=x.attributes,o=y.getAttributes(),f=j.defaultAttributeValues;for(let l in o){let u=o[l];if(u.location>=0){let i=h[l];if(i===void 0){if(l==="instanceMatrix"&&T.instanceMatrix)i=T.instanceMatrix;if(l==="instanceColor"&&T.instanceColor)i=T.instanceColor}if(i!==void 0){let{normalized:e,itemSize:G1}=i,r=Z.get(i);if(r===void 0)continue;let{buffer:Y1,type:T1,bytesPerElement:C1}=r,y1=T1===J.INT||T1===J.UNSIGNED_INT||i.gpuType===D$;if(i.isInterleavedBufferAttribute){let L1=i.data,J0=L1.isInterleavedBuffer===!0?L1.stride:L1.itemSize,i1=i.offset;if(L1.isInstancedInterleavedBuffer||L1.isInstancedBufferAttribute){for(let p1=0;p1<u.locationSize;p1++)D(u.location+p1,L1.meshPerAttribute);if(T.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=L1.meshPerAttribute*L1.count}else for(let p1=0;p1<u.locationSize;p1++)O(u.location+p1);J.bindBuffer(J.ARRAY_BUFFER,Y1);for(let p1=0;p1<u.locationSize;p1++)B(u.location+p1,G1/u.locationSize,T1,e,J0*C1,(i1+G1/u.locationSize*p1)*C1,y1)}else{if(i.isInstancedBufferAttribute){for(let L1=0;L1<u.locationSize;L1++)D(u.location+L1,i.meshPerAttribute);if(T.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=i.meshPerAttribute*i.count}else for(let L1=0;L1<u.locationSize;L1++)O(u.location+L1);J.bindBuffer(J.ARRAY_BUFFER,Y1);for(let L1=0;L1<u.locationSize;L1++)B(u.location+L1,G1/u.locationSize,T1,e,G1*C1,G1/u.locationSize*L1*C1,y1)}}else if(f!==void 0){let e=f[l];if(e!==void 0)switch(e.length){case 2:J.vertexAttrib2fv(u.location,e);break;case 3:J.vertexAttrib3fv(u.location,e);break;case 4:J.vertexAttrib4fv(u.location,e);break;default:J.vertexAttrib1fv(u.location,e)}}}}I()}function k(){A();for(let T in K){let j=K[T];for(let y in j){let x=j[y];for(let h in x){let o=x[h];for(let f in o)G(o[f].object),delete o[f];delete x[h]}}delete K[T]}}function z(T){if(K[T.id]===void 0)return;let j=K[T.id];for(let y in j){let x=j[y];for(let h in x){let o=x[h];for(let f in o)G(o[f].object),delete o[f];delete x[h]}}delete K[T.id]}function q(T){for(let j in K){let y=K[j];for(let x in y){let h=y[x];if(h[T.id]===void 0)continue;let o=h[T.id];for(let f in o)G(o[f].object),delete o[f];delete h[T.id]}}}function L(T){for(let j in K){let y=K[j],x=T.isInstancedMesh===!0?T.id:0,h=y[x];if(h===void 0)continue;for(let o in h){let f=h[o];for(let l in f)G(f[l].object),delete f[l];delete h[o]}if(delete y[x],Object.keys(y).length===0)delete K[j]}}function A(){if(w(),H=!0,W===Q)return;W=Q,U(W.object)}function w(){Q.geometry=null,Q.program=null,Q.wireframe=!1}return{setup:Y,reset:A,resetDefaultState:w,dispose:k,releaseStatesOfGeometry:z,releaseStatesOfObject:L,releaseStatesOfProgram:q,initAttributes:M,enableAttribute:O,disableUnusedAttributes:I}}function DF(J,Z,$){let K;function Q(X){K=X}function W(X,U){J.drawArrays(K,X,U),$.update(U,K,1)}function H(X,U,G){if(G===0)return;J.drawArraysInstanced(K,X,U,G),$.update(U,K,G)}function Y(X,U,G){if(G===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,U,0,G);let N=0;for(let F=0;F<G;F++)N+=U[F];$.update(N,K,1)}this.setMode=Q,this.render=W,this.renderInstances=H,this.renderMultiDraw=Y}function OF(J,Z,$,K){let Q;function W(){if(Q!==void 0)return Q;if(Z.has("EXT_texture_filter_anisotropic")===!0){let q=Z.get("EXT_texture_filter_anisotropic");Q=J.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Q=0;return Q}function H(q){if(q!==y8&&K.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(q){let L=q===M8&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(q!==H8&&q!==n6&&!L&&K.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(q){if(q==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";q="mediump"}if(q==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)e1("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=$.reversedDepthBuffer===!0&&Z.has("EXT_clip_control"),N=$.logarithmicDepthBuffer===!0&&E===!1;if($.reversedDepthBuffer===!0&&E===!1)e1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&E===!0)e1("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=J.getParameter(J.MAX_SAMPLES),z=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:N,reversedDepthBuffer:E,maxTextures:F,maxVertexTextures:R,maxTextureSize:M,maxCubemapSize:O,maxAttributes:D,maxVertexUniforms:I,maxVaryings:B,maxFragmentUniforms:V,maxSamples:k,samples:z}}function RF(J){let Z=this,$=null,K=0,Q=!1,W=!1,H=new S6,Y=new Q0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,N){let F=E.length!==0||N||K!==0||Q;return Q=N,K=E.length,F},this.beginShadows=function(){W=!0,G(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(E,N){$=G(E,N,0)},this.setState=function(E,N,F){let{clippingPlanes:R,clipIntersection:M,clipShadows:O}=E,D=J.get(E);if(!Q||R===null||R.length===0||W&&!O)if(W)G(null);else U();else{let I=W?0:K,B=I*4,V=D.clippingState||null;X.value=V,V=G(R,N,B,F);for(let k=0;k!==B;++k)V[k]=$[k];D.clippingState=V,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=I}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Z.numPlanes=K,Z.numIntersection=0}function G(E,N,F,R){let M=E!==null?E.length:0,O=null;if(M!==0){if(O=X.value,R!==!0||O===null){let D=F+M*4,I=N.matrixWorldInverse;if(Y.getNormalMatrix(I),O===null||O.length<D)O=new Float32Array(D);for(let B=0,V=F;B!==M;++B,V+=4)H.copy(E[B]).applyMatrix4(I,Y),H.normal.toArray(O,V),O[V+3]=H.constant}X.value=O,X.needsUpdate=!0}return Z.numPlanes=M,Z.numIntersection=0,O}}var rH=256,qF=3,MF=20,MY=256,LY=16,LF=3,VF=new g,IF=new U0;class v9{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xK(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Z=0,$=0.1,K=100,Q={}){let{size:W=256,position:H=VF}=Q,Y=this._renderer;this._setSize(W);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Z>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:E,autoClearDepth:N,autoClearStencil:F}=Y,R=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,R===null)J.background=Y.getClearColor(IF);let M=new C5($,K,U);if(M.position.copy(H),M.update(Y,J),Y.autoClear=G,Y.autoClearColor=E,Y.autoClearDepth=N,Y.autoClearStencil=F,J.background=R,Z>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Z);return this._applyPMREM(X),X}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Z){return Z>0?1-Math.sqrt(1-J/Z):0}_setSize(J){this._cubeSize=Math.max(rH,M5(J))}_fromTexture(J,Z){if(J.mapping===S7||J.mapping===Y7)this._setSize(J.image.length===0?rH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Z||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Z=QZ(J,!1,!1),$=Math.log2(J)-qF;for(let K=0;K<=$;K++)Z.texture.mipmaps.push({width:J>>K,height:J>>K});return Z.texture.name="PMREM",Z.texture.isPMREMTexture=!0,Z}_getSourceTarget(J=!1){let Z=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Z||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=QZ(Z,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=BF(),this._integrationMaterial=zF();let Z=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Q=this._integrationMaterial.uniforms;Q.envMap.value=this._sourceTarget.texture,Q.sourceLod.value=Math.log2(Z/LY);for(let W=0;W<=$;W++){let H=v9.lodToRoughness(W,$);if(W>$-LF)Q.roughness.value=H,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let Y=H>0?Math.log2(Z)+0.5*Math.log2(6/(MY*Math.pow(H,4)))+0.5:0;K.roughness.value=H,K.lodBias.value=Y,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Z){if(this._blurMaterial===null)this._blurMaterial=kF();let $=this._blurMaterial,K=$.uniforms,Q=this._sourceTarget;K.sigma.value=Math.min(Z,Math.PI)/Math.SQRT2,K.envMap.value=Q.texture,this._cubeMapGenerator.render(J,0,$),K.envMap.value=J.texture,this._cubeMapGenerator.render(Q,0,$)}}function BF(){return y9("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${MY}u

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
	`)}function zF(){return y9("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:LY}},`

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
	`)}function kF(){return y9("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MF}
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
	`)}function CF(J){let Z=new WeakMap,$=new WeakMap,K=null;function Q(N,F=!1){if(N===null||N===void 0)return null;if(F)return H(N);return W(N)}function W(N){if(N&&N.isTexture){let F=N.mapping;if(F===O5||F===R5)if(Z.has(N)){let R=Z.get(N).texture;return Y(R,N.mapping)}else{let R=N.image;if(R&&R.height>0){let M=new WZ(R.height);return M.fromEquirectangularTexture(J,N),Z.set(N,M),N.addEventListener("dispose",U),Y(M.texture,N.mapping)}else return null}}return N}function H(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let F=N.mapping,R=F===O5||F===R5,M=F===S7||F===Y7;if(R||M){let O=$.get(N),D=O!==void 0?O.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==D){if(K===null)K=new v9(J);return O=R?K.fromEquirectangular(N,O):K.fromCubemap(N,O),O.texture.pmremVersion=N.pmremVersion,$.set(N,O),O.texture}else if(O!==void 0)return O.texture;else{let I=N.image;if(R&&I&&I.height>0||M&&I&&X(I)){if(K===null)K=new v9(J);return O=R?K.fromEquirectangular(N):K.fromCubemap(N),O.texture.pmremVersion=N.pmremVersion,$.set(N,O),N.addEventListener("dispose",G),O.texture}else return null}}}return N}function Y(N,F){if(F===O5)N.mapping=S7;else if(F===R5)N.mapping=Y7;return N}function X(N){let F=0,R=6;for(let M=0;M<R;M++)if(N[M]!==void 0)F++;return F===R}function U(N){let F=N.target;F.removeEventListener("dispose",U);let R=Z.get(F);if(R!==void 0)Z.delete(F),R.dispose()}function G(N){let F=N.target;F.removeEventListener("dispose",G);let R=$.get(F);if(R!==void 0)$.delete(F),R.dispose()}function E(){if(Z=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Q,dispose:E}}function _F(J){let Z={};function $(K){if(Z[K]!==void 0)return Z[K];let Q=J.getExtension(K);return Z[K]=Q,Q}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Q=$(K);if(Q===null)l6("WebGLRenderer: "+K+" extension not supported.");return Q}}}function PF(J,Z,$,K){let Q={},W=new WeakMap,H=new FinalizationRegistry((R)=>delete Q[R]);function Y(R){X(R.target)}function X(R){if(R.index!==null)Z.remove(R.index);for(let O in R.attributes)Z.remove(R.attributes[O]);R.removeEventListener("dispose",Y),delete Q[R.id],H.unregister(R);let M=W.get(R);if(M)Z.remove(M),W.delete(R);if(K.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0)delete R._maxInstanceCount;$.memory.geometries--}function U(R,M){if(Q[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Q[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function G(R){let M=R.attributes;for(let O in M)Z.update(M[O],J.ARRAY_BUFFER)}function E(R){let M=R.index,O=R.attributes.position,D=0;if(O===void 0)return;let I=M!==null?M.count:O.count-1,V=new(O.count>=65535?j9:S9)(Math.ceil(I/3)*6,1),k=V.array;if(M!==null){let q=M.array;D=M.version;for(let L=0,A=0;L<I;L+=3){let w=q[L+0],T=q[L+1],j=q[L+2];k[A++]=w,k[A++]=T,k[A++]=T,k[A++]=j,k[A++]=j,k[A++]=w}}else{D=O.version;for(let q=0,L=0;q<I;q+=3){let A=q+0,w=q+1,T=q+2;k[L++]=A,k[L++]=w,k[L++]=w,k[L++]=T,k[L++]=T,k[L++]=A}}V.version=D;let z=W.get(R);if(z)Z.remove(z);W.set(R,V)}function N(R){let M=W.get(R);if(M){let O=R.index;if(O!==null){if(M.version<O.version)E(R)}}else E(R);return W.get(R)}function F(){for(let R in Q){let M=Q[R].deref();if(M!==void 0)X(M)}}return{get:U,update:G,getWireframeAttribute:N,dispose:F}}function AF(J,Z,$){let K;function Q(E){K=E}let W,H;function Y(E){W=E.type,H=E.bytesPerElement}function X(E,N){J.drawElements(K,N,W,E*H),$.update(N,K,1)}function U(E,N,F){if(F===0)return;J.drawElementsInstanced(K,N,W,E*H,F),$.update(N,K,F)}function G(E,N,F){if(F===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,N,0,W,E,0,F);let M=0;for(let O=0;O<F;O++)M+=N[O];$.update(M,K,1)}this.setMode=Q,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function TF(J){let Z={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(W,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(W/3);break;case J.LINES:$.lines+=Y*(W/2);break;case J.LINE_STRIP:$.lines+=Y*(W-1);break;case J.LINE_LOOP:$.lines+=Y*W;break;case J.POINTS:$.points+=Y*W;break;default:t1("WebGLInfo: Unknown draw mode:",H);break}}function Q(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Z,render:$,programs:null,autoReset:!0,reset:Q,update:K}}function wF(J,Z,$){let K=new WeakMap,Q=new f0;function W(H,Y,X){let U=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,E=G!==void 0?G.length:0,N=K.get(Y);if(N===void 0||N.count!==E){let A=function(){q.dispose(),K.delete(Y),Y.removeEventListener("dispose",A)};if(N!==void 0)N.texture.dispose();let F=Y.morphAttributes.position!==void 0,R=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,O=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],I=Y.morphAttributes.color||[],B=0;if(F===!0)B=1;if(R===!0)B=2;if(M===!0)B=3;let V=Y.attributes.position.count*B,k=1;if(V>Z.maxTextureSize)k=Math.ceil(V/Z.maxTextureSize),V=Z.maxTextureSize;let z=new Float32Array(V*k*4*E),q=new vJ(z,V,k,E);q.type=n6,q.needsUpdate=!0;let L=B*4;for(let w=0;w<E;w++){let T=O[w],j=D[w],y=I[w],x=V*k*4*w;for(let h=0;h<T.count;h++){let o=h*L;if(F===!0)Q.fromBufferAttribute(T,h),z[x+o+0]=Q.x,z[x+o+1]=Q.y,z[x+o+2]=Q.z,z[x+o+3]=0;if(R===!0)Q.fromBufferAttribute(j,h),z[x+o+4]=Q.x,z[x+o+5]=Q.y,z[x+o+6]=Q.z,z[x+o+7]=0;if(M===!0)Q.fromBufferAttribute(y,h),z[x+o+8]=Q.x,z[x+o+9]=Q.y,z[x+o+10]=Q.z,z[x+o+11]=y.itemSize===4?Q.w:1}}N={count:E,texture:q,size:new U1(V,k)},K.set(Y,N),Y.addEventListener("dispose",A)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let F=0;for(let M=0;M<U.length;M++)F+=U[M];let R=Y.morphTargetsRelative?1:1-F;X.getUniforms().setValue(J,"morphTargetBaseInfluence",R),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:W}}function SF(J,Z,$,K,Q){let W=new WeakMap;function H(U){let G=Q.render.frame,E=U.geometry,N=Z.get(U,E);if(W.get(N)!==G)Z.update(N),W.set(N,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(W.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);W.set(U,G)}}if(U.isSkinnedMesh){let F=U.skeleton;if(W.get(F)!==G)F.update(),W.set(F,G)}return N}function Y(){W=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),K.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:Y}}var jF={[Y$]:"LINEAR_TONE_MAPPING",[X$]:"REINHARD_TONE_MAPPING",[U$]:"CINEON_TONE_MAPPING",[G$]:"ACES_FILMIC_TONE_MAPPING",[N$]:"AGX_TONE_MAPPING",[D5]:"NEUTRAL_TONE_MAPPING",[E$]:"CUSTOM_TONE_MAPPING"};function fF(J,Z,$,K,Q,W){let H=new s6(Z,$,{type:J,depthBuffer:Q,stencilBuffer:W,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new U6;G.setAttribute("position",new L0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new L0([0,2,0,0,2,0],2));let E=new RK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new c0(G,E),F=new eJ(-1,1,1,-1,0,1),R=null,M=null,O=!1,D,I=null,B=[],V=!1,k=performance.now();this.setSize=function(z,q){if(H.setSize(z,q),Y!==null)Y.setSize(z,q);if(X!==null)X.setSize(z,q);for(let L=0;L<B.length;L++){let A=B[L];if(A.setSize)A.setSize(z,q)}},this.setEffects=function(z){B=z,V=B.length>0&&B[0].isRenderPass===!0;let{width:q,height:L}=H;if(B.length>0&&Y===null)Y=new s6(q,L,{type:M8,depthBuffer:!1,stencilBuffer:!1}),X=new s6(q,L,{type:M8,depthBuffer:!1,stencilBuffer:!1});let A=Q===!0&&B.some((w)=>w.needsDepthTexture===!0);if(A!==(H.depthTexture!==null)){if(A===!0&&U===null){if(U=new G7(q,L),W===!0)U.format=x8,U.type=j7}H.dispose(),H.depthTexture=A?U:null,H.resolveDepthBuffer=A,H.storeMultisampledDepthBuffer=A}for(let w=0;w<B.length;w++){let T=B[w];if(T.setSize)T.setSize(q,L);if(A&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(U)}},this.begin=function(z,q){if(O)return!1;if(z.toneMapping===q8&&B.length===0)return!1;if(I=q,q!==null){let{width:L,height:A}=q;if(H.width!==L||H.height!==A)this.setSize(L,A)}if(V===!1)z.setRenderTarget(H);return D=z.toneMapping,z.toneMapping=q8,!0},this.hasRenderPass=function(){return V},this.end=function(z){z.toneMapping=D,O=!0;let q=performance.now(),L=(q-k)/1000;k=q;let A=H,w=Y;for(let T=0;T<B.length;T++){let j=B[T];if(j.enabled===!1)continue;if(j.render(z,w,A,L),j.needsSwap!==!1)A=w,w=w===Y?X:Y}if(R!==z.outputColorSpace||M!==z.toneMapping){if(R=z.outputColorSpace,M=z.toneMapping,E.defines={},M0.getTransfer(R)===S0)E.defines.SRGB_TRANSFER="";let T=jF[M];if(T)E.defines[T]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=A.texture,z.setRenderTarget(I),z.render(N,F),I=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();if(U!==null)U.dispose();G.dispose(),E.dispose()}}var VY=new E6,IY=new G7(1,1),BY=new mJ(1),zY=new vJ,kY=new UK,CY=new gJ,tH=[],eH=[],JY=new Float32Array(16),ZY=new Float32Array(9),$Y=new Float32Array(4);function x9(J,Z,$){let K=J[0];if(K<=0||K>0)return J;let Q=Z*$,W=tH[Q];if(W===void 0)W=new Float32Array(Q),tH[Q]=W;if(Z!==0){K.toArray(W,0);for(let H=1,Y=0;H!==Z;++H)Y+=$,J[H].toArray(W,Y)}return W}function K6(J,Z){if(J.length!==Z.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Z[$])return!1;return!0}function Q6(J,Z){for(let $=0,K=Z.length;$<K;$++)J[$]=Z[$]}function HZ(J,Z){let $=eH[Z];if($===void 0)$=new Int32Array(Z),eH[Z]=$;for(let K=0;K!==Z;++K)$[K]=J.allocateTextureUnit();return $}function vF(J,Z){let $=this.cache;if($[0]===Z)return;J.uniform1f(this.addr,Z),$[0]=Z}function yF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),$[0]=Z.x,$[1]=Z.y}else{if(K6($,Z))return;J.uniform2fv(this.addr,Z),Q6($,Z)}}function xF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z}else if(Z.r!==void 0){if($[0]!==Z.r||$[1]!==Z.g||$[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),$[0]=Z.r,$[1]=Z.g,$[2]=Z.b}else{if(K6($,Z))return;J.uniform3fv(this.addr,Z),Q6($,Z)}}function bF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z||$[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z,$[3]=Z.w}else{if(K6($,Z))return;J.uniform4fv(this.addr,Z),Q6($,Z)}}function hF(J,Z){let $=this.cache,K=Z.elements;if(K===void 0){if(K6($,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),Q6($,Z)}else{if(K6($,K))return;$Y.set(K),J.uniformMatrix2fv(this.addr,!1,$Y),Q6($,K)}}function gF(J,Z){let $=this.cache,K=Z.elements;if(K===void 0){if(K6($,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),Q6($,Z)}else{if(K6($,K))return;ZY.set(K),J.uniformMatrix3fv(this.addr,!1,ZY),Q6($,K)}}function pF(J,Z){let $=this.cache,K=Z.elements;if(K===void 0){if(K6($,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),Q6($,Z)}else{if(K6($,K))return;JY.set(K),J.uniformMatrix4fv(this.addr,!1,JY),Q6($,K)}}function mF(J,Z){let $=this.cache;if(Z=Number(Z),$[0]===Z)return;J.uniform1i(this.addr,Z),$[0]=Z}function uF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),$[0]=Z.x,$[1]=Z.y}else{if(K6($,Z))return;J.uniform2iv(this.addr,Z),Q6($,Z)}}function lF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z}else{if(K6($,Z))return;J.uniform3iv(this.addr,Z),Q6($,Z)}}function dF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z||$[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z,$[3]=Z.w}else{if(K6($,Z))return;J.uniform4iv(this.addr,Z),Q6($,Z)}}function cF(J,Z){let $=this.cache;if($[0]===Z)return;J.uniform1ui(this.addr,Z),$[0]=Z}function nF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),$[0]=Z.x,$[1]=Z.y}else{if(K6($,Z))return;J.uniform2uiv(this.addr,Z),Q6($,Z)}}function sF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z}else{if(K6($,Z))return;J.uniform3uiv(this.addr,Z),Q6($,Z)}}function iF(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z||$[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z,$[3]=Z.w}else{if(K6($,Z))return;J.uniform4uiv(this.addr,Z),Q6($,Z)}}function YZ(J){if(J.version===0)J.compareFunction=ZK,J.needsUpdate=!0;return J}function oF(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=YZ(IY);else W=VY;$.setTexture2D(Z||W,Q)}function aF(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;$.setTexture3D(Z||kY,Q)}function rF(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=YZ(BY);else W=CY;$.setTextureCube(Z||W,Q)}function tF(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;$.setTexture2DArray(Z||zY,Q)}function eF(J){switch(J){case 5126:return vF;case 35664:return yF;case 35665:return xF;case 35666:return bF;case 35674:return hF;case 35675:return gF;case 35676:return pF;case 5124:case 35670:return mF;case 35667:case 35671:return uF;case 35668:case 35672:return lF;case 35669:case 35673:return dF;case 5125:return cF;case 36294:return nF;case 36295:return sF;case 36296:return iF;case 35678:case 36198:case 36298:case 36306:case 35682:return oF;case 35679:case 36299:case 36307:return aF;case 35680:case 36300:case 36308:case 36293:return rF;case 36289:case 36303:case 36311:case 36292:return tF}}function JD(J,Z){J.uniform1fv(this.addr,Z)}function ZD(J,Z){let $=x9(Z,this.size,2);J.uniform2fv(this.addr,$)}function $D(J,Z){let $=x9(Z,this.size,3);J.uniform3fv(this.addr,$)}function KD(J,Z){let $=x9(Z,this.size,4);J.uniform4fv(this.addr,$)}function QD(J,Z){let $=x9(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function WD(J,Z){let $=x9(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function HD(J,Z){let $=x9(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function YD(J,Z){J.uniform1iv(this.addr,Z)}function XD(J,Z){J.uniform2iv(this.addr,Z)}function UD(J,Z){J.uniform3iv(this.addr,Z)}function GD(J,Z){J.uniform4iv(this.addr,Z)}function ED(J,Z){J.uniform1uiv(this.addr,Z)}function ND(J,Z){J.uniform2uiv(this.addr,Z)}function FD(J,Z){J.uniform3uiv(this.addr,Z)}function DD(J,Z){J.uniform4uiv(this.addr,Z)}function OD(J,Z,$){let K=this.cache,Q=Z.length,W=HZ($,Q);if(!K6(K,W))J.uniform1iv(this.addr,W),Q6(K,W);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=YZ(IY);else H=VY;for(let Y=0;Y!==Q;++Y)$.setTexture2D(Z[Y]||H,W[Y])}function RD(J,Z,$){let K=this.cache,Q=Z.length,W=HZ($,Q);if(!K6(K,W))J.uniform1iv(this.addr,W),Q6(K,W);for(let H=0;H!==Q;++H)$.setTexture3D(Z[H]||kY,W[H])}function qD(J,Z,$){let K=this.cache,Q=Z.length,W=HZ($,Q);if(!K6(K,W))J.uniform1iv(this.addr,W),Q6(K,W);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=YZ(BY);else H=CY;for(let Y=0;Y!==Q;++Y)$.setTextureCube(Z[Y]||H,W[Y])}function MD(J,Z,$){let K=this.cache,Q=Z.length,W=HZ($,Q);if(!K6(K,W))J.uniform1iv(this.addr,W),Q6(K,W);for(let H=0;H!==Q;++H)$.setTexture2DArray(Z[H]||zY,W[H])}function LD(J){switch(J){case 5126:return JD;case 35664:return ZD;case 35665:return $D;case 35666:return KD;case 35674:return QD;case 35675:return WD;case 35676:return HD;case 5124:case 35670:return YD;case 35667:case 35671:return XD;case 35668:case 35672:return UD;case 35669:case 35673:return GD;case 5125:return ED;case 36294:return ND;case 36295:return FD;case 36296:return DD;case 35678:case 36198:case 36298:case 36306:case 35682:return OD;case 35679:case 36299:case 36307:return RD;case 35680:case 36300:case 36308:case 36293:return qD;case 36289:case 36303:case 36311:case 36292:return MD}}class _Y{constructor(J,Z,$){this.id=J,this.addr=$,this.cache=[],this.type=Z.type,this.setValue=eF(Z.type)}}class PY{constructor(J,Z,$){this.id=J,this.addr=$,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=LD(Z.type)}}class AY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,$){let K=this.seq;for(let Q=0,W=K.length;Q!==W;++Q){let H=K[Q];H.setValue(J,Z[H.id],$)}}}var fK=/(\w+)(\])?(\[|\.)?/g;function KY(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function VD(J,Z,$){let K=J.name,Q=K.length;fK.lastIndex=0;while(!0){let W=fK.exec(K),H=fK.lastIndex,Y=W[1],X=W[2]==="]",U=W[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Q){KY($,U===void 0?new _Y(Y,J,Z):new PY(Y,J,Z));break}else{let E=$.map[Y];if(E===void 0)E=new AY(Y),KY($,E);$=E}}}class A5{constructor(J,Z){this.seq=[],this.map={};let $=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let H=J.getActiveUniform(Z,W),Y=J.getUniformLocation(Z,H.name);VD(H,Y,this)}let K=[],Q=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(W);else Q.push(W);if(K.length>0)this.seq=K.concat(Q)}setValue(J,Z,$,K){let Q=this.map[Z];if(Q!==void 0)Q.setValue(J,$,K)}setOptional(J,Z,$){let K=Z[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Z,$,K){for(let Q=0,W=Z.length;Q!==W;++Q){let H=Z[Q],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,K)}}static seqWithValue(J,Z){let $=[];for(let K=0,Q=J.length;K!==Q;++K){let W=J[K];if(W.id in Z)$.push(W)}return $}}function QY(J,Z,$){let K=J.createShader(Z);return J.shaderSource(K,$),J.compileShader(K),K}var ID=37297,BD=0;function zD(J,Z){let $=J.split(`
`),K=[],Q=Math.max(Z-6,0),W=Math.min(Z+6,$.length);for(let H=Q;H<W;H++){let Y=H+1;K.push(`${Y===Z?">":" "} ${Y}: ${$[H]}`)}return K.join(`
`)}var WY=new Q0;function kD(J){M0._getMatrix(WY,M0.workingColorSpace,J);let Z=`mat3( ${WY.elements.map(($)=>$.toFixed(4))} )`;switch(M0.getTransfer(J)){case t$:return[Z,"LinearTransferOETF"];case S0:return[Z,"sRGBTransferOETF"];default:return e1("WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function HY(J,Z,$){let K=J.getShaderParameter(Z,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Z)||"").trim();if(K&&W==="")return"";let H=/ERROR: 0:(\d+)/.exec(W);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+W+`

`+zD(J.getShaderSource(Z),Y)}else return W}function CD(J,Z){let $=kD(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _D={[Y$]:"Linear",[X$]:"Reinhard",[U$]:"Cineon",[G$]:"ACESFilmic",[N$]:"AgX",[D5]:"Neutral",[E$]:"Custom"};function PD(J,Z){let $=_D[Z];if($===void 0)return e1("WebGLProgram: Unsupported toneMapping:",Z),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var KZ=new g;function AD(){M0.getLuminanceCoefficients(KZ);let J=KZ.x.toFixed(4),Z=KZ.y.toFixed(4),$=KZ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function TD(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(P5).join(`
`)}function wD(J){let Z=[];for(let $ in J){let K=J[$];if(K===!1)continue;Z.push("#define "+$+" "+K)}return Z.join(`
`)}function SD(J,Z){let $={},K=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let Q=0;Q<K;Q++){let W=J.getActiveAttrib(Z,Q),H=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;$[H]={type:W.type,location:J.getAttribLocation(Z,H),locationSize:Y}}return $}function P5(J){return J!==""}function YY(J,Z){let $=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Z.numSunLights).replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Z.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Z.numLightProbeGrids)}function XY(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var jD=/^[ \t]*#include +<([\w\d./]+)>/gm;function yK(J){return J.replace(jD,fD)}function fD(J,Z){let $=D0[Z];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Z+">");return yK($)}var vD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function UY(J){return J.replace(vD,yD)}function yD(J,Z,$,K){let Q="";for(let W=parseInt(Z);W<parseInt($);W++)Q+=K.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return Q}function GY(J){let Z=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Z+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Z+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Z+=`
#define LOW_PRECISION`;return Z}var xD={[T7]:"SHADOWMAP_TYPE_PCF",[_9]:"SHADOWMAP_TYPE_VSM"};function bD(J){return xD[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hD={[Y7]:"ENVMAP_MODE_REFRACTION"};function gD(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return hD[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pD={[EH]:"ENVMAP_BLENDING_MULTIPLY",[NH]:"ENVMAP_BLENDING_MIX",[FH]:"ENVMAP_BLENDING_ADD"};function mD(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return pD[J.combine]||"ENVMAP_BLENDING_NONE"}function uD(J,Z,$,K){let Q=J.getContext(),W=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=bD($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=gD($),E=mD($),N=TD($),F=wD(W),R=Q.createProgram(),M,O,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(P5).join(`
`),M.length>0)M+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(P5).join(`
`),O.length>0)O+=`
`}else M=[GY($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(P5).join(`
`),O=[GY($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==q8?"#define TONE_MAPPING":"",$.toneMapping!==q8?D0.tonemapping_pars_fragment:"",$.toneMapping!==q8?PD("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",D0.colorspace_pars_fragment,CD("linearToOutputTexel",$.outputColorSpace),AD(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(P5).join(`
`);if(H=yK(H),H=YY(H,$),H=XY(H,$),Y=yK(Y),Y=YY(Y,$),Y=XY(Y,$),H=UY(H),Y=UY(Y),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,M=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,O=["#define varying in",$.glslVersion===$K?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===$K?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let I=D+M+H,B=D+O+Y,V=QY(Q,Q.VERTEX_SHADER,I),k=QY(Q,Q.FRAGMENT_SHADER,B);if(Q.attachShader(R,V),Q.attachShader(R,k),$.index0AttributeName!==void 0)Q.bindAttribLocation(R,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Q.bindAttribLocation(R,0,"position");Q.linkProgram(R);function z(w){if(J.debug.checkShaderErrors){let T=Q.getProgramInfoLog(R)||"",j=Q.getShaderInfoLog(V)||"",y=Q.getShaderInfoLog(k)||"",x=T.trim(),h=j.trim(),o=y.trim(),f=!0,l=!0;if(Q.getProgramParameter(R,Q.LINK_STATUS)===!1)if(f=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Q,R,V,k);else{let u=HY(Q,V,"vertex"),i=HY(Q,k,"fragment");t1("WebGLProgram: Shader Error "+Q.getError()+" - VALIDATE_STATUS "+Q.getProgramParameter(R,Q.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+x+`
`+u+`
`+i)}else if(x!=="")e1("WebGLProgram: Program Info Log:",x);else if(h===""||o==="")l=!1;if(l)w.diagnostics={runnable:f,programLog:x,vertexShader:{log:h,prefix:M},fragmentShader:{log:o,prefix:O}}}Q.deleteShader(V),Q.deleteShader(k),q=new A5(Q,R),L=SD(Q,R)}let q;this.getUniforms=function(){if(q===void 0)z(this);return q};let L;this.getAttributes=function(){if(L===void 0)z(this);return L};let A=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=Q.getProgramParameter(R,ID);return A},this.destroy=function(){K.releaseStatesOfProgram(this),Q.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=BD++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=V,this.fragmentShader=k,this}var lD=0;class TY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Z,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let $ of Z)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,$=Z.get(J);if($===void 0)$=new Set,Z.set(J,$);return $}_getShaderStage(J){let Z=this.shaderCache,$=Z.get(J);if($===void 0)$=new wY(J),Z.set(J,$);return $}}class wY{constructor(J){this.id=lD++,this.code=J,this.usedTimes=0}}function dD(J){return J===v7||J===SJ||J===jJ}function cD(J,Z,$,K,Q,W){let H=new V5,Y=new TY,X=new Set,U=[],G=new Map,E=K.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(q){if(X.add(q),q===0)return"uv";return`uv${q}`}function R(q,L,A,w,T,j){let y=w.fog,x=T.geometry,h=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?w.environment:null,o=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,f=Z.get(q.envMap||h,o),l=N[q.type],u=K.precision;if(q.precision!==null){if(u=K.getMaxPrecision(q.precision),u!==q.precision)e1("WebGLProgram.getParameters:",q.precision,"not supported, using",u,"instead.")}let i=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,e=i!==void 0?i.length:0,G1=0;if(x.morphAttributes.position!==void 0)G1=1;if(x.morphAttributes.normal!==void 0)G1=2;if(x.morphAttributes.color!==void 0)G1=3;let r,Y1,T1,C1;if(l){let A1=V8[l];r=A1.vertexShader,Y1=A1.fragmentShader}else{r=q.vertexShader,Y1=q.fragmentShader;let A1=Y.getVertexShaderStage(q),H0=Y.getFragmentShaderStage(q);Y.update(q,A1,H0),T1=A1.id,C1=H0.id}let y1=J.getRenderTarget(),L1=J.state.buffers.depth.getReversed(),J0=T.isInstancedMesh===!0,i1=T.isBatchedMesh===!0,p1=!!q.map,O0=!!q.matcap,K1=!!f,D1=K1&&f.isPMREMTexture===!0,R1=!!q.aoMap,j1=!!q.lightMap,x1=!!q.bumpMap&&q.wireframe===!1,m1=!!q.normalMap,l1=!!q.displacementMap,Z0=!!q.emissiveMap,E0=!!q.metalnessMap,B0=!!q.roughnessMap,m=q.anisotropy>0,u0=q.clearcoat>0,W0=q.diffuseRoughness>0,b0=q.dispersion>0,z1=q.retroreflectivity>0,V0=q.iridescence>0,o1=q.sheen>0,s1=q.transmission>0,i0=m&&!!q.anisotropyMap,S=u0&&!!q.clearcoatMap,C=u0&&!!q.clearcoatNormalMap,d=u0&&!!q.clearcoatRoughnessMap,Q1=W0&&!!q.diffuseRoughnessMap,$1=V0&&!!q.iridescenceMap,O1=V0&&!!q.iridescenceThicknessMap,F1=o1&&!!q.sheenColorMap,t=o1&&!!q.sheenRoughnessMap,Z1=!!q.specularMap,M1=!!q.specularColorMap,c1=!!q.specularIntensityMap,b=s1&&!!q.transmissionMap,J1=s1&&!!q.thicknessMap,W1=!!q.gradientMap,N1=!!q.alphaMap,P1=q.alphaTest>0,_1=!!q.alphaHash,b1=!!q.extensions,V1=q8;if(q.toneMapped){if(y1===null||y1.isXRRenderTarget===!0)V1=J.toneMapping}let X0=D1?f.isCompressedCubeTexture?f.image[0].mipmaps:f.mipmaps:null,d1={shaderID:l,shaderType:q.type,shaderName:q.name,vertexShader:r,fragmentShader:Y1,defines:q.defines,customVertexShaderID:T1,customFragmentShaderID:C1,isRawShaderMaterial:q.isRawShaderMaterial===!0,glslVersion:q.glslVersion,precision:u,batching:i1,batchingColor:i1&&T._colorsTexture!==null,instancing:J0,instancingColor:J0&&T.instanceColor!==null,instancingMorph:J0&&T.morphTexture!==null,outputColorSpace:y1===null?J.outputColorSpace:y1.isXRRenderTarget===!0?y1.texture.colorSpace:M0.workingColorSpace,alphaToCoverage:!!q.alphaToCoverage,map:p1,matcap:O0,envMap:K1,envMapMode:K1&&f.mapping,envMapPMREM:D1,envMapMaxLod:D1?X0.length-1:null,envMapSize:D1?X0[0].width:null,aoMap:R1,lightMap:j1,bumpMap:x1,normalMap:m1,displacementMap:l1,emissiveMap:Z0,normalMapObjectSpace:m1&&q.normalMapType===zH,normalMapTangentSpace:m1&&q.normalMapType===a$,packedNormalMap:m1&&q.normalMapType===a$&&dD(q.normalMap.format),metalnessMap:E0,roughnessMap:B0,anisotropy:m,anisotropyMap:i0,clearcoat:u0,clearcoatMap:S,clearcoatNormalMap:C,clearcoatRoughnessMap:d,diffuseRoughness:W0,diffuseRoughnessMap:Q1,dispersion:b0,retroreflection:z1,iridescence:V0,iridescenceMap:$1,iridescenceThicknessMap:O1,sheen:o1,sheenColorMap:F1,sheenRoughnessMap:t,specularMap:Z1,specularColorMap:M1,specularIntensityMap:c1,transmission:s1,transmissionMap:b,thicknessMap:J1,gradientMap:W1,opaque:q.transparent===!1&&q.blending===F5&&q.alphaToCoverage===!1,alphaMap:N1,alphaTest:P1,alphaHash:_1,combine:q.combine,mapUv:p1&&F(q.map.channel),aoMapUv:R1&&F(q.aoMap.channel),lightMapUv:j1&&F(q.lightMap.channel),bumpMapUv:x1&&F(q.bumpMap.channel),normalMapUv:m1&&F(q.normalMap.channel),displacementMapUv:l1&&F(q.displacementMap.channel),emissiveMapUv:Z0&&F(q.emissiveMap.channel),metalnessMapUv:E0&&F(q.metalnessMap.channel),roughnessMapUv:B0&&F(q.roughnessMap.channel),anisotropyMapUv:i0&&F(q.anisotropyMap.channel),clearcoatMapUv:S&&F(q.clearcoatMap.channel),clearcoatNormalMapUv:C&&F(q.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:d&&F(q.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q1&&F(q.diffuseRoughnessMap.channel),iridescenceMapUv:$1&&F(q.iridescenceMap.channel),iridescenceThicknessMapUv:O1&&F(q.iridescenceThicknessMap.channel),sheenColorMapUv:F1&&F(q.sheenColorMap.channel),sheenRoughnessMapUv:t&&F(q.sheenRoughnessMap.channel),specularMapUv:Z1&&F(q.specularMap.channel),specularColorMapUv:M1&&F(q.specularColorMap.channel),specularIntensityMapUv:c1&&F(q.specularIntensityMap.channel),transmissionMapUv:b&&F(q.transmissionMap.channel),thicknessMapUv:J1&&F(q.thicknessMap.channel),alphaMapUv:N1&&F(q.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(m1||m),vertexNormals:!!x.attributes.normal,vertexColors:q.vertexColors,vertexAlphas:q.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!x.attributes.uv&&(p1||N1),fog:!!y,useFog:q.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:q.wireframe===!1&&(q.flatShading===!0||x.attributes.normal===void 0&&m1===!1&&(q.isMeshLambertMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isMeshPhysicalMaterial)),sizeAttenuation:q.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:L1,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:e,morphTextureStride:G1,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter((A1)=>A1.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:q.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:V1,decodeVideoTexture:p1&&q.map.isVideoTexture===!0&&M0.getTransfer(q.map.colorSpace)===S0,decodeVideoTextureEmissive:Z0&&q.emissiveMap.isVideoTexture===!0&&M0.getTransfer(q.emissiveMap.colorSpace)===S0,premultipliedAlpha:q.premultipliedAlpha,doubleSided:q.side===N6,flipSided:q.side===X6,useDepthPacking:q.depthPacking>=0,depthPacking:q.depthPacking||0,index0AttributeName:q.index0AttributeName,extensionClipCullDistance:b1&&q.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(b1&&q.extensions.multiDraw===!0||i1)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:q.customProgramCacheKey()};return d1.vertexUv1s=X.has(1),d1.vertexUv2s=X.has(2),d1.vertexUv3s=X.has(3),X.clear(),d1}function M(q){let L=[];if(q.shaderID)L.push(q.shaderID);else L.push(q.customVertexShaderID),L.push(q.customFragmentShaderID);if(q.defines!==void 0)for(let A in q.defines)L.push(A),L.push(q.defines[A]);if(q.isRawShaderMaterial===!1)O(L,q),D(L,q);return L.push(q.customProgramCacheKey),L.join()}function O(q,L){q.push(L.precision),q.push(L.outputColorSpace),q.push(L.envMapMode),q.push(L.envMapPMREM),q.push(L.envMapMaxLod),q.push(L.envMapSize),q.push(L.mapUv),q.push(L.alphaMapUv),q.push(L.lightMapUv),q.push(L.aoMapUv),q.push(L.bumpMapUv),q.push(L.normalMapUv),q.push(L.displacementMapUv),q.push(L.emissiveMapUv),q.push(L.metalnessMapUv),q.push(L.roughnessMapUv),q.push(L.anisotropyMapUv),q.push(L.clearcoatMapUv),q.push(L.clearcoatNormalMapUv),q.push(L.clearcoatRoughnessMapUv),q.push(L.diffuseRoughnessMapUv),q.push(L.iridescenceMapUv),q.push(L.iridescenceThicknessMapUv),q.push(L.sheenColorMapUv),q.push(L.sheenRoughnessMapUv),q.push(L.specularMapUv),q.push(L.specularColorMapUv),q.push(L.specularIntensityMapUv),q.push(L.transmissionMapUv),q.push(L.thicknessMapUv),q.push(L.combine),q.push(L.fogExp2),q.push(L.sizeAttenuation),q.push(L.morphTargetsCount),q.push(L.numSunLights),q.push(L.numDirLights),q.push(L.numPointLights),q.push(L.numSpotLights),q.push(L.numSpotLightMaps),q.push(L.numHemiLights),q.push(L.numRectAreaLights),q.push(L.numSunLightShadows),q.push(L.numDirLightShadows),q.push(L.numPointLightShadows),q.push(L.numSpotLightShadows),q.push(L.numSpotLightShadowsWithMaps),q.push(L.numLightProbeGrids),q.push(L.shadowMapType),q.push(L.toneMapping),q.push(L.numClippingPlanes),q.push(L.numClipIntersection),q.push(L.depthPacking)}function D(q,L){if(H.disableAll(),L.instancing)H.enable(0);if(L.instancingColor)H.enable(1);if(L.instancingMorph)H.enable(2);if(L.matcap)H.enable(3);if(L.envMap)H.enable(4);if(L.normalMapObjectSpace)H.enable(5);if(L.normalMapTangentSpace)H.enable(6);if(L.clearcoat)H.enable(7);if(L.iridescence)H.enable(8);if(L.alphaTest)H.enable(9);if(L.vertexColors)H.enable(10);if(L.vertexAlphas)H.enable(11);if(L.vertexUv1s)H.enable(12);if(L.vertexUv2s)H.enable(13);if(L.vertexUv3s)H.enable(14);if(L.vertexTangents)H.enable(15);if(L.anisotropy)H.enable(16);if(L.alphaHash)H.enable(17);if(L.batching)H.enable(18);if(L.dispersion)H.enable(19);if(L.retroreflection)H.enable(24);if(L.diffuseRoughness)H.enable(25);if(L.batchingColor)H.enable(20);if(L.gradientMap)H.enable(21);if(L.packedNormalMap)H.enable(22);if(L.vertexNormals)H.enable(23);if(q.push(H.mask),H.disableAll(),L.fog)H.enable(0);if(L.useFog)H.enable(1);if(L.flatShading)H.enable(2);if(L.logarithmicDepthBuffer)H.enable(3);if(L.reversedDepthBuffer)H.enable(4);if(L.skinning)H.enable(5);if(L.morphTargets)H.enable(6);if(L.morphNormals)H.enable(7);if(L.morphColors)H.enable(8);if(L.premultipliedAlpha)H.enable(9);if(L.shadowMapEnabled)H.enable(10);if(L.doubleSided)H.enable(11);if(L.flipSided)H.enable(12);if(L.useDepthPacking)H.enable(13);if(L.dithering)H.enable(14);if(L.transmission)H.enable(15);if(L.sheen)H.enable(16);if(L.opaque)H.enable(17);if(L.pointsUvs)H.enable(18);if(L.decodeVideoTexture)H.enable(19);if(L.decodeVideoTextureEmissive)H.enable(20);if(L.alphaToCoverage)H.enable(21);if(L.numLightProbeGrids>0)H.enable(22);if(L.hasPositionAttribute)H.enable(23);q.push(H.mask)}function I(q){let L=N[q.type],A;if(L){let w=V8[L];A=mH.clone(w.uniforms)}else A=q.uniforms;return A}function B(q,L){let A=G.get(L);if(A!==void 0)++A.usedTimes;else A=new uD(J,L,q,Q),U.push(A),G.set(L,A);return A}function V(q){if(--q.usedTimes===0){let L=U.indexOf(q);U[L]=U[U.length-1],U.pop(),G.delete(q.cacheKey),q.destroy()}}function k(q){Y.remove(q)}function z(){Y.dispose()}return{getParameters:R,getProgramCacheKey:M,getUniforms:I,acquireProgram:B,releaseProgram:V,releaseShaderCache:k,programs:U,dispose:z}}function nD(){let J=new WeakMap;function Z(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function K(H){J.delete(H)}function Q(H,Y,X){J.get(H)[Y]=X}function W(){J=new WeakMap}return{has:Z,get:$,remove:K,update:Q,dispose:W}}function sD(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.materialVariant!==Z.materialVariant)return J.materialVariant-Z.materialVariant;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function EY(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function NY(){let J=[],Z=0,$=[],K=[],Q=[];function W(){Z=0,$.length=0,K.length=0,Q.length=0}function H(N){let F=0;if(N.isInstancedMesh)F+=2;if(N.isSkinnedMesh)F+=1;return F}function Y(N,F,R,M,O,D){let I=J[Z];if(I===void 0)I={id:N.id,object:N,geometry:F,material:R,materialVariant:H(N),groupOrder:M,renderOrder:N.renderOrder,z:O,group:D},J[Z]=I;else I.id=N.id,I.object=N,I.geometry=F,I.material=R,I.materialVariant=H(N),I.groupOrder=M,I.renderOrder=N.renderOrder,I.z=O,I.group=D;return Z++,I}function X(N,F,R,M,O,D,I){if(I.reversedDepth===!0)O=-O;let B=Y(N,F,R,M,O,D);if(R.transmission>0)K.push(B);else if(R.transparent===!0)Q.push(B);else $.push(B)}function U(N,F,R,M,O,D){let I=Y(N,F,R,M,O,D);if(R.transmission>0)K.unshift(I);else if(R.transparent===!0)Q.unshift(I);else $.unshift(I)}function G(N,F){if($.length>1)$.sort(N||sD);if(K.length>1)K.sort(F||EY);if(Q.length>1)Q.sort(F||EY)}function E(){for(let N=Z,F=J.length;N<F;N++){let R=J[N];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:$,transmissive:K,transparent:Q,init:W,push:X,unshift:U,finish:E,sort:G}}function iD(){let J=new WeakMap;function Z(K,Q){let W=J.get(K),H;if(W===void 0)H=new NY,J.set(K,[H]);else if(Q>=W.length)H=new NY,W.push(H);else H=W[Q];return H}function $(){J=new WeakMap}return{get:Z,dispose:$}}function oD(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let $;switch(Z.type){case"SunLight":case"DirectionalLight":$={direction:new g,color:new U0};break;case"SpotLight":$={position:new g,direction:new g,color:new U0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new g,color:new U0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new g,skyColor:new U0,groundColor:new U0};break;case"RectAreaLight":$={color:new U0,position:new g,halfWidth:new g,halfHeight:new g};break}return J[Z.id]=$,$}}}function aD(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let $;switch(Z.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U1};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U1};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U1,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=$,$}}}var rD=0;function tD(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function eD(J){let Z=new oD,$=aD(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Q=new g,W=new P0,H=new P0;function Y(U){let G=0,E=0,N=0,F=0,R=0,M=0,O=0,D=0,I=0,B=0,V=0,k=0,z=0,q=0,L=0,A=0;U.sort(tD);for(let T=0,j=U.length;T<j;T++){let y=U[T],x=y.color,h=y.intensity,o=y.distance,f=null;if(y.shadow&&y.shadow.map)if(y.shadow.map.texture.format===v7)f=y.shadow.map.texture;else f=y.shadow.map.depthTexture||y.shadow.map.texture;if(y.isAmbientLight)G+=x.r*h,E+=x.g*h,N+=x.b*h;else if(y.isSunLight){let l=Z.get(y);if(l.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let u=y.shadow,i=$.get(y);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize.copy(u.mapSize).multiply(u.getFrameExtents()),K.sunShadow[R]=i,K.sunShadowMap[R]=f;let e=u.getViewportCount();for(let G1=0;G1<e;G1++)K.sunShadowMatrix[M+G1]=u.getMatrix(G1),K.sunShadowCascade[M+G1]=u._cascadeData[G1];M+=e,R++}K.sun[F]=l,F++}else if(y.isDirectionalLight){let l=Z.get(y);if(l.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let u=y.shadow,i=$.get(y);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize=u.mapSize,K.directionalShadow[O]=i,K.directionalShadowMap[O]=f,K.directionalShadowMatrix[O]=y.shadow.matrix,k++}K.directional[O]=l,O++}else if(y.isSpotLight){let l=Z.get(y);l.position.setFromMatrixPosition(y.matrixWorld),l.color.copy(x).multiplyScalar(h),l.distance=o,l.coneCos=Math.cos(y.angle),l.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),l.decay=y.decay,K.spot[I]=l;let u=y.shadow;if(y.map){if(K.spotLightMap[L]=y.map,L++,u.updateMatrices(y),y.castShadow)A++}if(K.spotLightMatrix[I]=u.matrix,y.castShadow){let i=$.get(y);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize=u.mapSize,K.spotShadow[I]=i,K.spotShadowMap[I]=f,q++}I++}else if(y.isRectAreaLight){let l=Z.get(y);l.color.copy(x).multiplyScalar(h),l.halfWidth.set(y.width*0.5,0,0),l.halfHeight.set(0,y.height*0.5,0),K.rectArea[B]=l,B++}else if(y.isPointLight){let l=Z.get(y);if(l.color.copy(y.color).multiplyScalar(y.intensity),l.distance=y.distance,l.decay=y.decay,y.castShadow){let u=y.shadow,i=$.get(y);i.shadowIntensity=u.intensity,i.shadowBias=u.bias,i.shadowNormalBias=u.normalBias,i.shadowRadius=u.radius,i.shadowMapSize=u.mapSize,i.shadowCameraNear=u.camera.near,i.shadowCameraFar=u.camera.far,K.pointShadow[D]=i,K.pointShadowMap[D]=f,K.pointShadowMatrix[D]=y.shadow.matrix,z++}K.point[D]=l,D++}else if(y.isHemisphereLight){let l=Z.get(y);l.skyColor.copy(y.color).multiplyScalar(h),l.groundColor.copy(y.groundColor).multiplyScalar(h),K.hemi[V]=l,V++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=S1.LTC_FLOAT_1,K.rectAreaLTC2=S1.LTC_FLOAT_2;else K.rectAreaLTC1=S1.LTC_HALF_1,K.rectAreaLTC2=S1.LTC_HALF_2;K.ambient[0]=G,K.ambient[1]=E,K.ambient[2]=N;let w=K.hash;if(w.sunLength!==F||w.directionalLength!==O||w.pointLength!==D||w.spotLength!==I||w.rectAreaLength!==B||w.hemiLength!==V||w.numSunShadows!==R||w.numDirectionalShadows!==k||w.numPointShadows!==z||w.numSpotShadows!==q||w.numSpotMaps!==L)K.sun.length=F,K.directional.length=O,K.spot.length=I,K.rectArea.length=B,K.point.length=D,K.hemi.length=V,K.sunShadow.length=R,K.sunShadowMap.length=R,K.sunShadowMatrix.length=M,K.sunShadowCascade.length=M,K.directionalShadow.length=k,K.directionalShadowMap.length=k,K.directionalShadowMatrix.length=k,K.pointShadow.length=z,K.pointShadowMap.length=z,K.pointShadowMatrix.length=z,K.spotShadow.length=q,K.spotShadowMap.length=q,K.spotLightMatrix.length=q+L-A,K.spotLightMap.length=L,K.numSpotLightShadowsWithMaps=A,w.sunLength=F,w.directionalLength=O,w.pointLength=D,w.spotLength=I,w.rectAreaLength=B,w.hemiLength=V,w.numSunShadows=R,w.numDirectionalShadows=k,w.numPointShadows=z,w.numSpotShadows=q,w.numSpotMaps=L,K.version=rD++}function X(U,G){let E=0,N=0,F=0,R=0,M=0,O=0,D=G.matrixWorldInverse;for(let I=0,B=U.length;I<B;I++){let V=U[I];if(V.isSunLight){let k=K.sun[E];k.direction.setFromMatrixPosition(V.matrixWorld),k.direction.transformDirection(D),E++}else if(V.isDirectionalLight){let k=K.directional[N];k.direction.setFromMatrixPosition(V.matrixWorld),Q.setFromMatrixPosition(V.target.matrixWorld),k.direction.sub(Q),k.direction.transformDirection(D),N++}else if(V.isSpotLight){let k=K.spot[R];k.position.setFromMatrixPosition(V.matrixWorld),k.position.applyMatrix4(D),k.direction.setFromMatrixPosition(V.matrixWorld),Q.setFromMatrixPosition(V.target.matrixWorld),k.direction.sub(Q),k.direction.transformDirection(D),R++}else if(V.isRectAreaLight){let k=K.rectArea[M];k.position.setFromMatrixPosition(V.matrixWorld),k.position.applyMatrix4(D),H.identity(),W.copy(V.matrixWorld),W.premultiply(D),H.extractRotation(W),k.halfWidth.set(V.width*0.5,0,0),k.halfHeight.set(0,V.height*0.5,0),k.halfWidth.applyMatrix4(H),k.halfHeight.applyMatrix4(H),M++}else if(V.isPointLight){let k=K.point[F];k.position.setFromMatrixPosition(V.matrixWorld),k.position.applyMatrix4(D),F++}else if(V.isHemisphereLight){let k=K.hemi[O];k.direction.setFromMatrixPosition(V.matrixWorld),k.direction.transformDirection(D),O++}}}return{setup:Y,setupView:X,state:K}}function FY(J){let Z=new eD(J),$=[],K=[],Q=[];function W(E){G.camera=E,$.length=0,K.length=0,Q.length=0}function H(E){if(E.isLightProbeGrid)Q.push(E);else $.push(E)}function Y(E){K.push(E)}function X(){Z.setup($),Q.sort((E,N)=>E.priority-N.priority||E.id-N.id)}function U(E){Z.setupView($,E)}let G={lightsArray:$,shadowsArray:K,lightProbeGridArray:Q,camera:null,lights:Z,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:G,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function JO(J){let Z=new WeakMap;function $(Q,W=0){let H=Z.get(Q),Y;if(H===void 0)Y=new FY(J),Z.set(Q,[Y]);else if(W>=H.length)Y=new FY(J),H.push(Y);else Y=H[W];return Y}function K(){Z=new WeakMap}return{get:$,dispose:K}}var ZO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$O=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,KO=[new g(1,0,0),new g(-1,0,0),new g(0,1,0),new g(0,-1,0),new g(0,0,1),new g(0,0,-1)],QO=[new g(0,-1,0),new g(0,-1,0),new g(0,0,1),new g(0,0,-1),new g(0,-1,0),new g(0,-1,0)],DY=new P0,_5=new g,vK=new g;function WO(J,Z,$){let K=new P7,Q=new U1,W=new U1,H=new f0,Y=new qK,X=new MK,U={},G=$.maxTextureSize,E={[P9]:X6,[X6]:P9,[N6]:N6},N=new U8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U1},radius:{value:4}},vertexShader:ZO,fragmentShader:$O}),F=N.clone();F.defines.HORIZONTAL_PASS=1;let R=new U6;R.setAttribute("position",new d6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new c0(R,N),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=T7;let D=this.type;this.render=function(z,q,L){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(z.length===0)return;if(this.type===bW)e1("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=T7;let A=J.getRenderTarget(),w=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),j=J.state;if(j.setBlending(w7),j.buffers.depth.getReversed()===!0)j.buffers.color.setClear(0,0,0,0);else j.buffers.color.setClear(1,1,1,1);j.buffers.depth.setTest(!0),j.setScissorTest(!1);let y=D!==this.type;if(y)q.traverse(function(x){if(x.material)if(Array.isArray(x.material))x.material.forEach((h)=>h.needsUpdate=!0);else x.material.needsUpdate=!0});for(let x=0,h=z.length;x<h;x++){let o=z[x],f=o.shadow;if(f===void 0){e1("WebGLShadowMap:",o,"has no shadow.");continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;Q.copy(f.mapSize);let l=f.getFrameExtents();if(Q.multiply(l),W.copy(f.mapSize),Q.x>G||Q.y>G){if(Q.x>G)W.x=Math.floor(G/l.x),Q.x=W.x*l.x,f.mapSize.x=W.x;if(Q.y>G)W.y=Math.floor(G/l.y),Q.y=W.y*l.y,f.mapSize.y=W.y}let u=J.state.buffers.depth.getReversed();if(f.camera._reversedDepth=u,f.map===null||y===!0){if(f.map!==null){if(f.map.depthTexture!==null)f.map.depthTexture.dispose(),f.map.depthTexture=null;f.map.dispose()}if(this.type===_9){if(o.isPointLight){e1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}f.map=new s6(Q.x,Q.y,{format:v7,type:M8,minFilter:c6,magFilter:c6,generateMipmaps:!1}),f.map.texture.name=o.name+".shadowMap",f.map.depthTexture=new G7(Q.x,Q.y,n6),f.map.depthTexture.name=o.name+".shadowMapDepth",f.map.depthTexture.format=f7,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=f6,f.map.depthTexture.magFilter=f6}else{if(o.isPointLight)f.map=new WZ(Q.x),f.map.depthTexture=new mJ(Q.x,X7);else f.map=new s6(Q.x,Q.y),f.map.depthTexture=new G7(Q.x,Q.y,X7);if(f.map.depthTexture.name=o.name+".shadowMap",f.map.depthTexture.format=f7,this.type===T7)f.map.depthTexture.compareFunction=u?JK:e$,f.map.depthTexture.minFilter=c6,f.map.depthTexture.magFilter=c6;else f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=f6,f.map.depthTexture.magFilter=f6}f.camera.updateProjectionMatrix()}if(f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==Q.x||f.map.height!==Q.y))f.map.setSize(Q.x,Q.y);let i=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();if(o.isPointLight!==!0)f.updateMatrices(o,L);let e=(f.camera.layers.mask&4294967294)!==0?f.camera.layers:L.layers;for(let G1=0;G1<i;G1++){let r=f.getCamera(G1);if(o.isPointLight){let{camera:Y1,matrix:T1}=f,C1=o.distance||Y1.far;if(C1!==Y1.far)Y1.far=C1,Y1.updateProjectionMatrix();_5.setFromMatrixPosition(o.matrixWorld),Y1.position.copy(_5),vK.copy(Y1.position),vK.add(KO[G1]),Y1.up.copy(QO[G1]),Y1.lookAt(vK),Y1.updateMatrixWorld(),T1.makeTranslation(-_5.x,-_5.y,-_5.z),DY.multiplyMatrices(Y1.projectionMatrix,Y1.matrixWorldInverse),f._frustum.setFromProjectionMatrix(DY,Y1.coordinateSystem,Y1.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)J.setRenderTarget(f.map,G1),J.clear();else{if(G1===0)J.setRenderTarget(f.map),J.clear();let Y1=f.getViewport(G1);H.set(W.x*Y1.x,W.y*Y1.y,W.x*Y1.z,W.y*Y1.w),j.viewport(H)}K=f.getFrustum(G1),V(q,L,r,o,e,this.type)}if(f.isPointLightShadow!==!0&&this.type===_9)I(f,L);f.needsUpdate=!1}D=this.type,O.needsUpdate=!1,J.setRenderTarget(A,w,T)};function I(z,q){let L=Z.update(M);if(N.defines.VSM_SAMPLES!==z.blurSamples)N.defines.VSM_SAMPLES=z.blurSamples,F.defines.VSM_SAMPLES=z.blurSamples,N.needsUpdate=!0,F.needsUpdate=!0;if(z.mapPass===null)z.mapPass=new s6(Q.x,Q.y,{format:v7,type:M8});else if(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)z.mapPass.setSize(z.map.width,z.map.height);N.uniforms.shadow_pass.value=z.map.depthTexture,N.uniforms.resolution.value.set(z.map.width,z.map.height),N.uniforms.radius.value=z.radius,J.setRenderTarget(z.mapPass),J.clear(),J.renderBufferDirect(q,null,L,N,M,null),F.uniforms.shadow_pass.value=z.mapPass.texture,F.uniforms.resolution.value.set(z.map.width,z.map.height),F.uniforms.radius.value=z.radius,J.setRenderTarget(z.map),J.clear(),J.renderBufferDirect(q,null,L,F,M,null)}function B(z,q,L,A){let w=null,T=L.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(T!==void 0)w=T;else if(w=L.isPointLight===!0?X:Y,J.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){let j=w.uuid,y=q.uuid,x=U[j];if(x===void 0)x={},U[j]=x;let h=x[y];if(h===void 0)h=w.clone(),x[y]=h,q.addEventListener("dispose",k);w=h}if(w.visible=q.visible,w.wireframe=q.wireframe,A===_9)w.side=q.shadowSide!==null?q.shadowSide:q.side;else w.side=q.shadowSide!==null?q.shadowSide:E[q.side];if(w.alphaMap=q.alphaMap,w.alphaTest=q.alphaToCoverage===!0?0.5:q.alphaTest,w.map=q.map,w.clipShadows=q.clipShadows,w.clippingPlanes=q.clippingPlanes,w.clipIntersection=q.clipIntersection,w.displacementMap=q.displacementMap,w.displacementScale=q.displacementScale,w.displacementBias=q.displacementBias,w.wireframeLinewidth=q.wireframeLinewidth,w.linewidth=q.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let j=J.properties.get(w);j.light=L}return w}function V(z,q,L,A,w,T){if(z.visible===!1)return;if(z.layers.test(w)&&(z.isMesh||z.isLine||z.isPoints)){if((z.castShadow||z.receiveShadow&&T===_9)&&(!z.frustumCulled||z.intersectsFrustum(K))){z.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,z.matrixWorld);let x=Z.update(z),h=z.material;if(Array.isArray(h)){let o=x.groups;for(let f=0,l=o.length;f<l;f++){let u=o[f],i=h[u.materialIndex];if(i&&i.visible){let e=B(z,i,A,T);z.onBeforeShadow(J,z,q,L,x,e,u),J.renderBufferDirect(L,null,x,e,z,u),z.onAfterShadow(J,z,q,L,x,e,u)}}}else if(h.visible){let o=B(z,h,A,T);z.onBeforeShadow(J,z,q,L,x,o,null),J.renderBufferDirect(L,null,x,o,z,null),z.onAfterShadow(J,z,q,L,x,o,null)}}}let y=z.children;for(let x=0,h=y.length;x<h;x++)V(y[x],q,L,A,w,T)}function k(z){z.target.removeEventListener("dispose",k);for(let L in U){let A=U[L],w=z.target.uuid;if(w in A)A[w].dispose(),delete A[w]}}}function HO(J,Z){function $(){let b=!1,J1=new f0,W1=null,N1=new f0(0,0,0,0);return{setMask:function(P1){if(W1!==P1&&!b)J.colorMask(P1,P1,P1,P1),W1=P1},setLocked:function(P1){b=P1},setClear:function(P1,_1,b1,V1,X0){if(X0===!0)P1*=V1,_1*=V1,b1*=V1;if(J1.set(P1,_1,b1,V1),N1.equals(J1)===!1)J.clearColor(P1,_1,b1,V1),N1.copy(J1)},reset:function(){b=!1,W1=null,N1.set(-1,0,0,0)}}}function K(){let b=!1,J1=!1,W1=null,N1=null,P1=null;return{setReversed:function(_1){if(J1!==_1){let b1=Z.get("EXT_clip_control");if(_1)b1.clipControlEXT(b1.LOWER_LEFT_EXT,b1.ZERO_TO_ONE_EXT);else b1.clipControlEXT(b1.LOWER_LEFT_EXT,b1.NEGATIVE_ONE_TO_ONE_EXT);J1=_1;let V1=P1;P1=null,this.setClear(V1)}},getReversed:function(){return J1},setTest:function(_1){if(_1)L1(J.DEPTH_TEST);else J0(J.DEPTH_TEST)},setMask:function(_1){if(W1!==_1&&!b)J.depthMask(_1),W1=_1},setFunc:function(_1){if(J1)_1=jH[_1];if(N1!==_1){switch(_1){case QH:J.depthFunc(J.NEVER);break;case WH:J.depthFunc(J.ALWAYS);break;case HH:J.depthFunc(J.LESS);break;case H$:J.depthFunc(J.LEQUAL);break;case YH:J.depthFunc(J.EQUAL);break;case XH:J.depthFunc(J.GEQUAL);break;case UH:J.depthFunc(J.GREATER);break;case GH:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}N1=_1}},setLocked:function(_1){b=_1},setClear:function(_1){if(P1!==_1){if(P1=_1,J1)_1=1-_1;J.clearDepth(_1)}},reset:function(){b=!1,W1=null,N1=null,P1=null,J1=!1}}}function Q(){let b=!1,J1=null,W1=null,N1=null,P1=null,_1=null,b1=null,V1=null,X0=null;return{setTest:function(d1){if(!b)if(d1)L1(J.STENCIL_TEST);else J0(J.STENCIL_TEST)},setMask:function(d1){if(J1!==d1&&!b)J.stencilMask(d1),J1=d1},setFunc:function(d1,A1,H0){if(W1!==d1||N1!==A1||P1!==H0)J.stencilFunc(d1,A1,H0),W1=d1,N1=A1,P1=H0},setOp:function(d1,A1,H0){if(_1!==d1||b1!==A1||V1!==H0)J.stencilOp(d1,A1,H0),_1=d1,b1=A1,V1=H0},setLocked:function(d1){b=d1},setClear:function(d1){if(X0!==d1)J.clearStencil(d1),X0=d1},reset:function(){b=!1,J1=null,W1=null,N1=null,P1=null,_1=null,b1=null,V1=null,X0=null}}}let W=new $,H=new K,Y=new Q,X={},U=new WeakMap,G={},E={},N={},F=new WeakMap,R=[],M=null,O=!1,D=null,I=null,B=null,V=null,k=null,z=null,q=null,L=new U0(0,0,0),A=0,w=!1,T=null,j=null,y=null,x=null,h=null,o=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),f=!1,l=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)l=parseFloat(/^WebGL (\d)/.exec(u)[1]),f=l>=1;else if(u.indexOf("OpenGL ES")!==-1)l=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),f=l>=2;let i=null,e={},G1=J.getParameter(J.SCISSOR_BOX),r=J.getParameter(J.VIEWPORT),Y1=new f0().fromArray(G1),T1=new f0().fromArray(r);function C1(b,J1,W1,N1){let P1=new Uint8Array(4),_1=J.createTexture();J.bindTexture(b,_1),J.texParameteri(b,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(b,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let b1=0;b1<W1;b1++)if(b===J.TEXTURE_3D||b===J.TEXTURE_2D_ARRAY)J.texImage3D(J1,0,J.RGBA,1,1,N1,0,J.RGBA,J.UNSIGNED_BYTE,P1);else J.texImage2D(J1+b1,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,P1);return _1}let y1={};y1[J.TEXTURE_2D]=C1(J.TEXTURE_2D,J.TEXTURE_2D,1),y1[J.TEXTURE_CUBE_MAP]=C1(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),y1[J.TEXTURE_2D_ARRAY]=C1(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),y1[J.TEXTURE_3D]=C1(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),L1(J.DEPTH_TEST),H.setFunc(H$),m1(!1),l1($$),L1(J.CULL_FACE),j1(w7);function L1(b){if(G[b]!==!0)J.enable(b),G[b]=!0}function J0(b){if(G[b]!==!1)J.disable(b),G[b]=!1}function i1(b,J1){if(b===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===J1&&N[J.READ_FRAMEBUFFER]===J1)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,J1),N[J.DRAW_FRAMEBUFFER]=J1,N[J.READ_FRAMEBUFFER]=J1,!0}if(N[b]===J1)return!1;return J.bindFramebuffer(b,J1),N[b]=J1,!0}function p1(b){if(b===J.FRAMEBUFFER)b=J.DRAW_FRAMEBUFFER;return N[b]||null}function O0(b,J1){let W1=R,N1=!1;if(b){if(W1=F.get(J1),W1===void 0)W1=[],F.set(J1,W1);let P1=b.textures;if(W1.length!==P1.length||W1[0]!==J.COLOR_ATTACHMENT0){for(let _1=0,b1=P1.length;_1<b1;_1++)W1[_1]=J.COLOR_ATTACHMENT0+_1;W1.length=P1.length,N1=!0}}else if(W1[0]!==J.BACK)W1[0]=J.BACK,N1=!0;if(N1)J.drawBuffers(W1)}function K1(b){if(M!==b)return J.useProgram(b),M=b,!0;return!1}let D1={[A9]:J.FUNC_ADD,[gW]:J.FUNC_SUBTRACT,[pW]:J.FUNC_REVERSE_SUBTRACT};D1[mW]=J.MIN,D1[uW]=J.MAX;let R1={[lW]:J.ZERO,[dW]:J.ONE,[cW]:J.SRC_COLOR,[sW]:J.SRC_ALPHA,[eW]:J.SRC_ALPHA_SATURATE,[rW]:J.DST_COLOR,[oW]:J.DST_ALPHA,[nW]:J.ONE_MINUS_SRC_COLOR,[iW]:J.ONE_MINUS_SRC_ALPHA,[tW]:J.ONE_MINUS_DST_COLOR,[aW]:J.ONE_MINUS_DST_ALPHA,[JH]:J.CONSTANT_COLOR,[ZH]:J.ONE_MINUS_CONSTANT_COLOR,[$H]:J.CONSTANT_ALPHA,[KH]:J.ONE_MINUS_CONSTANT_ALPHA};function j1(b,J1,W1,N1,P1,_1,b1,V1,X0,d1){if(b===w7){if(O===!0)J0(J.BLEND),O=!1;return}if(O===!1)L1(J.BLEND),O=!0;if(b!==hW){if(b!==D||d1!==w){if(I!==A9||k!==A9)J.blendEquation(J.FUNC_ADD),I=A9,k=A9;if(d1)switch(b){case F5:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case K$:J.blendFunc(J.ONE,J.ONE);break;case Q$:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case W$:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:t1("WebGLState: Invalid blending: ",b);break}else switch(b){case F5:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case K$:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case Q$:t1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case W$:t1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t1("WebGLState: Invalid blending: ",b);break}B=null,V=null,z=null,q=null,L.set(0,0,0),A=0,D=b,w=d1}return}if(P1=P1||J1,_1=_1||W1,b1=b1||N1,J1!==I||P1!==k)J.blendEquationSeparate(D1[J1],D1[P1]),I=J1,k=P1;if(W1!==B||N1!==V||_1!==z||b1!==q)J.blendFuncSeparate(R1[W1],R1[N1],R1[_1],R1[b1]),B=W1,V=N1,z=_1,q=b1;if(V1.equals(L)===!1||X0!==A)J.blendColor(V1.r,V1.g,V1.b,X0),L.copy(V1),A=X0;D=b,w=!1}function x1(b,J1){b.side===N6?J0(J.CULL_FACE):L1(J.CULL_FACE);let W1=b.side===X6;if(J1)W1=!W1;m1(W1),b.blending===F5&&b.transparent===!1?j1(w7):j1(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),H.setFunc(b.depthFunc),H.setTest(b.depthTest),H.setMask(b.depthWrite),W.setMask(b.colorWrite);let N1=b.stencilWrite;if(Y.setTest(N1),N1)Y.setMask(b.stencilWriteMask),Y.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),Y.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass);E0(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?L1(J.SAMPLE_ALPHA_TO_COVERAGE):J0(J.SAMPLE_ALPHA_TO_COVERAGE)}function m1(b){if(T!==b){if(b)J.frontFace(J.CW);else J.frontFace(J.CCW);T=b}}function l1(b){if(b!==yW){if(L1(J.CULL_FACE),b!==j)if(b===$$)J.cullFace(J.BACK);else if(b===xW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else J0(J.CULL_FACE);j=b}function Z0(b){if(b!==y){if(f)J.lineWidth(b);y=b}}function E0(b,J1,W1){if(b){if(L1(J.POLYGON_OFFSET_FILL),x!==J1||h!==W1){if(x=J1,h=W1,H.getReversed())J1=-J1,W1=-W1;J.polygonOffset(J1,W1)}}else J0(J.POLYGON_OFFSET_FILL)}function B0(b){if(b)L1(J.SCISSOR_TEST);else J0(J.SCISSOR_TEST)}function m(b){if(b===void 0)b=J.TEXTURE0+o-1;if(i!==b)J.activeTexture(b),i=b}function u0(b,J1,W1){if(W1===void 0)if(i===null)W1=J.TEXTURE0+o-1;else W1=i;let N1=e[W1];if(N1===void 0)N1={type:void 0,texture:void 0},e[W1]=N1;if(N1.type!==b||N1.texture!==J1){if(i!==W1)J.activeTexture(W1),i=W1;J.bindTexture(b,J1||y1[b]),N1.type=b,N1.texture=J1}}function W0(){let b=e[i];if(b!==void 0&&b.type!==void 0)J.bindTexture(b.type,null),b.type=void 0,b.texture=void 0}function b0(){try{J.compressedTexImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function z1(){try{J.compressedTexImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function V0(){try{J.texSubImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function o1(){try{J.texSubImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function s1(){try{J.compressedTexSubImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function i0(){try{J.compressedTexSubImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function S(){try{J.texStorage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function C(){try{J.texStorage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function d(){try{J.texImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function Q1(){try{J.texImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function $1(b){if(E[b]!==void 0)return E[b];else return J.getParameter(b)}function O1(b,J1){if(E[b]!==J1)J.pixelStorei(b,J1),E[b]=J1}function F1(b){if(Y1.equals(b)===!1)J.scissor(b.x,b.y,b.z,b.w),Y1.copy(b)}function t(b){if(T1.equals(b)===!1)J.viewport(b.x,b.y,b.z,b.w),T1.copy(b)}function Z1(b,J1){let W1=U.get(J1);if(W1===void 0)W1=new WeakMap,U.set(J1,W1);let N1=W1.get(b);if(N1===void 0)N1=J.getUniformBlockIndex(J1,b.name),J.uniformBlockBinding(J1,N1,N1),W1.set(b,N1)}function M1(b,J1,W1){let P1=U.get(J1).get(b);if(X[P1]!==W1)J.bindBufferBase(J.UNIFORM_BUFFER,P1,W1),X[P1]=W1}function c1(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},E={},i=null,e={},N={},X={},F=new WeakMap,R=[],M=null,O=!1,D=null,I=null,B=null,V=null,k=null,z=null,q=null,L=new U0(0,0,0),A=0,w=!1,T=null,j=null,y=null,x=null,h=null,Y1.set(0,0,J.canvas.width,J.canvas.height),T1.set(0,0,J.canvas.width,J.canvas.height),W.reset(),H.reset(),Y.reset()}return{buffers:{color:W,depth:H,stencil:Y},enable:L1,disable:J0,bindFramebuffer:i1,getBoundFramebuffer:p1,drawBuffers:O0,useProgram:K1,setBlending:j1,setMaterial:x1,setFlipSided:m1,setCullFace:l1,setLineWidth:Z0,setPolygonOffset:E0,setScissorTest:B0,activeTexture:m,bindTexture:u0,unbindTexture:W0,compressedTexImage2D:b0,compressedTexImage3D:z1,texImage2D:d,texImage3D:Q1,pixelStorei:O1,getParameter:$1,updateUBOMapping:Z1,uniformBlockBinding:M1,texStorage2D:S,texStorage3D:C,texSubImage2D:V0,texSubImage3D:o1,compressedTexSubImage2D:s1,compressedTexSubImage3D:i0,scissor:F1,viewport:t,reset:c1}}function YO(J,Z,$,K,Q,W,H){let Y=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new U1,G=new WeakMap,E=new Set,N,F=new WeakMap,R=new Set,M=new FinalizationRegistry((S)=>R.delete(S)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function D(S,C){return O?new OffscreenCanvas(S,C):X5("canvas")}function I(S,C,d){let Q1=1,$1=i0(S);if($1.width>d||$1.height>d)Q1=d/Math.max($1.width,$1.height);if(Q1<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let O1=Math.floor(Q1*$1.width),F1=Math.floor(Q1*$1.height);if(N===void 0)N=D(O1,F1);let t=C?D(O1,F1):N;return t.width=O1,t.height=F1,t.getContext("2d").drawImage(S,0,0,O1,F1),e1("WebGLRenderer: Texture has been resized from ("+$1.width+"x"+$1.height+") to ("+O1+"x"+F1+")."),t}else{if("data"in S)e1("WebGLRenderer: Image in DataTexture is too big ("+$1.width+"x"+$1.height+").");return S}return S}function B(S){if(S.type===n6&&(Z.has("OES_texture_float_linear")===!1||Z.has("EXT_color_buffer_float")===!1))return!1;return S.generateMipmaps}function V(S){J.generateMipmap(S)}function k(S){if(S.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(S.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function z(S,C,d,Q1,$1,O1=!1){if(S!==null){if(J[S]!==void 0)return J[S];e1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let F1;if(Q1){if(F1=Z.get("EXT_texture_norm16"),!F1)e1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let t=C;if(C===J.RED){if(d===J.FLOAT)t=J.R32F;if(d===J.HALF_FLOAT)t=J.R16F;if(d===J.UNSIGNED_BYTE)t=J.R8;if(d===J.UNSIGNED_SHORT&&F1)t=F1.R16_EXT;if(d===J.SHORT&&F1)t=F1.R16_SNORM_EXT}if(C===J.RED_INTEGER){if(d===J.UNSIGNED_BYTE)t=J.R8UI;if(d===J.UNSIGNED_SHORT)t=J.R16UI;if(d===J.UNSIGNED_INT)t=J.R32UI;if(d===J.BYTE)t=J.R8I;if(d===J.SHORT)t=J.R16I;if(d===J.INT)t=J.R32I}if(C===J.RG){if(d===J.FLOAT)t=J.RG32F;if(d===J.HALF_FLOAT)t=J.RG16F;if(d===J.UNSIGNED_BYTE)t=J.RG8;if(d===J.UNSIGNED_SHORT&&F1)t=F1.RG16_EXT;if(d===J.SHORT&&F1)t=F1.RG16_SNORM_EXT}if(C===J.RG_INTEGER){if(d===J.UNSIGNED_BYTE)t=J.RG8UI;if(d===J.UNSIGNED_SHORT)t=J.RG16UI;if(d===J.UNSIGNED_INT)t=J.RG32UI;if(d===J.BYTE)t=J.RG8I;if(d===J.SHORT)t=J.RG16I;if(d===J.INT)t=J.RG32I}if(C===J.RGB_INTEGER){if(d===J.UNSIGNED_BYTE)t=J.RGB8UI;if(d===J.UNSIGNED_SHORT)t=J.RGB16UI;if(d===J.UNSIGNED_INT)t=J.RGB32UI;if(d===J.BYTE)t=J.RGB8I;if(d===J.SHORT)t=J.RGB16I;if(d===J.INT)t=J.RGB32I}if(C===J.RGBA_INTEGER){if(d===J.UNSIGNED_BYTE)t=J.RGBA8UI;if(d===J.UNSIGNED_SHORT)t=J.RGBA16UI;if(d===J.UNSIGNED_INT)t=J.RGBA32UI;if(d===J.BYTE)t=J.RGBA8I;if(d===J.SHORT)t=J.RGBA16I;if(d===J.INT)t=J.RGBA32I}if(C===J.RGB){if(d===J.UNSIGNED_SHORT&&F1)t=F1.RGB16_EXT;if(d===J.SHORT&&F1)t=F1.RGB16_SNORM_EXT;if(d===J.UNSIGNED_INT_5_9_9_9_REV)t=J.RGB9_E5;if(d===J.UNSIGNED_INT_10F_11F_11F_REV)t=J.R11F_G11F_B10F}if(C===J.RGBA){let Z1=O1?t$:M0.getTransfer($1);if(d===J.FLOAT)t=J.RGBA32F;if(d===J.HALF_FLOAT)t=J.RGBA16F;if(d===J.UNSIGNED_BYTE)t=Z1===S0?J.SRGB8_ALPHA8:J.RGBA8;if(d===J.UNSIGNED_SHORT&&F1)t=F1.RGBA16_EXT;if(d===J.SHORT&&F1)t=F1.RGBA16_SNORM_EXT;if(d===J.UNSIGNED_SHORT_4_4_4_4)t=J.RGBA4;if(d===J.UNSIGNED_SHORT_5_5_5_1)t=J.RGB5_A1}if(t===J.R16F||t===J.R32F||t===J.RG16F||t===J.RG32F||t===J.RGBA16F||t===J.RGBA32F)Z.get("EXT_color_buffer_float");return t}function q(S,C){let d;if(S){if(C===null||C===X7||C===j7)d=J.DEPTH24_STENCIL8;else if(C===n6)d=J.DEPTH32F_STENCIL8;else if(C===q5)d=J.DEPTH24_STENCIL8,e1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(C===null||C===X7||C===j7)d=J.DEPTH_COMPONENT24;else if(C===n6)d=J.DEPTH_COMPONENT32F;else if(C===q5)d=J.DEPTH_COMPONENT16;return d}function L(S,C){if(B(S)===!0||S.isFramebufferTexture&&S.minFilter!==f6&&S.minFilter!==c6)return Math.log2(Math.max(C.width,C.height))+1;else if(S.mipmaps.length>0)return S.mipmaps.length;else if(S.isCompressedTexture&&Array.isArray(S.image))return C.mipmaps.length;else return 1}function A(S){let C=new WeakRef(S);K.get(S).__ref=C,R.add(C),M.register(S,C,C)}function w(S){let C=K.get(S).__ref;if(C===void 0)return;R.delete(C),M.unregister(C)}function T(S){y(S.target)}function j(S){x(S.target)}function y(S){if(S.removeEventListener("dispose",T),w(S),o(S),S.isVideoTexture)G.delete(S);if(S.isHTMLTexture)E.delete(S)}function x(S){S.removeEventListener("dispose",j),w(S),l(S)}function h(){for(let S of R){let C=S.deref();if(C===void 0)continue;if(C.isRenderTarget===!0)x(C);else y(C)}R.clear(),E.clear()}function o(S){let C=K.get(S);if(C.__webglInit===void 0)return;let d=S.source,Q1=F.get(d);if(Q1){let $1=Q1[C.__cacheKey];if($1.usedTimes--,$1.usedTimes===0)f(S);if(Object.keys(Q1).length===0)F.delete(d)}K.remove(S)}function f(S){let C=K.get(S);J.deleteTexture(C.__webglTexture);let d=S.source,Q1=F.get(d);delete Q1[C.__cacheKey],H.memory.textures--}function l(S){let C=K.get(S);if(C.__depthDisposeCallback)C.__depthDisposeCallback();let d=S.depthTexture;if(d&&d.renderTarget===S)y(d);if(S.isWebGLCubeRenderTarget)for(let $1=0;$1<6;$1++){if(Array.isArray(C.__webglFramebuffer[$1]))for(let O1=0;O1<C.__webglFramebuffer[$1].length;O1++)J.deleteFramebuffer(C.__webglFramebuffer[$1][O1]);else J.deleteFramebuffer(C.__webglFramebuffer[$1]);if(C.__webglDepthbuffer)J.deleteRenderbuffer(C.__webglDepthbuffer[$1])}else{if(Array.isArray(C.__webglFramebuffer))for(let $1=0;$1<C.__webglFramebuffer.length;$1++)J.deleteFramebuffer(C.__webglFramebuffer[$1]);else J.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer)J.deleteRenderbuffer(C.__webglDepthbuffer);if(C.__webglMultisampledFramebuffer)J.deleteFramebuffer(C.__webglMultisampledFramebuffer);if(C.__webglColorRenderbuffer){for(let $1=0;$1<C.__webglColorRenderbuffer.length;$1++)if(C.__webglColorRenderbuffer[$1])J.deleteRenderbuffer(C.__webglColorRenderbuffer[$1])}if(C.__webglDepthRenderbuffer)J.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Q1=S.textures;for(let $1=0,O1=Q1.length;$1<O1;$1++){let F1=K.get(Q1[$1]);if(F1.__webglTexture)J.deleteTexture(F1.__webglTexture),H.memory.textures--;K.remove(Q1[$1])}K.remove(S)}let u=0;function i(){u=0}function e(){return u}function G1(S){u=S}function r(){let S=u;if(S>=Q.maxTextures)e1("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+Q.maxTextures);return u+=1,S}function Y1(S){let C=[];return C.push(S.wrapS),C.push(S.wrapT),C.push(S.wrapR||0),C.push(S.magFilter),C.push(S.minFilter),C.push(S.anisotropy),C.push(S.internalFormat),C.push(S.format),C.push(S.type),C.push(S.generateMipmaps),C.push(S.mipmapsAutoUpdate),C.push(S.premultiplyAlpha),C.push(S.flipY),C.push(S.unpackAlignment),C.push(S.colorSpace),C.join()}function T1(S,C){let d=K.get(S);if(S.isVideoTexture)o1(S);if(S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&d.__version!==S.version){let Q1=S.image;if(Q1===null)e1("WebGLRenderer: Texture marked for update but no image data found.");else if(Q1.complete===!1)e1("WebGLRenderer: Texture marked for update but image is incomplete");else{j1(d,S,C);return}}else if(S.isExternalTexture)d.__webglTexture=S.sourceTexture?S.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,d.__webglTexture,J.TEXTURE0+C)}function C1(S,C){let d=K.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&d.__version!==S.version){j1(d,S,C);return}else if(S.isExternalTexture)d.__webglTexture=S.sourceTexture?S.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,d.__webglTexture,J.TEXTURE0+C)}function y1(S,C){let d=K.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&d.__version!==S.version){j1(d,S,C);return}$.bindTexture(J.TEXTURE_3D,d.__webglTexture,J.TEXTURE0+C)}function L1(S,C){let d=K.get(S);if(S.version>0&&d.__version!==S.version){x1(d,S,C);return}$.bindTexture(J.TEXTURE_CUBE_MAP,d.__webglTexture,J.TEXTURE0+C)}let J0={[kJ]:J.REPEAT,[CJ]:J.CLAMP_TO_EDGE,[DH]:J.MIRRORED_REPEAT},i1={[f6]:J.NEAREST,[_J]:J.NEAREST_MIPMAP_NEAREST,[F$]:J.NEAREST_MIPMAP_LINEAR,[c6]:J.LINEAR,[OH]:J.LINEAR_MIPMAP_NEAREST,[T9]:J.LINEAR_MIPMAP_LINEAR},p1={[kH]:J.NEVER,[ZK]:J.ALWAYS,[CH]:J.LESS,[e$]:J.LEQUAL,[_H]:J.EQUAL,[JK]:J.GEQUAL,[PH]:J.GREATER,[AH]:J.NOTEQUAL};function O0(S,C){let{magFilter:d,minFilter:Q1}=C;if(C.type===n6&&C.format!==f7&&C.format!==x8&&Z.has("OES_texture_float_linear")===!1){if(d!==f6||Q1!==f6&&Q1!==_J)l6("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");d=f6,Q1=Q1!==f6&&Q1!==c6&&C.mipmaps.length>0?_J:f6}if(J.texParameteri(S,J.TEXTURE_WRAP_S,J0[C.wrapS]),J.texParameteri(S,J.TEXTURE_WRAP_T,J0[C.wrapT]),S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texParameteri(S,J.TEXTURE_WRAP_R,J0[C.wrapR]);if(J.texParameteri(S,J.TEXTURE_MAG_FILTER,i1[d]),J.texParameteri(S,J.TEXTURE_MIN_FILTER,i1[Q1]),C.compareFunction)J.texParameteri(S,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(S,J.TEXTURE_COMPARE_FUNC,p1[C.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===f6)return;if(C.minFilter!==F$&&C.minFilter!==T9)return;if(C.type===n6&&Z.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||K.get(C).__currentAnisotropy){let $1=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(S,$1.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,Q.getMaxAnisotropy())),K.get(C).__currentAnisotropy=C.anisotropy}}}function K1(S,C){let d=!1;if(S.__webglInit===void 0)S.__webglInit=!0,C.addEventListener("dispose",T),A(C);let Q1=C.source,$1=F.get(Q1);if($1===void 0)$1={},F.set(Q1,$1);let O1=Y1(C);if(O1!==S.__cacheKey){if($1[O1]===void 0)$1[O1]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,d=!0;$1[O1].usedTimes++;let F1=$1[S.__cacheKey];if(F1!==void 0){if($1[S.__cacheKey].usedTimes--,F1.usedTimes===0)f(C)}S.__cacheKey=O1,S.__webglTexture=$1[O1].texture}return d}function D1(S,C,d){return Math.floor(Math.floor(S/d)/C)}function R1(S,C,d,Q1){let O1=S.updateRanges;if(O1.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,C.width,C.height,d,Q1,C.data);else{O1.sort((c1,b)=>c1.start-b.start);let F1=0;for(let c1=1;c1<O1.length;c1++){let b=O1[F1],J1=O1[c1],W1=b.start+b.count,N1=D1(J1.start,C.width,4),P1=D1(b.start,C.width,4);if(J1.start<=W1+1&&N1===P1&&D1(J1.start+J1.count-1,C.width,4)===N1)b.count=Math.max(b.count,J1.start+J1.count-b.start);else++F1,O1[F1]=J1}O1.length=F1+1;let t=$.getParameter(J.UNPACK_ROW_LENGTH),Z1=$.getParameter(J.UNPACK_SKIP_PIXELS),M1=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,C.width);for(let c1=0,b=O1.length;c1<b;c1++){let J1=O1[c1],W1=Math.floor(J1.start/4),N1=Math.ceil(J1.count/4),P1=W1%C.width,_1=Math.floor(W1/C.width),b1=N1,V1=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,P1),$.pixelStorei(J.UNPACK_SKIP_ROWS,_1),$.texSubImage2D(J.TEXTURE_2D,0,P1,_1,b1,1,d,Q1,C.data)}S.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,t),$.pixelStorei(J.UNPACK_SKIP_PIXELS,Z1),$.pixelStorei(J.UNPACK_SKIP_ROWS,M1)}}function j1(S,C,d){let Q1=J.TEXTURE_2D;if(C.isDataArrayTexture||C.isCompressedArrayTexture)Q1=J.TEXTURE_2D_ARRAY;if(C.isData3DTexture)Q1=J.TEXTURE_3D;let $1=K1(S,C),O1=C.source;$.bindTexture(Q1,S.__webglTexture,J.TEXTURE0+d);let F1=K.get(O1);if(O1.version!==F1.__version||$1===!0){if($.activeTexture(J.TEXTURE0+d),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let V1=M0.getPrimaries(M0.workingColorSpace),X0=C.colorSpace===y7?null:M0.getPrimaries(C.colorSpace),d1=C.colorSpace===y7||V1===X0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,C.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,d1)}$.pixelStorei(J.UNPACK_ALIGNMENT,C.unpackAlignment);let Z1=I(C.image,!1,Q.maxTextureSize);Z1=s1(C,Z1);let M1=W.convert(C.format,C.colorSpace),c1=W.convert(C.type),b=z(C.internalFormat,M1,c1,C.normalized,C.colorSpace,C.isVideoTexture);O0(Q1,C);let J1,W1=C.mipmaps,N1=C.isVideoTexture!==!0,P1=F1.__version===void 0||$1===!0,_1=O1.dataReady,b1=L(C,Z1);if(C.isDepthTexture){if(b=q(C.format===x8,C.type),P1)if(N1)$.texStorage2D(J.TEXTURE_2D,1,b,Z1.width,Z1.height);else $.texImage2D(J.TEXTURE_2D,0,b,Z1.width,Z1.height,0,M1,c1,null)}else if(C.isDataTexture)if(W1.length>0){if(N1&&P1)$.texStorage2D(J.TEXTURE_2D,b1,b,W1[0].width,W1[0].height);for(let V1=0,X0=W1.length;V1<X0;V1++)if(J1=W1[V1],N1){if(_1)$.texSubImage2D(J.TEXTURE_2D,V1,0,0,J1.width,J1.height,M1,c1,J1.data)}else $.texImage2D(J.TEXTURE_2D,V1,b,J1.width,J1.height,0,M1,c1,J1.data);C.generateMipmaps=!1}else if(N1){if(P1)$.texStorage2D(J.TEXTURE_2D,b1,b,Z1.width,Z1.height);if(_1)R1(C,Z1,M1,c1)}else $.texImage2D(J.TEXTURE_2D,0,b,Z1.width,Z1.height,0,M1,c1,Z1.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){if(N1&&P1)$.texStorage3D(J.TEXTURE_2D_ARRAY,b1,b,W1[0].width,W1[0].height,Z1.depth);for(let V1=0,X0=W1.length;V1<X0;V1++)if(J1=W1[V1],C.format!==y8)if(M1!==null)if(N1){if(_1)if(C.layerUpdates.size>0){let d1=jK(J1.width,J1.height,C.format,C.type);for(let A1 of C.layerUpdates){let H0=J1.data.subarray(A1*d1/J1.data.BYTES_PER_ELEMENT,(A1+1)*d1/J1.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,V1,0,0,A1,J1.width,J1.height,1,M1,H0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,V1,0,0,0,J1.width,J1.height,Z1.depth,M1,J1.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,V1,b,J1.width,J1.height,Z1.depth,0,J1.data,0,0);else e1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N1){if(_1)$.texSubImage3D(J.TEXTURE_2D_ARRAY,V1,0,0,0,J1.width,J1.height,Z1.depth,M1,c1,J1.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,V1,b,J1.width,J1.height,Z1.depth,0,M1,c1,J1.data);if(C.layerUpdates.size>0)C.clearLayerUpdates()}else{if(N1&&P1)$.texStorage2D(J.TEXTURE_2D,b1,b,W1[0].width,W1[0].height);for(let V1=0,X0=W1.length;V1<X0;V1++)if(J1=W1[V1],C.format!==y8)if(M1!==null)if(N1){if(_1)$.compressedTexSubImage2D(J.TEXTURE_2D,V1,0,0,J1.width,J1.height,M1,J1.data)}else $.compressedTexImage2D(J.TEXTURE_2D,V1,b,J1.width,J1.height,0,J1.data);else e1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N1){if(_1)$.texSubImage2D(J.TEXTURE_2D,V1,0,0,J1.width,J1.height,M1,c1,J1.data)}else $.texImage2D(J.TEXTURE_2D,V1,b,J1.width,J1.height,0,M1,c1,J1.data)}else if(C.isDataArrayTexture)if(N1){if(P1)$.texStorage3D(J.TEXTURE_2D_ARRAY,b1,b,Z1.width,Z1.height,Z1.depth);if(_1)if(C.layerUpdates.size>0){let V1=jK(Z1.width,Z1.height,C.format,C.type);for(let X0 of C.layerUpdates){let d1=Z1.data.subarray(X0*V1/Z1.data.BYTES_PER_ELEMENT,(X0+1)*V1/Z1.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,X0,Z1.width,Z1.height,1,M1,c1,d1)}C.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,Z1.width,Z1.height,Z1.depth,M1,c1,Z1.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,b,Z1.width,Z1.height,Z1.depth,0,M1,c1,Z1.data);else if(C.isData3DTexture)if(N1){if(P1)$.texStorage3D(J.TEXTURE_3D,b1,b,Z1.width,Z1.height,Z1.depth);if(_1)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,Z1.width,Z1.height,Z1.depth,M1,c1,Z1.data)}else $.texImage3D(J.TEXTURE_3D,0,b,Z1.width,Z1.height,Z1.depth,0,M1,c1,Z1.data);else if(C.isFramebufferTexture){if(P1)if(N1)$.texStorage2D(J.TEXTURE_2D,b1,b,Z1.width,Z1.height);else{let{width:V1,height:X0}=Z1;for(let d1=0;d1<b1;d1++)$.texImage2D(J.TEXTURE_2D,d1,b,V1,X0,0,M1,c1,null),V1>>=1,X0>>=1}}else if(C.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let V1=J.canvas;if(V1.getAttribute("content")!=="drawable")V1.setAttribute("content","drawable");if(!Z1.hasAttribute("drawable"))Z1.setAttribute("drawable","");if(Z1.parentNode!==V1){V1.appendChild(Z1),E.add(C),V1.onpaint=(H0)=>{let y0=H0.changedElements;for(let z6 of E)if(y0.includes(z6.image))z6.needsUpdate=!0},V1.requestPaint();return}let X0;try{X0=V1.getElementImageDefaultSize(Z1)}catch(H0){if(H0.name!=="InvalidStateError")throw H0;V1.requestPaint();return}let d1=Math.ceil(X0.width),A1=Math.ceil(X0.height);if(d1===0||A1===0)return;if(P1||S.__width!==d1||S.__height!==A1)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,d1,A1,0,J.RGBA,J.UNSIGNED_BYTE,null),S.__width=d1,S.__height=A1;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,Z1,{width:d1,height:A1}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(W1.length>0){if(N1&&P1){let V1=i0(W1[0]);$.texStorage2D(J.TEXTURE_2D,b1,b,V1.width,V1.height)}for(let V1=0,X0=W1.length;V1<X0;V1++)if(J1=W1[V1],N1){if(_1)$.texSubImage2D(J.TEXTURE_2D,V1,0,0,M1,c1,J1)}else $.texImage2D(J.TEXTURE_2D,V1,b,M1,c1,J1);C.generateMipmaps=!1}else if(N1){if(P1){let V1=i0(Z1);$.texStorage2D(J.TEXTURE_2D,b1,b,V1.width,V1.height)}if(_1)$.texSubImage2D(J.TEXTURE_2D,0,0,0,M1,c1,Z1)}else $.texImage2D(J.TEXTURE_2D,0,b,M1,c1,Z1);if(B(C)&&C.mipmapsAutoUpdate===!0)V(Q1);if(F1.__version=O1.version,C.onUpdate)C.onUpdate(C)}S.__version=C.version}function x1(S,C,d){if(C.image.length!==6)return;let Q1=K1(S,C),$1=C.source;$.bindTexture(J.TEXTURE_CUBE_MAP,S.__webglTexture,J.TEXTURE0+d);let O1=K.get($1);if($1.version!==O1.__version||Q1===!0){$.activeTexture(J.TEXTURE0+d);let F1=M0.getPrimaries(M0.workingColorSpace),t=C.colorSpace===y7?null:M0.getPrimaries(C.colorSpace),Z1=C.colorSpace===y7||F1===t?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,C.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,C.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z1);let M1=C.isCompressedTexture||C.image[0].isCompressedTexture,c1=C.image[0]&&C.image[0].isDataTexture,b=[];for(let A1=0;A1<6;A1++){if(!M1&&!c1)b[A1]=I(C.image[A1],!0,Q.maxCubemapSize);else b[A1]=c1?C.image[A1].image:C.image[A1];b[A1]=s1(C,b[A1])}let J1=b[0],W1=W.convert(C.format,C.colorSpace),N1=W.convert(C.type),P1=z(C.internalFormat,W1,N1,C.normalized,C.colorSpace),_1=C.isVideoTexture!==!0,b1=O1.__version===void 0||Q1===!0,V1=$1.dataReady,X0=L(C,J1);O0(J.TEXTURE_CUBE_MAP,C);let d1;if(C.isDepthTexture){if(P1=q(C.format===x8,C.type),b1)if(_1)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,P1,J1.width,J1.height);else for(let A1=0;A1<6;A1++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,0,P1,J1.width,J1.height,0,W1,N1,null)}else if(M1){if(_1&&b1)$.texStorage2D(J.TEXTURE_CUBE_MAP,X0,P1,J1.width,J1.height);for(let A1=0;A1<6;A1++){d1=b[A1].mipmaps;for(let H0=0;H0<d1.length;H0++){let y0=d1[H0];if(C.format!==y8)if(W1!==null)if(_1){if(V1)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0,0,0,y0.width,y0.height,W1,y0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0,P1,y0.width,y0.height,0,y0.data);else e1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(_1){if(V1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0,0,0,y0.width,y0.height,W1,N1,y0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0,P1,y0.width,y0.height,0,W1,N1,y0.data)}}}else{if(d1=C.mipmaps,_1&&b1){if(d1.length>0)X0++;let A1=i0(b[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,X0,P1,A1.width,A1.height)}for(let A1=0;A1<6;A1++)if(c1){if(_1){if(V1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,0,0,0,b[A1].width,b[A1].height,W1,N1,b[A1].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,0,P1,b[A1].width,b[A1].height,0,W1,N1,b[A1].data);for(let H0=0;H0<d1.length;H0++){let z6=d1[H0].image[A1].image;if(_1){if(V1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0+1,0,0,z6.width,z6.height,W1,N1,z6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0+1,P1,z6.width,z6.height,0,W1,N1,z6.data)}}else{if(_1){if(V1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,0,0,0,W1,N1,b[A1])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,0,P1,W1,N1,b[A1]);for(let H0=0;H0<d1.length;H0++){let y0=d1[H0];if(_1){if(V1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0+1,0,0,W1,N1,y0.image[A1])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+A1,H0+1,P1,W1,N1,y0.image[A1])}}}if(B(C)&&C.mipmapsAutoUpdate===!0)V(J.TEXTURE_CUBE_MAP);if(O1.__version=$1.version,C.onUpdate)C.onUpdate(C)}S.__version=C.version}function m1(S,C,d,Q1,$1,O1){let F1=W.convert(d.format,d.colorSpace),t=W.convert(d.type),Z1=z(d.internalFormat,F1,t,d.normalized,d.colorSpace),M1=K.get(C),c1=K.get(d);if(c1.__renderTarget=C,!M1.__hasExternalTextures){let b=Math.max(1,C.width>>O1),J1=Math.max(1,C.height>>O1);if($1===J.TEXTURE_3D||$1===J.TEXTURE_2D_ARRAY)$.texImage3D($1,O1,Z1,b,J1,C.depth,0,F1,t,null);else $.texImage2D($1,O1,Z1,b,J1,0,F1,t,null)}if($.bindFramebuffer(J.FRAMEBUFFER,S),V0(C))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q1,$1,c1.__webglTexture,0,z1(C));else if($1===J.TEXTURE_2D||$1>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&$1<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q1,$1,c1.__webglTexture,O1);$.bindFramebuffer(J.FRAMEBUFFER,null)}function l1(S,C,d){if(J.bindRenderbuffer(J.RENDERBUFFER,S),C.depthBuffer){let Q1=C.depthTexture,$1=Q1&&Q1.isDepthTexture?Q1.type:null,O1=q(C.stencilBuffer,$1),F1=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(V0(C))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,z1(C),O1,C.width,C.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,z1(C),O1,C.width,C.height);else J.renderbufferStorage(J.RENDERBUFFER,O1,C.width,C.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,F1,J.RENDERBUFFER,S)}else{let Q1=C.textures;for(let $1=0;$1<Q1.length;$1++){let O1=Q1[$1],F1=W.convert(O1.format,O1.colorSpace),t=W.convert(O1.type),Z1=z(O1.internalFormat,F1,t,O1.normalized,O1.colorSpace);if(V0(C))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,z1(C),Z1,C.width,C.height);else if(d)J.renderbufferStorageMultisample(J.RENDERBUFFER,z1(C),Z1,C.width,C.height);else J.renderbufferStorage(J.RENDERBUFFER,Z1,C.width,C.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function Z0(S,C,d){let Q1=C.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,S),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $1=K.get(C.depthTexture);$1.__renderTarget=C;let O1=Q1?C.depthTexture.image[0]:C.depthTexture.image;if(!$1.__webglTexture||O1.width!==C.width||O1.height!==C.height)O1.width=C.width,O1.height=C.height,C.depthTexture.needsUpdate=!0;if(Q1)L1(C.depthTexture,0);else T1(C.depthTexture,0);let F1=$1.__webglTexture,t=z1(C),Z1=Q1?J.TEXTURE_CUBE_MAP_POSITIVE_X+d:J.TEXTURE_2D,M1=C.depthTexture.format===x8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(C.depthTexture.format===f7)if(V0(C))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,M1,Z1,F1,0,t);else J.framebufferTexture2D(J.FRAMEBUFFER,M1,Z1,F1,0);else if(C.depthTexture.format===x8)if(V0(C))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,M1,Z1,F1,0,t);else J.framebufferTexture2D(J.FRAMEBUFFER,M1,Z1,F1,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function E0(S){let C=K.get(S),d=S.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==S.depthTexture){let Q1=S.depthTexture;if(C.__depthDisposeCallback)C.__depthDisposeCallback();if(Q1){let $1=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Q1.removeEventListener("dispose",$1)};Q1.addEventListener("dispose",$1),C.__depthDisposeCallback=$1}C.__boundDepthTexture=Q1}if(S.depthTexture&&!C.__autoAllocateDepthBuffer)if(d)for(let Q1=0;Q1<6;Q1++)Z0(C.__webglFramebuffer[Q1],S,Q1);else if(S.texture.mipmaps.length>0)Z0(C.__webglFramebuffer[0],S,0);else Z0(C.__webglFramebuffer,S,0);else if(d){C.__webglDepthbuffer=[];for(let Q1=0;Q1<6;Q1++)if($.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer[Q1]),C.__webglDepthbuffer[Q1]===void 0)C.__webglDepthbuffer[Q1]=J.createRenderbuffer(),l1(C.__webglDepthbuffer[Q1],S,!1);else{let $1=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,O1=C.__webglDepthbuffer[Q1];J.bindRenderbuffer(J.RENDERBUFFER,O1),J.framebufferRenderbuffer(J.FRAMEBUFFER,$1,J.RENDERBUFFER,O1)}}else{if(S.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer);if(C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=J.createRenderbuffer(),l1(C.__webglDepthbuffer,S,!1);else{let $1=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,O1=C.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,O1),J.framebufferRenderbuffer(J.FRAMEBUFFER,$1,J.RENDERBUFFER,O1)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function B0(S,C,d){let Q1=K.get(S);if(C!==void 0)m1(Q1.__webglFramebuffer,S,S.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(d!==void 0)E0(S)}function m(S){let C=S.texture,d=K.get(S),Q1=K.get(C);S.addEventListener("dispose",j),A(S);let $1=S.textures,O1=S.isWebGLCubeRenderTarget===!0,F1=$1.length>1;if(!F1){if(Q1.__webglTexture===void 0)Q1.__webglTexture=J.createTexture();Q1.__version=C.version,H.memory.textures++}if(O1){d.__webglFramebuffer=[];for(let t=0;t<6;t++)if(C.mipmaps.length>0){d.__webglFramebuffer[t]=[];for(let Z1=0;Z1<C.mipmaps.length;Z1++)d.__webglFramebuffer[t][Z1]=J.createFramebuffer()}else d.__webglFramebuffer[t]=J.createFramebuffer()}else{if(C.mipmaps.length>0){d.__webglFramebuffer=[];for(let t=0;t<C.mipmaps.length;t++)d.__webglFramebuffer[t]=J.createFramebuffer()}else d.__webglFramebuffer=J.createFramebuffer();if(F1)for(let t=0,Z1=$1.length;t<Z1;t++){let M1=K.get($1[t]);if(M1.__webglTexture===void 0)M1.__webglTexture=J.createTexture(),H.memory.textures++}if(S.samples>0&&V0(S)===!1){d.__webglMultisampledFramebuffer=J.createFramebuffer(),d.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,d.__webglMultisampledFramebuffer);for(let t=0;t<$1.length;t++){let Z1=$1[t];d.__webglColorRenderbuffer[t]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,d.__webglColorRenderbuffer[t]);let M1=W.convert(Z1.format,Z1.colorSpace),c1=W.convert(Z1.type),b=z(Z1.internalFormat,M1,c1,Z1.normalized,Z1.colorSpace,S.isXRRenderTarget===!0),J1=z1(S);J.renderbufferStorageMultisample(J.RENDERBUFFER,J1,b,S.width,S.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+t,J.RENDERBUFFER,d.__webglColorRenderbuffer[t])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),S.depthBuffer)d.__webglDepthRenderbuffer=J.createRenderbuffer(),l1(d.__webglDepthRenderbuffer,S,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(O1){$.bindTexture(J.TEXTURE_CUBE_MAP,Q1.__webglTexture),O0(J.TEXTURE_CUBE_MAP,C);for(let t=0;t<6;t++)if(C.mipmaps.length>0)for(let Z1=0;Z1<C.mipmaps.length;Z1++)m1(d.__webglFramebuffer[t][Z1],S,C,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+t,Z1);else m1(d.__webglFramebuffer[t],S,C,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0);if(B(C))V(J.TEXTURE_CUBE_MAP);else if(C.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,C.mipmaps.length-1);$.unbindTexture()}else if(F1){for(let t=0,Z1=$1.length;t<Z1;t++){let M1=$1[t],c1=K.get(M1),b=J.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)b=S.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(b,c1.__webglTexture),O0(b,M1),m1(d.__webglFramebuffer,S,M1,J.COLOR_ATTACHMENT0+t,b,0),B(M1))V(b)}$.unbindTexture()}else{let t=J.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)t=S.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(t,Q1.__webglTexture),O0(t,C),C.mipmaps.length>0)for(let Z1=0;Z1<C.mipmaps.length;Z1++)m1(d.__webglFramebuffer[Z1],S,C,J.COLOR_ATTACHMENT0,t,Z1);else m1(d.__webglFramebuffer,S,C,J.COLOR_ATTACHMENT0,t,0);if(B(C))V(t);else if(C.mipmaps.length>0)J.texParameteri(t,J.TEXTURE_MAX_LEVEL,C.mipmaps.length-1);$.unbindTexture()}if(S.depthBuffer)E0(S)}function u0(S){let C=S.textures;for(let d=0,Q1=C.length;d<Q1;d++){let $1=C[d];if(B($1)&&$1.mipmapsAutoUpdate===!0){let O1=k(S),F1=K.get($1).__webglTexture;$.bindTexture(O1,F1),V(O1),$.unbindTexture()}}}let W0=[];function b0(S){if(S.samples>0){if(V0(S)===!1){let{textures:C,width:d,height:Q1}=S,$1=J.COLOR_BUFFER_BIT,O1=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F1=K.get(S),t=C.length>1;if(t)for(let M1=0;M1<C.length;M1++)$.bindFramebuffer(J.FRAMEBUFFER,F1.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M1,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,F1.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+M1,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,F1.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,F1.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,F1.__webglFramebuffer);for(let M1=0;M1<C.length;M1++){if(S.resolveDepthBuffer){if(S.depthBuffer)$1|=J.DEPTH_BUFFER_BIT;if(S.stencilBuffer&&S.resolveStencilBuffer)$1|=J.STENCIL_BUFFER_BIT}if(t){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,F1.__webglColorRenderbuffer[M1]);let c1=K.get(C[M1]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,c1,0)}if(J.blitFramebuffer(0,0,d,Q1,0,0,d,Q1,$1,J.NEAREST),X===!0){if(W0.length=0,W0.push(J.COLOR_ATTACHMENT0+M1),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1)W0.push(O1);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,W0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),t)for(let M1=0;M1<C.length;M1++){$.bindFramebuffer(J.FRAMEBUFFER,F1.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+M1,J.RENDERBUFFER,F1.__webglColorRenderbuffer[M1]);let c1=K.get(C[M1]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,F1.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+M1,J.TEXTURE_2D,c1,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,F1.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&X){let C=S.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[C])}}}function z1(S){return Math.min(Q.maxSamples,S.samples)}function V0(S){let C=K.get(S);return S.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function o1(S){let C=H.render.frame;if(G.get(S)!==C)G.set(S,C),S.update()}function s1(S,C){let{colorSpace:d,format:Q1,type:$1}=S;if(S.isCompressedTexture===!0||S.isVideoTexture===!0)return C;if(d!==r$&&d!==y7)if(M0.getTransfer(d)===S0){if(Q1!==y8||$1!==H8)e1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t1("WebGLTextures: Unsupported texture color space:",d);return C}function i0(S){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement)U.width=S.naturalWidth||S.width,U.height=S.naturalHeight||S.height;else if(typeof VideoFrame<"u"&&S instanceof VideoFrame)U.width=S.displayWidth,U.height=S.displayHeight;else U.width=S.width,U.height=S.height;return U}this.allocateTextureUnit=r,this.resetTextureUnits=i,this.getTextureUnits=e,this.setTextureUnits=G1,this.setTexture2D=T1,this.setTexture2DArray=C1,this.setTexture3D=y1,this.setTextureCube=L1,this.rebindTextures=B0,this.setupRenderTarget=m,this.updateRenderTargetMipmap=u0,this.updateMultisampleRenderTarget=b0,this.setupDepthRenderbuffer=E0,this.setupFrameBufferTexture=m1,this.useMultisampledRTT=V0,this.dispose=h}function XO(J,Z){function $(K,Q=y7){let W,H=M0.getTransfer(Q);if(K===H8)return J.UNSIGNED_BYTE;if(K===O$)return J.UNSIGNED_SHORT_4_4_4_4;if(K===R$)return J.UNSIGNED_SHORT_5_5_5_1;if(K===MH)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===LH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===RH)return J.BYTE;if(K===qH)return J.SHORT;if(K===q5)return J.UNSIGNED_SHORT;if(K===D$)return J.INT;if(K===X7)return J.UNSIGNED_INT;if(K===n6)return J.FLOAT;if(K===M8)return J.HALF_FLOAT;if(K===VH)return J.ALPHA;if(K===IH)return J.RGB;if(K===y8)return J.RGBA;if(K===f7)return J.DEPTH_COMPONENT;if(K===x8)return J.DEPTH_STENCIL;if(K===BH)return J.RED;if(K===q$)return J.RED_INTEGER;if(K===v7)return J.RG;if(K===M$)return J.RG_INTEGER;if(K===L$)return J.RGBA_INTEGER;if(K===PJ||K===AJ||K===TJ||K===wJ)if(H===S0)if(W=Z.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(K===PJ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===AJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===TJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===wJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Z.get("WEBGL_compressed_texture_s3tc"),W!==null){if(K===PJ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===AJ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===TJ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===wJ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===V$||K===I$||K===B$||K===z$)if(W=Z.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(K===V$)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===I$)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===B$)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===z$)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===k$||K===C$||K===_$||K===P$||K===A$||K===SJ||K===T$)if(W=Z.get("WEBGL_compressed_texture_etc"),W!==null){if(K===k$||K===C$)return H===S0?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(K===_$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(K===P$)return W.COMPRESSED_R11_EAC;if(K===A$)return W.COMPRESSED_SIGNED_R11_EAC;if(K===SJ)return W.COMPRESSED_RG11_EAC;if(K===T$)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===w$||K===S$||K===j$||K===f$||K===v$||K===y$||K===x$||K===b$||K===h$||K===g$||K===p$||K===m$||K===u$||K===l$)if(W=Z.get("WEBGL_compressed_texture_astc"),W!==null){if(K===w$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===S$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===j$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===f$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===v$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===y$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===x$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===b$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===h$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===g$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===p$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===m$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===u$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===l$)return H===S0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===d$||K===c$||K===n$)if(W=Z.get("EXT_texture_compression_bptc"),W!==null){if(K===d$)return H===S0?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===c$)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===n$)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===s$||K===i$||K===jJ||K===o$)if(W=Z.get("EXT_texture_compression_rgtc"),W!==null){if(K===s$)return W.COMPRESSED_RED_RGTC1_EXT;if(K===i$)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===jJ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===o$)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===j7)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var UO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GO=`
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

}`;class SY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z){if(this.texture===null){let $=new uJ(J.texture);if(J.depthNear!==Z.depthNear||J.depthFar!==Z.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,$=new U8({vertexShader:UO,fragmentShader:GO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new c0(new r0(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jY extends b8{constructor(J,Z){super();let $=this,K=null,Q=1,W=null,H="local-floor",Y=1,X=null,U=null,G=null,E=null,N=null,F=null,R=typeof XRWebGLBinding<"u",M=new SY,O={},D=Z.getContextAttributes(),I=null,B=null,V=[],k=[],z=new U1,q=null,L=null,A=new V6;A.viewport=new f0;let w=new V6;w.viewport=new f0;let T=[A,w],j=new TK,y=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(r){let Y1=V[r];if(Y1===void 0)Y1=new I5,V[r]=Y1;return Y1.getTargetRaySpace()},this.getControllerGrip=function(r){let Y1=V[r];if(Y1===void 0)Y1=new I5,V[r]=Y1;return Y1.getGripSpace()},this.getHand=function(r){let Y1=V[r];if(Y1===void 0)Y1=new I5,V[r]=Y1;return Y1.getHandSpace()};function h(r){let Y1=k.indexOf(r.inputSource);if(Y1===-1)return;let T1=V[Y1];if(T1!==void 0)T1.update(r.inputSource,r.frame,X||W),T1.dispatchEvent({type:r.type,data:r.inputSource})}function o(){K.removeEventListener("select",h),K.removeEventListener("selectstart",h),K.removeEventListener("selectend",h),K.removeEventListener("squeeze",h),K.removeEventListener("squeezestart",h),K.removeEventListener("squeezeend",h),K.removeEventListener("end",o),K.removeEventListener("inputsourceschange",f);for(let r=0;r<V.length;r++){let Y1=k[r];if(Y1===null)continue;k[r]=null,V[r].disconnect(Y1)}y=null,x=null,M.reset();for(let r in O)delete O[r];if(J.setRenderTarget(I),N=null,E=null,G=null,K=null,B=null,G1.stop(),$.isPresenting=!1,J.setPixelRatio(q),J.setSize(z.width,z.height,!1),L!==null){let r=L.camera;r.fov=L.fov,r.zoom=L.zoom,r.updateProjectionMatrix(),L=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(r){if(Q=r,$.isPresenting===!0)e1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(r){if(H=r,$.isPresenting===!0)e1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||W},this.setReferenceSpace=function(r){X=r},this.getBaseLayer=function(){return E!==null?E:N},this.getBinding=function(){if(G===null&&R)G=new XRWebGLBinding(K,Z);return G},this.getFrame=function(){return F},this.getSession=function(){return K},this.setSession=async function(r){if(K=r,K!==null){if(I=J.getRenderTarget(),K.addEventListener("select",h),K.addEventListener("selectstart",h),K.addEventListener("selectend",h),K.addEventListener("squeeze",h),K.addEventListener("squeezestart",h),K.addEventListener("squeezeend",h),K.addEventListener("end",o),K.addEventListener("inputsourceschange",f),D.xrCompatible!==!0)await Z.makeXRCompatible();if(q=J.getPixelRatio(),J.getSize(z),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let T1={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:Q};N=new XRWebGLLayer(K,Z,T1),K.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),B=new s6(N.framebufferWidth,N.framebufferHeight,{format:y8,type:H8,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let T1=null,C1=null,y1=null;if(D.depth)y1=D.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,T1=D.stencil?x8:f7,C1=D.stencil?j7:X7;let L1={colorFormat:Z.RGBA8,depthFormat:y1,scaleFactor:Q};G=this.getBinding(),E=G.createProjectionLayer(L1),K.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),B=new s6(E.textureWidth,E.textureHeight,{format:y8,type:H8,depthTexture:new G7(E.textureWidth,E.textureHeight,C1,void 0,void 0,void 0,void 0,void 0,void 0,T1),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(Y),X=null,W=await K.requestReferenceSpace(H),G1.setContext(K),G1.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function f(r){for(let Y1=0;Y1<r.removed.length;Y1++){let T1=r.removed[Y1],C1=k.indexOf(T1);if(C1>=0)k[C1]=null,V[C1].disconnect(T1)}for(let Y1=0;Y1<r.added.length;Y1++){let T1=r.added[Y1],C1=k.indexOf(T1);if(C1===-1){for(let L1=0;L1<V.length;L1++)if(L1>=k.length){k.push(T1),C1=L1;break}else if(k[L1]===null){k[L1]=T1,C1=L1;break}if(C1===-1)break}let y1=V[C1];if(y1)y1.connect(T1)}}function l(r,Y1){if(Y1===null)r.matrixWorld.copy(r.matrix);else r.matrixWorld.multiplyMatrices(Y1.matrixWorld,r.matrix);r.matrixWorldInverse.copy(r.matrixWorld).invert()}this.updateCamera=function(r){if(K===null)return;let{near:Y1,far:T1}=r;if(M.texture!==null){if(M.depthNear>0)Y1=M.depthNear;if(M.depthFar>0)T1=M.depthFar}if(j.near=w.near=A.near=Y1,j.far=w.far=A.far=T1,y!==j.near||x!==j.far)K.updateRenderState({depthNear:j.near,depthFar:j.far}),y=j.near,x=j.far;j.layers.mask=r.layers.mask|6,A.layers.mask=j.layers.mask&-5,w.layers.mask=j.layers.mask&-3;let C1=r.parent,y1=j.cameras;l(j,C1);for(let L1=0;L1<y1.length;L1++)l(y1[L1],C1);if(j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&r.isPerspectiveCamera)L={camera:r,fov:r.fov,zoom:r.zoom};u(r,j,C1)};function u(r,Y1,T1){if(T1===null)r.matrix.copy(Y1.matrixWorld);else r.matrix.copy(T1.matrixWorld),r.matrix.invert(),r.matrix.multiply(Y1.matrixWorld);if(r.matrix.decompose(r.position,r.quaternion,r.scale),r.updateMatrixWorld(!0),r.projectionMatrix.copy(Y1.projectionMatrix),r.projectionMatrixInverse.copy(Y1.projectionMatrixInverse),r.isPerspectiveCamera)r.fov=k9*2*Math.atan(1/r.projectionMatrix.elements[5]),r.zoom=1}this.getCamera=function(){return j},this.getFoveation=function(){if(E===null&&N===null)return;return Y},this.setFoveation=function(r){if(Y=r,E!==null)E.fixedFoveation=r;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=r},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(j)},this.getCameraTexture=function(r){return O[r]};let i=null;function e(r,Y1){if(U=Y1.getViewerPose(X||W),F=Y1,U!==null){let T1=U.views;if(N!==null)J.setRenderTargetFramebuffer(B,N.framebuffer),J.setRenderTarget(B);let C1=!1;if(T1.length!==j.cameras.length)j.cameras.length=0,C1=!0;for(let i1=0;i1<T1.length;i1++){let p1=T1[i1],O0=null;if(N!==null)O0=N.getViewport(p1);else{let D1=G.getViewSubImage(E,p1);if(O0=D1.viewport,i1===0)J.setRenderTargetTextures(B,D1.colorTexture,D1.depthStencilTexture),J.setRenderTarget(B)}let K1=T[i1];if(K1===void 0)K1=new V6,K1.layers.enable(i1),K1.viewport=new f0,T[i1]=K1;if(K1.matrix.fromArray(p1.transform.matrix),K1.matrix.decompose(K1.position,K1.quaternion,K1.scale),K1.projectionMatrix.fromArray(p1.projectionMatrix),K1.projectionMatrixInverse.copy(K1.projectionMatrix).invert(),K1.viewport.set(O0.x,O0.y,O0.width,O0.height),i1===0)j.matrix.copy(K1.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale);if(C1===!0)j.cameras.push(K1)}let y1=K.enabledFeatures;if(y1&&y1.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&R){G=$.getBinding();let i1=G.getDepthInformation(T1[0]);if(i1&&i1.isValid&&i1.texture)M.init(i1,K.renderState)}if(y1&&y1.includes("camera-access")&&R){J.state.unbindTexture(),G=$.getBinding();for(let i1=0;i1<T1.length;i1++){let p1=T1[i1].camera;if(p1){let O0=O[p1];if(!O0)O0=new uJ,O[p1]=O0;let K1=G.getCameraImage(p1);O0.sourceTexture=K1}}}}for(let T1=0;T1<V.length;T1++){let C1=k[T1],y1=V[T1];if(C1!==null&&y1!==void 0)y1.update(C1,Y1,X||W)}if(i)i(r,Y1);if(Y1.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Y1});F=null}let G1=new OY;G1.setAnimationLoop(e),this.setAnimationLoop=function(r){i=r},this.dispose=function(){}}}var EO=new P0,fY=new Q0;fY.set(-1,0,0,0,1,0,0,0,1);function NO(J,Z){function $(O,D){if(O.matrixAutoUpdate===!0)O.updateMatrix();D.value.copy(O.matrix)}function K(O,D){if(D.color.getRGB(O.fogColor.value,OK(J)),D.isFog)O.fogNear.value=D.near,O.fogFar.value=D.far;else if(D.isFogExp2)O.fogDensity.value=D.density}function Q(O,D,I,B,V){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)W(O,D);else if(D.isMeshLambertMaterial){if(W(O,D),D.envMap)O.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)W(O,D),E(O,D);else if(D.isMeshPhongMaterial){if(W(O,D),G(O,D),D.envMap)O.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(W(O,D),N(O,D),D.isMeshPhysicalMaterial)F(O,D,V)}else if(D.isMeshMatcapMaterial)W(O,D),R(O,D);else if(D.isMeshDepthMaterial)W(O,D);else if(D.isMeshDistanceMaterial)W(O,D),M(O,D);else if(D.isMeshNormalMaterial)W(O,D);else if(D.isLineBasicMaterial){if(H(O,D),D.isLineDashedMaterial)Y(O,D)}else if(D.isPointsMaterial)X(O,D,I,B);else if(D.isSpriteMaterial)U(O,D);else if(D.isShadowMaterial)O.color.value.copy(D.color),O.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(O,D){if(O.opacity.value=D.opacity,D.color)O.diffuse.value.copy(D.color);if(D.emissive)O.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)O.map.value=D.map,$(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,$(D.alphaMap,O.alphaMapTransform);if(D.bumpMap){if(O.bumpMap.value=D.bumpMap,$(D.bumpMap,O.bumpMapTransform),O.bumpScale.value=D.bumpScale,D.side===X6)O.bumpScale.value*=-1}if(D.normalMap){if(O.normalMap.value=D.normalMap,$(D.normalMap,O.normalMapTransform),O.normalScale.value.copy(D.normalScale),D.side===X6)O.normalScale.value.negate()}if(D.displacementMap)O.displacementMap.value=D.displacementMap,$(D.displacementMap,O.displacementMapTransform),O.displacementScale.value=D.displacementScale,O.displacementBias.value=D.displacementBias;if(D.emissiveMap)O.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,O.emissiveMapTransform);if(D.specularMap)O.specularMap.value=D.specularMap,$(D.specularMap,O.specularMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest;let I=Z.get(D),B=I.envMap,V=I.envMapRotation;if(B){if(O.envMap.value=B,O.envMapRotation.value.setFromMatrix4(EO.makeRotationFromEuler(V)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(fY);O.reflectivity.value=D.reflectivity,O.ior.value=D.ior,O.refractionRatio.value=D.refractionRatio}if(D.lightMap)O.lightMap.value=D.lightMap,O.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,O.lightMapTransform);if(D.aoMap)O.aoMap.value=D.aoMap,O.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,O.aoMapTransform)}function H(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,D.map)O.map.value=D.map,$(D.map,O.mapTransform)}function Y(O,D){O.dashSize.value=D.dashSize,O.totalSize.value=D.dashSize+D.gapSize,O.scale.value=D.scale}function X(O,D,I,B){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.size.value=D.size*I,O.scale.value=B*0.5,D.map)O.map.value=D.map,$(D.map,O.uvTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,$(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function U(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.rotation.value=D.rotation,D.map)O.map.value=D.map,$(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,$(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function G(O,D){O.specular.value.copy(D.specular),O.shininess.value=Math.max(D.shininess,0.0001)}function E(O,D){if(D.gradientMap)O.gradientMap.value=D.gradientMap}function N(O,D){if(O.metalness.value=D.metalness,D.metalnessMap)O.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=D.roughness,D.roughnessMap)O.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,O.roughnessMapTransform);if(D.envMap)O.envMapIntensity.value=D.envMapIntensity}function F(O,D,I){if(O.ior.value=D.ior,D.diffuseRoughness>0){if(O.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)O.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(D.sheen>0){if(O.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),O.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)O.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,O.sheenColorMapTransform);if(D.sheenRoughnessMap)O.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(O.clearcoat.value=D.clearcoat,O.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)O.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,O.clearcoatMapTransform);if(D.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(O.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===X6)O.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)O.dispersion.value=D.dispersion;if(D.retroreflectivity>0)O.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(O.iridescence.value=D.iridescence,O.iridescenceIOR.value=D.iridescenceIOR,O.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)O.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,O.iridescenceMapTransform);if(D.iridescenceThicknessMap)O.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(D.transmission>0){if(O.transmission.value=D.transmission,O.transmissionSamplerMap.value=I.texture,O.transmissionSamplerSize.value.set(I.width,I.height),D.transmissionMap)O.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=D.thickness,D.thicknessMap)O.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=D.attenuationDistance,O.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(O.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)O.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=D.specularIntensity,O.specularColor.value.copy(D.specularColor),D.specularColorMap)O.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,O.specularColorMapTransform);if(D.specularIntensityMap)O.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,O.specularIntensityMapTransform)}function R(O,D){if(D.matcap)O.matcap.value=D.matcap}function M(O,D){let I=Z.get(D).light;O.referencePosition.value.setFromMatrixPosition(I.matrixWorld),O.nearDistance.value=I.shadow.camera.near,O.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Q}}function FO(J,Z,$,K){let Q={},W={};function H(I,B){let V=B.program;K.uniformBlockBinding(I,V,Q[I.id])}function Y(I,B){let V=Q[I.id];if(V===void 0)R(I),V=X(I),Q[I.id]=V,I.addEventListener("dispose",O);let k=B.program;K.updateUBOMapping(I,k);let z=Z.render.frame;if(W[I.id]!==z)U(I),W[I.id]=z}function X(I){let B=J.createBuffer(),V=I.__size,k=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,V,k),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function U(I){let B=Q[I.id],V=I.uniforms,k=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let z=0,q=V.length;z<q;z++){let L=V[z];if(Array.isArray(L))for(let A=0,w=L.length;A<w;A++)G(L[A],z,A,k);else G(L,z,0,k)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(I,B,V,k){if(N(I,B,V,k)===!0){let{__offset:z,value:q}=I;if(Array.isArray(q)){let L=0;for(let A=0;A<q.length;A++){let w=q[A],T=M(w,!0);E(w,I.__data,L),L+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else E(q,I.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,z,I.__data)}}function E(I,B,V){if(typeof I==="number"||typeof I==="boolean")B[V]=I;else if(I.isMatrix3)B[V]=I.elements[0],B[V+1]=I.elements[1],B[V+2]=I.elements[2],B[V+3]=0,B[V+4]=I.elements[3],B[V+5]=I.elements[4],B[V+6]=I.elements[5],B[V+7]=0,B[V+8]=I.elements[6],B[V+9]=I.elements[7],B[V+10]=I.elements[8],B[V+11]=0;else if(ArrayBuffer.isView(I))B.set(I.subarray(0,B.length-V),V);else I.toArray(B,V)}function N(I,B,V,k){let z=I.value,q=B+"_"+V;if(Array.isArray(z)){if(k[q]===void 0)k[q]=[];let L=k[q],A=!1;for(let w=0;w<z.length;w++)if(F(z[w],L,w)===!0)A=!0;return A}return F(z,k,q)}function F(I,B,V){if(B[V]===void 0){if(typeof I==="number"||typeof I==="boolean")B[V]=I;else if(ArrayBuffer.isView(I))B[V]=I.slice();else B[V]=I.clone();return!0}else{let k=B[V];if(typeof I==="number"||typeof I==="boolean"){if(k!==I)return B[V]=I,!0}else if(ArrayBuffer.isView(I))return!0;else if(k.equals(I)===!1)return k.copy(I),!0}return!1}function R(I){let B=I.uniforms,V=0,k=16;for(let q=0,L=B.length;q<L;q++){let A=Array.isArray(B[q])?B[q]:[B[q]];for(let w=0,T=A.length;w<T;w++){let j=A[w],y=Array.isArray(j.value)?j.value:[j.value],x=Array.isArray(B[q])||Array.isArray(j.value),h=V;for(let f=0,l=y.length;f<l;f++){let u=y[f],i=M(u,x),e=V%k,G1=e%i.boundary,r=e+G1;if(V+=G1,r!==0&&k-r<i.storage)V+=k-r;if(f===0)h=V;V+=i.storage}let o=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new o((V-h)/Float32Array.BYTES_PER_ELEMENT),j.__offset=h}}let z=V%k;if(z>0)V+=k-z;return I.__size=V,I.__cache={},this}function M(I,B){let V={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")V.boundary=4,V.storage=4;else if(I.isVector2)V.boundary=8,V.storage=8;else if(I.isVector3||I.isColor)V.boundary=16,V.storage=12;else if(I.isVector4)V.boundary=16,V.storage=16;else if(I.isMatrix3)V.boundary=16,V.storage=48;else if(I.isMatrix4)V.boundary=16,V.storage=64;else if(I.isTexture)e1("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(I))V.boundary=16,V.storage=I.byteLength;else e1("WebGLRenderer: Unsupported uniform value type.",I);if(B===!0)V.boundary=16,V.storage=Math.ceil(V.storage/16)*16;return V}function O(I){let B=I.target;B.removeEventListener("dispose",O),J.deleteBuffer(Q[B.id]),delete Q[B.id],delete W[B.id]}function D(){for(let I in Q)J.deleteBuffer(Q[I]);Q={},W={}}return{bind:H,update:Y,dispose:D}}var DO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),L8=null;function OO(){if(L8===null)L8=new xJ(DO,16,16,v7,M8),L8.name="DFG_LUT",L8.minFilter=c6,L8.magFilter=c6,L8.wrapS=CJ,L8.wrapT=CJ,L8.generateMipmaps=!1,L8.needsUpdate=!0;return L8}class bK{constructor(J={}){let{canvas:Z=TH(),context:$=null,depth:K=!0,stencil:Q=!1,alpha:W=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:N=H8}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=W;let R=N,M=new Set([L$,M$,q$]),O=new Set([H8,X7,q5,j7,O$,R$]),D=new Uint32Array(4),I=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},V=null,k=null,z=[],q=[],L=null;this.domElement=Z,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=q8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,w=!1,T=null,j=null,y=null,x=null;this._outputColorSpace=fJ;let h=0,o=0,f=null,l=-1,u=null,i=new f0,e=new f0,G1=null,r=new U0(0),Y1=0,T1=Z.width,C1=Z.height,y1=1,L1=null,J0=null,i1=new f0(0,0,T1,C1),p1=new f0(0,0,T1,C1),O0=!1,K1=new P7,D1=new hJ,R1=!1,j1=!1,x1=new P0,m1=new g,l1=new f0,Z0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E0=!1;function B0(){return f===null?y1:1}let m=$;function u0(P,p){return Z.getContext(P,p)}let W0,b0,z1,V0,o1,s1,i0,S,C,d,Q1,$1,O1,F1,t,Z1,M1,c1,b,J1,W1,N1,P1;try{let P={alpha:!0,depth:K,stencil:Q,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Z)Z.setAttribute("data-engine",`three.js r${vW}`);if(Z.addEventListener("webglcontextlost",V1,!1),Z.addEventListener("webglcontextrestored",X0,!1),Z.addEventListener("webglcontextcreationerror",d1,!1),m===null){if(m=u0("webgl2",P),m===null)if(u0("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}_1()}catch(P){throw Z.removeEventListener("webglcontextlost",V1,!1),Z.removeEventListener("webglcontextrestored",X0,!1),Z.removeEventListener("webglcontextcreationerror",d1,!1),t1("WebGLRenderer: "+P.message),P}function _1(){if(W0=new _F(m),W0.init(),W1=new XO(m,W0),b0=new OF(m,W0,J,W1),z1=new HO(m,W0),b0.reversedDepthBuffer&&E)z1.buffers.depth.setReversed(!0);j=m.createFramebuffer(),y=m.createFramebuffer(),x=m.createFramebuffer(),V0=new TF(m),o1=new nD,s1=new YO(m,W0,z1,o1,b0,W1,V0),i0=new CF(A),S=new AG(m),N1=new FF(m,S),C=new PF(m,S,V0,N1),d=new SF(m,C,S,N1,V0),c1=new wF(m,b0,s1),t=new RF(o1),Q1=new cD(A,i0,W0,b0,N1,t),$1=new NO(A,o1),O1=new iD,F1=new JO(W0),M1=new NF(A,i0,z1,d,F,Y),Z1=new WO(A,d,b0),P1=new FO(m,V0,b0,z1),b=new DF(m,W0,V0),J1=new AF(m,W0,V0),V0.programs=Q1.programs,A.capabilities=b0,A.extensions=W0,A.properties=o1,A.renderLists=O1,A.shadowMap=Z1,A.state=z1,A.info=V0}if(R!==H8)L=new fF(R,Z.width,Z.height,H,K,Q);let b1=new jY(A,m);this.xr=b1,this.getContext=function(){return m},this.getContextAttributes=function(){return m.getContextAttributes()},this.forceContextLoss=function(){let P=W0.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=W0.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return y1},this.setPixelRatio=function(P){if(P===void 0||P===y1)return;y1=P,this.setSize(T1,C1,!1)},this.getSize=function(P){return P.set(T1,C1)},this.setSize=function(P,p,a=!0){if(b1.isPresenting){e1("WebGLRenderer: Can't change size while VR device is presenting.");return}if(T1=P,C1=p,Z.width=Math.floor(P*y1),Z.height=Math.floor(p*y1),a===!0)Z.style.width=P+"px",Z.style.height=p+"px";if(L!==null)L.setSize(Z.width,Z.height);this.setViewport(0,0,P,p)},this.getDrawingBufferSize=function(P){return P.set(T1*y1,C1*y1).floor()},this.setDrawingBufferSize=function(P,p,a){if(T1=P,C1=p,y1=a,Z.width=Math.floor(P*a),Z.height=Math.floor(p*a),L!==null)L.setSize(Z.width,Z.height);this.setViewport(0,0,P,p)},this.setEffects=function(P){if(R===H8){t1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let p=0;p<P.length;p++)if(P[p].isOutputPass===!0){e1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(i)},this.getViewport=function(P){return P.copy(i1)},this.setViewport=function(P,p,a,c){if(P.isVector4)i1.set(P.x,P.y,P.z,P.w);else i1.set(P,p,a,c);z1.viewport(i.copy(i1).multiplyScalar(B0()).round())},this.getScissor=function(P){return P.copy(p1)},this.setScissor=function(P,p,a,c){if(P.isVector4)p1.set(P.x,P.y,P.z,P.w);else p1.set(P,p,a,c);z1.scissor(e.copy(p1).multiplyScalar(B0()).round())},this.getScissorTest=function(){return O0},this.setScissorTest=function(P){z1.setScissorTest(O0=P)},this.setOpaqueSort=function(P){L1=P},this.setTransparentSort=function(P){J0=P},this.getClearColor=function(P){return P.copy(M1.getClearColor())},this.setClearColor=function(){M1.setClearColor(...arguments)},this.getClearAlpha=function(){return M1.getClearAlpha()},this.setClearAlpha=function(){M1.setClearAlpha(...arguments)},this.clear=function(P=!0,p=!0,a=!0){let c=0;if(P){let s=!1;if(f!==null){let I1=f.texture.format;s=M.has(I1)}if(s){let I1=f.texture.type,B1=O.has(I1),E1=M1.getClearColor(),w1=M1.getClearAlpha(),n1=E1.r,a1=E1.g,F0=E1.b;if(B1)D[0]=n1,D[1]=a1,D[2]=F0,D[3]=w1,m.clearBufferuiv(m.COLOR,0,D);else I[0]=n1,I[1]=a1,I[2]=F0,I[3]=w1,m.clearBufferiv(m.COLOR,0,I)}else c|=m.COLOR_BUFFER_BIT}if(p)c|=m.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(a)c|=m.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(c!==0)m.clear(c)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),T=P},this.dispose=function(){if(Z.removeEventListener("webglcontextlost",V1,!1),Z.removeEventListener("webglcontextrestored",X0,!1),Z.removeEventListener("webglcontextcreationerror",d1,!1),L!==null)L.dispose();M1.dispose(),O1.dispose(),F1.dispose(),s1.dispose(),o1.dispose(),i0.dispose(),d.dispose(),C.dispose(),N1.dispose(),P1.dispose(),Q1.dispose(),b1.dispose(),b1.removeEventListener("sessionstart",i9),b1.removeEventListener("sessionend",R7),_8.stop()};function V1(P){P.preventDefault(),QK("WebGLRenderer: Context Lost."),w=!0}function X0(){QK("WebGLRenderer: Context Restored."),w=!1;let P=V0.autoReset,p=Z1.enabled,a=Z1.autoUpdate,c=Z1.needsUpdate,s=Z1.type;_1(),V0.autoReset=P,Z1.enabled=p,Z1.autoUpdate=a,Z1.needsUpdate=c,Z1.type=s}function d1(P){t1("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function A1(P){let p=P.target;p.removeEventListener("dispose",A1),H0(p)}function H0(P){y0(P),o1.remove(P)}function y0(P){let p=o1.get(P).programs;if(p!==void 0){if(p.forEach(function(a){Q1.releaseProgram(a)}),P.isShaderMaterial||P.isNodeMaterial)Q1.releaseShaderCache(P)}}this.renderBufferDirect=function(P,p,a,c,s,I1){if(p===null)p=Z0;let B1=s.isMesh&&s.matrixWorld.determinantAffine()<0,E1=i5(P,p,a,c,s);z1.setMaterial(c,B1);let w1=a.index,n1=1;if(c.wireframe===!0){if(w1=C.getWireframeAttribute(a),w1===void 0)return;n1=2}let a1=a.drawRange,F0=a.attributes.position,u1=a1.start*n1,G0=(a1.start+a1.count)*n1;if(I1!==null)u1=Math.max(u1,I1.start*n1),G0=Math.min(G0,(I1.start+I1.count)*n1);if(w1!==null)u1=Math.max(u1,0),G0=Math.min(G0,w1.count);else if(F0!==void 0&&F0!==null)u1=Math.max(u1,0),G0=Math.min(G0,F0.count);let h0=G0-u1;if(h0<0||h0===1/0)return;N1.setup(s,c,E1,a,w1);let T0,z0=b;if(w1!==null)T0=S.get(w1),z0=J1,z0.setIndex(T0);if(s.isMesh)if(c.wireframe===!0)z1.setLineWidth(c.wireframeLinewidth*B0()),z0.setMode(m.LINES);else z0.setMode(m.TRIANGLES);else if(s.isLine){let Y6=c.linewidth;if(Y6===void 0)Y6=1;if(z1.setLineWidth(Y6*B0()),s.isLineSegments)z0.setMode(m.LINES);else if(s.isLineLoop)z0.setMode(m.LINE_LOOP);else z0.setMode(m.LINE_STRIP)}else if(s.isPoints)z0.setMode(m.POINTS);else if(s.isSprite)z0.setMode(m.TRIANGLES);if(s.isBatchedMesh)if(!W0.get("WEBGL_multi_draw")){let{_multiDrawStarts:Y6,_multiDrawCounts:g1,_multiDrawCount:J6}=s,I0=w1?S.get(w1).bytesPerElement:1,P8=o1.get(c).currentProgram.getUniforms();for(let Z6=0;Z6<J6;Z6++)P8.setValue(m,"_gl_DrawID",Z6),z0.render(Y6[Z6]/I0,g1[Z6])}else z0.renderMultiDraw(s._multiDrawStarts,s._multiDrawCounts,s._multiDrawCount);else if(s.isInstancedMesh)z0.renderInstances(u1,h0,s.count);else if(a.isInstancedBufferGeometry){let Y6=a._maxInstanceCount!==void 0?a._maxInstanceCount:1/0,g1=Math.min(a.instanceCount,Y6);z0.renderInstances(u1,h0,g1)}else z0.render(u1,h0)};function z6(P,p,a,c){if(T!==null&&P.isNodeMaterial)T.setObject(c,P);if(R1===!0)t.setState(P,a,!1);if(P.transparent===!0&&P.side===N6&&P.forceSinglePass===!1)P.side=X6,P.needsUpdate=!0,C6(P,p,c),P.side=P9,P.needsUpdate=!0,C6(P,p,c),P.side=N6;else C6(P,p,c)}this.compile=function(P,p,a=null){if(a===null)a=P;if(T!==null)T.renderStart(P,p,a);if(k=F1.get(a),k.init(p),q.push(k),a.traverseVisible(function(s){if(s.isLight&&s.layers.test(p.layers)){if(k.pushLight(s),s.castShadow)k.pushShadow(s)}}),P!==a)P.traverseVisible(function(s){if(s.isLight&&s.layers.test(p.layers)){if(k.pushLight(s),s.castShadow)k.pushShadow(s)}});if(k.setupLights(),T!==null)T.updateLights(k.state.lightsArray);if(j1=this.localClippingEnabled,R1=t.init(this.clippingPlanes,j1),R1===!0)t.setGlobalState(this.clippingPlanes,p);if(T!==null)Z1.render(k.state.shadowsArray,a,p);let c=new Set;if(P.traverse(function(s){if(!(s.isMesh||s.isPoints||s.isLine||s.isSprite))return;let I1=s.material;if(I1)if(Array.isArray(I1))for(let B1=0;B1<I1.length;B1++){let E1=I1[B1];z6(E1,a,p,s),c.add(E1)}else z6(I1,a,p,s),c.add(I1)}),k=q.pop(),T!==null)T.renderEnd();return c},this.compileAsync=function(P,p,a=null){let c=this.compile(P,p,a);return new Promise((s)=>{function I1(){if(c.forEach(function(B1){let w1=o1.get(B1).currentProgram;if(w1===void 0||w1.isReady())c.delete(B1)}),c.size===0){s(P);return}setTimeout(I1,10)}if(W0.get("KHR_parallel_shader_compile")!==null)I1();else setTimeout(I1,10)})};let s9=null;function c5(P){if(s9)s9(P)}function i9(){_8.stop()}function R7(){_8.start()}let _8=new OY;if(_8.setAnimationLoop(c5),typeof self<"u")_8.setContext(self);this.setAnimationLoop=function(P){s9=P,b1.setAnimationLoop(P),P===null?_8.stop():_8.start()},b1.addEventListener("sessionstart",i9),b1.addEventListener("sessionend",R7),this.render=function(P,p){if(p!==void 0&&p.isCamera!==!0){t1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T!==null)T.renderStart(P,p);let a=b1.enabled===!0&&b1.isPresenting===!0,c=L!==null&&(f===null||a)&&L.begin(A,f);if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(p.parent===null&&p.matrixWorldAutoUpdate===!0)p.updateMatrixWorld();if(b1.enabled===!0&&b1.isPresenting===!0&&(L===null||L.isCompositing()===!1)){if(b1.cameraAutoUpdate===!0)b1.updateCamera(p);p=b1.getCamera()}if(P.isScene===!0)P.onBeforeRender(A,P,p,f);if(k=F1.get(P,q.length),k.init(p),k.state.textureUnits=s1.getTextureUnits(),q.push(k),x1.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),p.isArrayCamera)D1.setFromArrayCamera(p);else K1.setFromProjectionMatrix(x1,KK,p.reversedDepth);if(j1=this.localClippingEnabled,R1=t.init(this.clippingPlanes,j1),V=O1.get(P,z.length),V.init(),z.push(V),this.info.render.frame++,b1.enabled===!0&&b1.isPresenting===!0){let B1=A.xr.getDepthSensingMesh();if(B1!==null)o9(B1,p,-1/0,A.sortObjects)}if(o9(P,p,0,A.sortObjects),V.finish(),T!==null)T.updateLights(k.state.lightsArray);if(A.sortObjects===!0)V.sort(L1,J0);if(E0=b1.enabled===!1||b1.isPresenting===!1||b1.hasDepthSensing()===!1,E0)M1.addToRenderList(V,P);if(this.info.autoReset===!0)this.info.reset();if(R1===!0)t.beginShadows();let s=k.state.shadowsArray;if(Z1.render(s,P,p),R1===!0)t.endShadows();if((c&&L.hasRenderPass())===!1){let{opaque:B1,transmissive:E1}=V;if(k.setupLights(),p.isArrayCamera){let w1=p.cameras;if(E1.length>0)for(let n1=0,a1=w1.length;n1<a1;n1++){let F0=w1[n1];s5(B1,E1,P,F0)}if(E0)M1.render(P);for(let n1=0,a1=w1.length;n1<a1;n1++){let F0=w1[n1];n5(V,P,F0,F0.viewport)}}else{if(E1.length>0)s5(B1,E1,P,p);if(E0)M1.render(P);n5(V,P,p)}}if(f!==null&&o===0)s1.updateMultisampleRenderTarget(f),s1.updateRenderTargetMipmap(f);if(c)L.end(A);if(P.isScene===!0)P.onAfterRender(A,P,p);if(N1.resetDefaultState(),l=-1,u=null,q.pop(),q.length>0){if(k=q[q.length-1],s1.setTextureUnits(k.state.textureUnits),R1===!0)t.setGlobalState(A.clippingPlanes,k.state.camera)}else k=null;if(z.pop(),z.length>0)V=z[z.length-1];else V=null;if(T!==null)T.renderEnd()};function o9(P,p,a,c){if(P.visible===!1)return;if(P.layers.test(p.layers)){if(P.isGroup)a=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(p)}else if(P.isLight){if(k.pushLight(P),P.castShadow)k.pushShadow(P)}else if(P.isSprite){let B1=p.isArrayCamera?D1:K1;if(!P.frustumCulled||P.intersectsFrustum(B1)){if(c)l1.setFromMatrixPosition(P.matrixWorld).applyMatrix4(x1);let E1=d.update(P),w1=P.material;if(w1.visible)V.push(P,E1,w1,a,l1.z,null,p)}}else if(P.isMesh||P.isLine||P.isPoints){let B1=p.isArrayCamera?D1:K1;if(!P.frustumCulled||P.intersectsFrustum(B1)){let E1=d.update(P),w1=P.material;if(c){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();l1.copy(P.boundingSphere.center)}else{if(E1.boundingSphere===null)E1.computeBoundingSphere();l1.copy(E1.boundingSphere.center)}l1.applyMatrix4(P.matrixWorld).applyMatrix4(x1)}if(Array.isArray(w1)){let n1=E1.groups;for(let a1=0,F0=n1.length;a1<F0;a1++){let u1=n1[a1],G0=w1[u1.materialIndex];if(G0&&G0.visible)V.push(P,E1,G0,a,l1.z,u1,p)}}else if(w1.visible)V.push(P,E1,w1,a,l1.z,null,p)}}}let I1=P.children;for(let B1=0,E1=I1.length;B1<E1;B1++)o9(I1[B1],p,a,c)}function n5(P,p,a,c){let{opaque:s,transmissive:I1,transparent:B1}=P;if(k.setupLightsView(a),R1===!0)t.setGlobalState(A.clippingPlanes,a);if(c)z1.viewport(i.copy(c));if(s.length>0)K9(s,p,a);if(I1.length>0)K9(I1,p,a);if(B1.length>0)K9(B1,p,a);z1.buffers.depth.setTest(!0),z1.buffers.depth.setMask(!0),z1.buffers.color.setMask(!0),z1.setPolygonOffset(!1)}function s5(P,p,a,c){if((a.isScene===!0?a.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[c.id]===void 0){let u1=W0.has("EXT_color_buffer_half_float")||W0.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[c.id]=new s6(1,1,{generateMipmaps:!0,type:u1?M8:H8,minFilter:T9,samples:Math.max(4,b0.samples),stencilBuffer:Q,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:M0.workingColorSpace})}let I1=k.state.transmissionRenderTarget[c.id],B1=c.viewport||i;I1.setSize(B1.z*A.transmissionResolutionScale,B1.w*A.transmissionResolutionScale);let E1=A.getRenderTarget(),w1=A.getActiveCubeFace(),n1=A.getActiveMipmapLevel();if(A.setRenderTarget(I1),A.getClearColor(r),Y1=A.getClearAlpha(),Y1<1)A.setClearColor(16777215,0.5);if(A.clear(),E0)M1.render(a);let a1=A.toneMapping;A.toneMapping=q8;let F0=c.viewport;if(c.viewport!==void 0)c.viewport=void 0;if(k.setupLightsView(c),R1===!0)t.setGlobalState(A.clippingPlanes,c);if(K9(P,a,c),s1.updateMultisampleRenderTarget(I1),s1.updateRenderTargetMipmap(I1),W0.has("WEBGL_multisampled_render_to_texture")===!1){let u1=!1;for(let G0=0,h0=p.length;G0<h0;G0++){let T0=p[G0],{object:z0,geometry:Y6,material:g1,group:J6}=T0;if(g1.side===N6&&z0.layers.test(c.layers)){let I0=g1.side;g1.side=X6,g1.needsUpdate=!0,Q9(z0,a,c,Y6,g1,J6),g1.side=I0,g1.needsUpdate=!0,u1=!0}}if(u1===!0)s1.updateMultisampleRenderTarget(I1),s1.updateRenderTargetMipmap(I1)}if(A.setRenderTarget(E1,w1,n1),A.setClearColor(r,Y1),F0!==void 0)c.viewport=F0;A.toneMapping=a1}function K9(P,p,a){let c=p.isScene===!0?p.overrideMaterial:null;for(let s=0,I1=P.length;s<I1;s++){let B1=P[s],{object:E1,geometry:w1,group:n1}=B1,a1=B1.material;if(a1.allowOverride===!0&&c!==null)a1=c;if(E1.layers.test(a.layers))Q9(E1,p,a,w1,a1,n1)}}function Q9(P,p,a,c,s,I1){if(T!==null&&s.isNodeMaterial)T.setObject(P,s);if(P.onBeforeRender(A,p,a,c,s,I1),P.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),s.onBeforeRender(A,p,a,c,P,I1),s.transparent===!0&&s.side===N6&&s.forceSinglePass===!1)s.side=X6,s.needsUpdate=!0,A.renderBufferDirect(a,p,c,s,P,I1),s.side=P9,s.needsUpdate=!0,A.renderBufferDirect(a,p,c,s,P,I1),s.side=N6;else A.renderBufferDirect(a,p,c,s,P,I1);P.onAfterRender(A,p,a,c,s,I1)}function e6(P){let p=0;for(let a of P)if(a.texture!==null)p++;return p}function C6(P,p,a){if(p.isScene!==!0)p=Z0;let c=o1.get(P),s=k.state.lights,I1=k.state.shadowsArray,B1=s.state.version,E1=Q1.getParameters(P,s.state,I1,p,a,k.state.lightProbeGridArray),w1=Q1.getProgramCacheKey(E1),n1=c.programs;c.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?p.environment:null,c.fog=p.fog;let a1=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;if(c.envMap=i0.get(P.envMap||c.environment,a1),c.envMapRotation=c.environment!==null&&P.envMap===null?p.environmentRotation:P.envMapRotation,n1===void 0)P.addEventListener("dispose",A1),n1=new Map,c.programs=n1,c.programVariants=new Map;let F0=n1.get(w1);if(F0!==void 0){if(c.currentProgram===F0&&c.lightsStateVersion===B1)return q7(P,E1),F0}else{if(E1.uniforms=Q1.getUniforms(P),T!==null&&P.isNodeMaterial)T.build(P,a,E1);P.onBeforeCompile(E1,A),F0=Q1.acquireProgram(E1,w1),n1.set(w1,F0),c.uniforms=E1.uniforms}let u1=c.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)u1.clippingPlanes=t.uniform;if(q7(P,E1),c.needsLights=IZ(P),c.lightsStateVersion=B1,c.needsLights)u1.ambientLightColor.value=s.state.ambient,u1.sunLights.value=s.state.sun,u1.sunLightShadows.value=s.state.sunShadow,u1.directionalLights.value=s.state.directional,u1.directionalLightShadows.value=s.state.directionalShadow,u1.spotLights.value=s.state.spot,u1.spotLightShadows.value=s.state.spotShadow,u1.rectAreaLights.value=s.state.rectArea,u1.ltc_1.value=s.state.rectAreaLTC1,u1.ltc_2.value=s.state.rectAreaLTC2,u1.pointLights.value=s.state.point,u1.pointLightShadows.value=s.state.pointShadow,u1.hemisphereLights.value=s.state.hemi,u1.sunShadowMatrix.value=s.state.sunShadowMatrix,u1.sunShadowCascade.value=s.state.sunShadowCascade,u1.directionalShadowMatrix.value=s.state.directionalShadowMatrix,u1.spotLightMatrix.value=s.state.spotLightMatrix,u1.spotLightMap.value=s.state.spotLightMap,u1.pointShadowMatrix.value=s.state.pointShadowMatrix;return c.numLightProbeGrids=e6(k.state.lightProbeGridArray),c.currentProgram=F0,c.uniformsList=null,F0}function J8(P,p,a,c,s){let I1=o1.get(P),B1=I1.currentProgram.id+","+c+","+s,E1=I1.programVariants.get(B1);if(E1===void 0)E1=C6(P,p,a),I1.programVariants.set(B1,E1);else I1.currentProgram=E1,I1.uniformsList=null,I1.outputColorSpace=c,I1.toneMapping=s;return E1}function a8(P){if(P.uniformsList===null){let p=P.currentProgram.getUniforms();P.uniformsList=A5.seqWithValue(p.seq,P.uniforms)}return P.uniformsList}function q7(P,p){let a=o1.get(P);a.outputColorSpace=p.outputColorSpace,a.batching=p.batching,a.batchingColor=p.batchingColor,a.instancing=p.instancing,a.instancingColor=p.instancingColor,a.instancingMorph=p.instancingMorph,a.skinning=p.skinning,a.morphTargets=p.morphTargets,a.morphNormals=p.morphNormals,a.morphColors=p.morphColors,a.morphTargetsCount=p.morphTargetsCount,a.numClippingPlanes=p.numClippingPlanes,a.numIntersection=p.numClipIntersection,a.vertexAlphas=p.vertexAlphas,a.vertexTangents=p.vertexTangents,a.toneMapping=p.toneMapping}function i5(P,p,a,c,s){if(p.isScene!==!0)p=Z0;s1.resetTextureUnits();let I1=p.fog,B1=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?p.environment:null,E1=f===null?A.outputColorSpace:f.isXRRenderTarget===!0?f.texture.colorSpace:M0.workingColorSpace,w1=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,n1=i0.get(c.envMap||B1,w1),a1=c.vertexColors===!0&&!!a.attributes.color&&a.attributes.color.itemSize===4,F0=!!a.attributes.tangent&&(!!c.normalMap||c.anisotropy>0),u1=!!a.morphAttributes.position,G0=!!a.morphAttributes.normal,h0=!!a.morphAttributes.color,T0=q8;if(c.toneMapped){if(f===null||f.isXRRenderTarget===!0)T0=A.toneMapping}let z0=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,Y6=z0!==void 0?z0.length:0,g1=o1.get(c),J6=k.state.lights;if(R1===!0){if(j1===!0||P!==u){let w0=P===u&&c.id===l;t.setState(c,P,w0)}}let I0=!1,P8=!1;if(c.version===g1.__version){if(g1.needsLights&&g1.lightsStateVersion!==J6.state.version)I0=!0;else if(s.isBatchedMesh&&g1.batching===!1)I0=!0;else if(!s.isBatchedMesh&&g1.batching===!0)I0=!0;else if(s.isBatchedMesh&&g1.batchingColor===!0&&s._colorsTexture===null)I0=!0;else if(s.isBatchedMesh&&g1.batchingColor===!1&&s._colorsTexture!==null)I0=!0;else if(s.isInstancedMesh&&g1.instancing===!1)I0=!0;else if(!s.isInstancedMesh&&g1.instancing===!0)I0=!0;else if(s.isSkinnedMesh&&g1.skinning===!1)I0=!0;else if(!s.isSkinnedMesh&&g1.skinning===!0)I0=!0;else if(s.isInstancedMesh&&g1.instancingColor===!0&&s.instanceColor===null)I0=!0;else if(s.isInstancedMesh&&g1.instancingColor===!1&&s.instanceColor!==null)I0=!0;else if(s.isInstancedMesh&&g1.instancingMorph===!0&&s.morphTexture===null)I0=!0;else if(s.isInstancedMesh&&g1.instancingMorph===!1&&s.morphTexture!==null)I0=!0;else if(g1.envMap!==n1)I0=!0;else if(c.fog===!0&&g1.fog!==I1)I0=!0;else if(g1.numClippingPlanes!==void 0&&(g1.numClippingPlanes!==t.numPlanes||g1.numIntersection!==t.numIntersection))I0=!0;else if(g1.vertexAlphas!==a1)I0=!0;else if(g1.vertexTangents!==F0)I0=!0;else if(g1.morphTargets!==u1)I0=!0;else if(g1.morphNormals!==G0)I0=!0;else if(g1.morphColors!==h0)I0=!0;else if(g1.morphTargetsCount!==Y6)I0=!0;else if(g1.numLightProbeGrids!==e6(k.state.lightProbeGridArray))I0=!0;else if(g1.outputColorSpace!==E1||g1.toneMapping!==T0)P8=!0}else I0=!0,g1.__version=c.version;let Z6=g1.currentProgram;if(I0===!0||P8===!0){if(Z6=P8===!0?J8(c,p,s,E1,T0):C6(c,p,s),T&&c.isNodeMaterial)T.onUpdateProgram(c,Z6,g1)}let C0=!1,Z8=!1,_6=!1,q0=Z6.getUniforms(),l0=g1.uniforms;if(z1.useProgram(Z6.program))C0=!0,Z8=!0,_6=!0;if(c.id!==l)l=c.id,Z8=!0;if(C0||u!==P){if(z1.buffers.depth.getReversed()&&P.reversedDepth!==!0)P._reversedDepth=!0,P.updateProjectionMatrix();q0.setValue(m,"projectionMatrix",P.projectionMatrix),q0.setValue(m,"viewMatrix",P.matrixWorldInverse);let d0=q0.map.cameraPosition;if(d0!==void 0)d0.setValue(m,m1.setFromMatrixPosition(P.matrixWorld));if(b0.logarithmicDepthBuffer)q0.setValue(m,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(c.isMeshPhongMaterial||c.isMeshToonMaterial||c.isMeshLambertMaterial||c.isMeshBasicMaterial||c.isMeshStandardMaterial||c.isShaderMaterial)q0.setValue(m,"isOrthographic",P.isOrthographicCamera===!0);if(u!==P)u=P,Z8=!0,_6=!0}if(g1.needsLights){if(J6.state.sunShadowMap.length>0)q0.setValue(m,"sunShadowMap",J6.state.sunShadowMap,s1);if(J6.state.directionalShadowMap.length>0)q0.setValue(m,"directionalShadowMap",J6.state.directionalShadowMap,s1);if(J6.state.spotShadowMap.length>0)q0.setValue(m,"spotShadowMap",J6.state.spotShadowMap,s1);if(J6.state.pointShadowMap.length>0)q0.setValue(m,"pointShadowMap",J6.state.pointShadowMap,s1)}if(s.isSkinnedMesh){q0.setOptional(m,s,"bindMatrix"),q0.setOptional(m,s,"bindMatrixInverse");let w0=s.skeleton;if(w0){if(w0.boneTexture===null)w0.computeBoneTexture();q0.setValue(m,"boneTexture",w0.boneTexture,s1)}}if(s.isBatchedMesh){if(q0.setOptional(m,s,"batchingTexture"),q0.setValue(m,"batchingTexture",s._matricesTexture,s1),q0.setOptional(m,s,"batchingIdTexture"),q0.setValue(m,"batchingIdTexture",s._indirectTexture,s1),q0.setOptional(m,s,"batchingColorTexture"),s._colorsTexture!==null)q0.setValue(m,"batchingColorTexture",s._colorsTexture,s1)}let P6=a.morphAttributes;if(P6.position!==void 0||P6.normal!==void 0||P6.color!==void 0)c1.update(s,a,Z6);if(Z8||g1.receiveShadow!==s.receiveShadow)g1.receiveShadow=s.receiveShadow,q0.setValue(m,"receiveShadow",s.receiveShadow);if((c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial)&&c.envMap===null&&p.environment!==null)l0.envMapIntensity.value=p.environmentIntensity;if(l0.dfgLUT!==void 0)l0.dfgLUT.value=OO();if(Z8){if(q0.setValue(m,"toneMappingExposure",A.toneMappingExposure),g1.needsLights)r8(l0,_6);if(I1&&c.fog===!0)$1.refreshFogUniforms(l0,I1);if($1.refreshMaterialUniforms(l0,c,y1,C1,k.state.transmissionRenderTarget[P.id]),g1.needsLights&&g1.numLightProbeGrids>0){let w0=B,d0=0;for(let A6 of k.state.lightProbeGridArray){if(A6.texture===null)continue;w0.textures[d0]=A6.texture,w0.min[d0]=A6.boundingBox.min,w0.max[d0]=A6.boundingBox.max,w0.resolution[d0]=A6.resolution,w0.intensity[d0]=A6.intensity,d0++}for(let A6 in w0)w0[A6].length=d0;l0.probesSH.value=w0.textures,l0.probesMin.value=w0.min,l0.probesMax.value=w0.max,l0.probesResolution.value=w0.resolution,l0.probesIntensity.value=w0.intensity}A5.upload(m,a8(g1),l0,s1)}if(c.isShaderMaterial&&c.uniformsNeedUpdate===!0)A5.upload(m,a8(g1),l0,s1),c.uniformsNeedUpdate=!1;if(c.isSpriteMaterial)q0.setValue(m,"center",s.center);if(q0.setValue(m,"modelViewMatrix",s.modelViewMatrix),q0.setValue(m,"normalMatrix",s.normalMatrix),q0.setValue(m,"modelMatrix",s.matrixWorld),c.uniformsGroups!==void 0){let w0=c.uniformsGroups;for(let d0=0,A6=w0.length;d0<A6;d0++){let e8=w0[d0];P1.update(e8,Z6),P1.bind(e8,Z6)}}return Z6}function r8(P,p){P.ambientLightColor.needsUpdate=p,P.sunLights.needsUpdate=p,P.sunLightShadows.needsUpdate=p,P.directionalLights.needsUpdate=p,P.directionalLightShadows.needsUpdate=p,P.pointLights.needsUpdate=p,P.pointLightShadows.needsUpdate=p,P.spotLights.needsUpdate=p,P.spotLightShadows.needsUpdate=p,P.rectAreaLights.needsUpdate=p,P.hemisphereLights.needsUpdate=p}function IZ(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return h},this.getActiveMipmapLevel=function(){return o},this.getRenderTarget=function(){return f},this.setRenderTargetTextures=function(P,p,a){let c=o1.get(P);if(c.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,c.__autoAllocateDepthBuffer===!1)c.__useRenderToTexture=!1;o1.get(P.texture).__webglTexture=p,o1.get(P.depthTexture).__webglTexture=c.__autoAllocateDepthBuffer?void 0:a,c.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,p){let a=o1.get(P);a.__webglFramebuffer=p,a.__useDefaultFramebuffer=p===void 0},this.setRenderTarget=function(P,p=0,a=0){f=P,h=p,o=a;let c=null,s=!1,I1=!1;if(P){let E1=o1.get(P);if(E1.__useDefaultFramebuffer!==void 0){z1.bindFramebuffer(m.FRAMEBUFFER,E1.__webglFramebuffer),i.copy(P.viewport),e.copy(P.scissor),G1=P.scissorTest,z1.viewport(i),z1.scissor(e),z1.setScissorTest(G1),l=-1;return}else if(E1.__webglFramebuffer===void 0)s1.setupRenderTarget(P);else if(E1.__hasExternalTextures)s1.rebindTextures(P,o1.get(P.texture).__webglTexture,o1.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let a1=P.depthTexture;if(E1.__boundDepthTexture!==a1){if(a1!==null&&o1.has(a1)&&(P.width!==a1.image.width||P.height!==a1.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");s1.setupDepthRenderbuffer(P)}}let w1=P.texture;if(w1.isData3DTexture||w1.isDataArrayTexture||w1.isCompressedArrayTexture)I1=!0;let n1=o1.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(n1[p]))c=n1[p][a];else c=n1[p];s=!0}else if(P.samples>0&&s1.useMultisampledRTT(P)===!1)c=o1.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(n1))c=n1[a];else c=n1;i.copy(P.viewport),e.copy(P.scissor),G1=P.scissorTest}else i.copy(i1).multiplyScalar(y1).round(),e.copy(p1).multiplyScalar(y1).round(),G1=O0;if(a!==0)c=j;if(z1.bindFramebuffer(m.FRAMEBUFFER,c))z1.drawBuffers(P,c);if(z1.viewport(i),z1.scissor(e),z1.setScissorTest(G1),s){let E1=o1.get(P.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_CUBE_MAP_POSITIVE_X+p,E1.__webglTexture,a)}else if(I1){let E1=p;for(let w1=0;w1<P.textures.length;w1++){let n1=o1.get(P.textures[w1]);m.framebufferTextureLayer(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0+w1,n1.__webglTexture,a,E1)}}else if(P!==null&&a!==0){let E1=o1.get(P.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,E1.__webglTexture,a)}l=-1};function t8(P){let p=o1.get(P);if(p.__readFormat!==P.format||p.__readType!==P.type)p.__readFormat=P.format,p.__readType=P.type,p.__formatReadable=b0.textureFormatReadable(P.format),p.__typeReadable=b0.textureTypeReadable(P.type);return p}if(this.readRenderTargetPixels=function(P,p,a,c,s,I1,B1,E1=0){if(!(P&&P.isWebGLRenderTarget)){t1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let w1=o1.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&B1!==void 0)w1=w1[B1];if(Array.isArray(w1))w1=w1[0];if(w1){let n1=z1.getBoundFramebuffer(m.READ_FRAMEBUFFER);z1.bindFramebuffer(m.READ_FRAMEBUFFER,w1);try{let a1=P.textures[E1],F0=a1.format,u1=a1.type;if(P.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+E1);let G0=t8(a1);if(G0.__formatReadable===!1){t1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(G0.__typeReadable===!1){t1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(p>=0&&p<=P.width-c&&(a>=0&&a<=P.height-s))m.readPixels(p,a,c,s,W1.convert(F0),W1.convert(u1),I1)}finally{z1.bindFramebuffer(m.READ_FRAMEBUFFER,n1)}}},this.readRenderTargetPixelsAsync=async function(P,p,a,c,s,I1,B1,E1=0){if(!(P&&P.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let w1=o1.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&B1!==void 0)w1=w1[B1];if(Array.isArray(w1))w1=w1[0];if(w1)if(p>=0&&p<=P.width-c&&(a>=0&&a<=P.height-s)){let n1=z1.getBoundFramebuffer(m.READ_FRAMEBUFFER);z1.bindFramebuffer(m.READ_FRAMEBUFFER,w1);let a1=P.textures[E1],F0=a1.format,u1=a1.type;if(P.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+E1);let G0=t8(a1);if(G0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(G0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let h0=m.createBuffer();m.bindBuffer(m.PIXEL_PACK_BUFFER,h0),m.bufferData(m.PIXEL_PACK_BUFFER,I1.byteLength,m.STREAM_READ),m.readPixels(p,a,c,s,W1.convert(F0),W1.convert(u1),0),m.bindBuffer(m.PIXEL_PACK_BUFFER,null),z1.bindFramebuffer(m.READ_FRAMEBUFFER,n1);let T0=m.fenceSync(m.SYNC_GPU_COMMANDS_COMPLETE,0);return m.flush(),await SH(m,T0,4),m.bindBuffer(m.PIXEL_PACK_BUFFER,h0),m.getBufferSubData(m.PIXEL_PACK_BUFFER,0,I1),m.bindBuffer(m.PIXEL_PACK_BUFFER,null),m.deleteBuffer(h0),m.deleteSync(T0),I1}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,p=null,a=0){let c=Math.pow(2,-a),s=Math.floor(P.image.width*c),I1=Math.floor(P.image.height*c),B1=p!==null?p.x:0,E1=p!==null?p.y:0;s1.setTexture2D(P,0),z1.activeTexture(m.TEXTURE0),m.copyTexSubImage2D(m.TEXTURE_2D,a,0,0,B1,E1,s,I1),z1.unbindTexture()},this.copyTextureToTexture=function(P,p,a=null,c=null,s=0,I1=0){let B1,E1,w1,n1,a1,F0,u1,G0,h0,T0=P.isCompressedTexture?P.mipmaps[I1]:P.image;if(a!==null)B1=a.max.x-a.min.x,E1=a.max.y-a.min.y,w1=a.isBox3?a.max.z-a.min.z:1,n1=a.min.x,a1=a.min.y,F0=a.isBox3?a.min.z:0;else{let q0=Math.pow(2,-s);if(B1=Math.floor(P.width*q0),E1=Math.floor(P.height*q0),P.isDataArrayTexture)w1=T0.depth;else if(P.isData3DTexture)w1=Math.floor(T0.depth*q0);else w1=1;n1=0,a1=0,F0=0}if(c!==null)u1=c.x,G0=c.y,h0=c.z;else u1=0,G0=0,h0=0;let z0=W1.convert(p.format),Y6=W1.convert(p.type),g1;if(p.isData3DTexture)s1.setTexture3D(p,0),g1=m.TEXTURE_3D;else if(p.isDataArrayTexture||p.isCompressedArrayTexture)s1.setTexture2DArray(p,0),g1=m.TEXTURE_2D_ARRAY;else s1.setTexture2D(p,0),g1=m.TEXTURE_2D;z1.activeTexture(m.TEXTURE0),z1.pixelStorei(m.UNPACK_FLIP_Y_WEBGL,p.flipY),z1.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),z1.pixelStorei(m.UNPACK_ALIGNMENT,p.unpackAlignment);let J6=z1.getParameter(m.UNPACK_ROW_LENGTH),I0=z1.getParameter(m.UNPACK_IMAGE_HEIGHT),P8=z1.getParameter(m.UNPACK_SKIP_PIXELS),Z6=z1.getParameter(m.UNPACK_SKIP_ROWS),C0=z1.getParameter(m.UNPACK_SKIP_IMAGES);z1.pixelStorei(m.UNPACK_ROW_LENGTH,T0.width),z1.pixelStorei(m.UNPACK_IMAGE_HEIGHT,T0.height),z1.pixelStorei(m.UNPACK_SKIP_PIXELS,n1),z1.pixelStorei(m.UNPACK_SKIP_ROWS,a1),z1.pixelStorei(m.UNPACK_SKIP_IMAGES,F0);let Z8=P.isDataArrayTexture||P.isData3DTexture,_6=p.isDataArrayTexture||p.isData3DTexture;if(P.isDepthTexture){let q0=o1.get(P),l0=o1.get(p),P6=o1.get(q0.__renderTarget),w0=o1.get(l0.__renderTarget);z1.bindFramebuffer(m.READ_FRAMEBUFFER,P6.__webglFramebuffer),z1.bindFramebuffer(m.DRAW_FRAMEBUFFER,w0.__webglFramebuffer);for(let d0=0;d0<w1;d0++){if(Z8)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,o1.get(P).__webglTexture,s,F0+d0),m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,o1.get(p).__webglTexture,I1,h0+d0);m.blitFramebuffer(n1,a1,n1+B1,a1+E1,u1,G0,u1+B1,G0+E1,m.DEPTH_BUFFER_BIT,m.NEAREST)}z1.bindFramebuffer(m.READ_FRAMEBUFFER,null),z1.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(s!==0||P.isRenderTargetTexture||o1.has(P)){let q0=o1.get(P),l0=o1.get(p);z1.bindFramebuffer(m.READ_FRAMEBUFFER,y),z1.bindFramebuffer(m.DRAW_FRAMEBUFFER,x);for(let P6=0;P6<w1;P6++){if(Z8)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,q0.__webglTexture,s,F0+P6);else m.framebufferTexture2D(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,q0.__webglTexture,s);if(_6)m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,l0.__webglTexture,I1,h0+P6);else m.framebufferTexture2D(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,l0.__webglTexture,I1);if(s!==0)m.blitFramebuffer(n1,a1,n1+B1,a1+E1,u1,G0,u1+B1,G0+E1,m.COLOR_BUFFER_BIT,m.NEAREST);else if(_6)m.copyTexSubImage3D(g1,I1,u1,G0,h0+P6,n1,a1,B1,E1);else m.copyTexSubImage2D(g1,I1,u1,G0,n1,a1,B1,E1)}z1.bindFramebuffer(m.READ_FRAMEBUFFER,null),z1.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(_6)if(P.isDataTexture||P.isData3DTexture)m.texSubImage3D(g1,I1,u1,G0,h0,B1,E1,w1,z0,Y6,T0.data);else if(p.isCompressedArrayTexture)m.compressedTexSubImage3D(g1,I1,u1,G0,h0,T0.width,T0.height,w1,z0,T0.data);else m.texSubImage3D(g1,I1,u1,G0,h0,B1,E1,w1,z0,Y6,T0);else if(P.isDataTexture)m.texSubImage2D(m.TEXTURE_2D,I1,u1,G0,B1,E1,z0,Y6,T0.data);else if(P.isCompressedTexture)m.compressedTexSubImage2D(m.TEXTURE_2D,I1,u1,G0,T0.width,T0.height,z0,T0.data);else m.texSubImage2D(m.TEXTURE_2D,I1,u1,G0,B1,E1,z0,Y6,T0);if(z1.pixelStorei(m.UNPACK_ROW_LENGTH,J6),z1.pixelStorei(m.UNPACK_IMAGE_HEIGHT,I0),z1.pixelStorei(m.UNPACK_SKIP_PIXELS,P8),z1.pixelStorei(m.UNPACK_SKIP_ROWS,Z6),z1.pixelStorei(m.UNPACK_SKIP_IMAGES,C0),I1===0&&p.generateMipmaps===!0&&p.mipmapsAutoUpdate===!0)m.generateMipmap(g1);z1.unbindTexture()},this.initRenderTarget=function(P){if(o1.get(P).__webglFramebuffer===void 0)s1.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)s1.setTextureCube(P,0);else if(P.isData3DTexture)s1.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)s1.setTexture2DArray(P,0);else s1.setTexture2D(P,0);z1.unbindTexture()},this.resetState=function(){h=0,o=0,f=null,z1.reset(),N1.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return KK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorSpace=M0._getDrawingBufferColorSpace(J),Z.unpackColorSpace=M0._getUnpackColorSpace()}}class hK extends w9{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new v6;J.deleteAttribute("uv");let Z=new m8({side:X6}),$=new m8,K=new s7(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let Q=new c0(J,Z);Q.position.set(-0.757,13.219,0.717),Q.scale.set(31.713,28.305,28.591),this.add(Q);let W=new bJ(J,$,6),H=new q6;H.position.set(-10.906,2.009,1.846),H.rotation.set(0,-0.195,0),H.scale.set(2.328,7.905,4.651),H.updateMatrix(),W.setMatrixAt(0,H.matrix),H.position.set(-5.607,-0.754,-0.758),H.rotation.set(0,0.994,0),H.scale.set(1.97,1.534,3.955),H.updateMatrix(),W.setMatrixAt(1,H.matrix),H.position.set(6.167,0.857,7.803),H.rotation.set(0,0.561,0),H.scale.set(3.927,6.285,3.687),H.updateMatrix(),W.setMatrixAt(2,H.matrix),H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),H.updateMatrix(),W.setMatrixAt(3,H.matrix),H.position.set(2.291,-0.756,-2.621),H.rotation.set(0,-0.286,0),H.scale.set(1.546,1.552,1.496),H.updateMatrix(),W.setMatrixAt(4,H.matrix),H.position.set(-2.193,-0.369,-5.547),H.rotation.set(0,0.516,0),H.scale.set(3.875,3.487,2.986),H.updateMatrix(),W.setMatrixAt(5,H.matrix),this.add(W);let Y=new c0(J,b9(50));Y.position.set(-16.116,14.37,8.208),Y.scale.set(0.1,2.428,2.739),this.add(Y);let X=new c0(J,b9(50));X.position.set(-16.109,18.021,-8.207),X.scale.set(0.1,2.425,2.751),this.add(X);let U=new c0(J,b9(17));U.position.set(14.904,12.198,-1.832),U.scale.set(0.15,4.265,6.331),this.add(U);let G=new c0(J,b9(43));G.position.set(-0.462,8.89,14.52),G.scale.set(4.38,5.441,0.088),this.add(G);let E=new c0(J,b9(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,0.1),this.add(E);let N=new c0(J,b9(100));N.position.set(0,20,0),N.scale.set(1,0.1,1),this.add(N)}dispose(){super.dispose();let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function b9(J){return new iJ({color:0,emissive:16777215,emissiveIntensity:J})}class E8{constructor(J){if(J===void 0)J=[0,0,0,0,0,0,0,0,0];this.elements=J}identity(){let J=this.elements;J[0]=1,J[1]=0,J[2]=0,J[3]=0,J[4]=1,J[5]=0,J[6]=0,J[7]=0,J[8]=1}setZero(){let J=this.elements;J[0]=0,J[1]=0,J[2]=0,J[3]=0,J[4]=0,J[5]=0,J[6]=0,J[7]=0,J[8]=0}setTrace(J){let Z=this.elements;Z[0]=J.x,Z[4]=J.y,Z[8]=J.z}getTrace(J){if(J===void 0)J=new _;let Z=this.elements;return J.x=Z[0],J.y=Z[4],J.z=Z[8],J}vmult(J,Z){if(Z===void 0)Z=new _;let $=this.elements,K=J.x,Q=J.y,W=J.z;return Z.x=$[0]*K+$[1]*Q+$[2]*W,Z.y=$[3]*K+$[4]*Q+$[5]*W,Z.z=$[6]*K+$[7]*Q+$[8]*W,Z}smult(J){for(let Z=0;Z<this.elements.length;Z++)this.elements[Z]*=J}mmult(J,Z){if(Z===void 0)Z=new E8;let $=this.elements,K=J.elements,Q=Z.elements,W=$[0],H=$[1],Y=$[2],X=$[3],U=$[4],G=$[5],E=$[6],N=$[7],F=$[8],R=K[0],M=K[1],O=K[2],D=K[3],I=K[4],B=K[5],V=K[6],k=K[7],z=K[8];return Q[0]=W*R+H*D+Y*V,Q[1]=W*M+H*I+Y*k,Q[2]=W*O+H*B+Y*z,Q[3]=X*R+U*D+G*V,Q[4]=X*M+U*I+G*k,Q[5]=X*O+U*B+G*z,Q[6]=E*R+N*D+F*V,Q[7]=E*M+N*I+F*k,Q[8]=E*O+N*B+F*z,Z}scale(J,Z){if(Z===void 0)Z=new E8;let $=this.elements,K=Z.elements;for(let Q=0;Q!==3;Q++)K[3*Q+0]=J.x*$[3*Q+0],K[3*Q+1]=J.y*$[3*Q+1],K[3*Q+2]=J.z*$[3*Q+2];return Z}solve(J,Z){if(Z===void 0)Z=new _;let $=3,K=4,Q=[],W,H;for(W=0;W<$*K;W++)Q.push(0);for(W=0;W<3;W++)for(H=0;H<3;H++)Q[W+K*H]=this.elements[W+3*H];Q[3]=J.x,Q[7]=J.y,Q[11]=J.z;let Y=3,X=Y,U,G=4,E;do{if(W=X-Y,Q[W+K*W]===0){for(H=W+1;H<X;H++)if(Q[W+K*H]!==0){U=G;do E=G-U,Q[E+K*W]+=Q[E+K*H];while(--U);break}}if(Q[W+K*W]!==0)for(H=W+1;H<X;H++){let N=Q[W+K*H]/Q[W+K*W];U=G;do E=G-U,Q[E+K*H]=E<=W?0:Q[E+K*H]-Q[E+K*W]*N;while(--U)}}while(--Y);if(Z.z=Q[2*K+3]/Q[2*K+2],Z.y=(Q[1*K+3]-Q[1*K+2]*Z.z)/Q[1*K+1],Z.x=(Q[0*K+3]-Q[0*K+2]*Z.z-Q[0*K+1]*Z.y)/Q[0*K+0],isNaN(Z.x)||isNaN(Z.y)||isNaN(Z.z)||Z.x===1/0||Z.y===1/0||Z.z===1/0)throw`Could not solve equation! Got x=[${Z.toString()}], b=[${J.toString()}], A=[${this.toString()}]`;return Z}e(J,Z,$){if($===void 0)return this.elements[Z+3*J];else this.elements[Z+3*J]=$}copy(J){for(let Z=0;Z<J.elements.length;Z++)this.elements[Z]=J.elements[Z];return this}toString(){let J="",Z=",";for(let $=0;$<9;$++)J+=this.elements[$]+Z;return J}reverse(J){if(J===void 0)J=new E8;let Z=3,$=6,K=RO,Q,W;for(Q=0;Q<3;Q++)for(W=0;W<3;W++)K[Q+$*W]=this.elements[Q+3*W];K[3]=1,K[9]=0,K[15]=0,K[4]=0,K[10]=1,K[16]=0,K[5]=0,K[11]=0,K[17]=1;let H=3,Y=H,X,U=$,G;do{if(Q=Y-H,K[Q+$*Q]===0){for(W=Q+1;W<Y;W++)if(K[Q+$*W]!==0){X=U;do G=U-X,K[G+$*Q]+=K[G+$*W];while(--X);break}}if(K[Q+$*Q]!==0)for(W=Q+1;W<Y;W++){let E=K[Q+$*W]/K[Q+$*Q];X=U;do G=U-X,K[G+$*W]=G<=Q?0:K[G+$*W]-K[G+$*Q]*E;while(--X)}}while(--H);Q=2;do{W=Q-1;do{let E=K[Q+$*W]/K[Q+$*Q];X=$;do G=$-X,K[G+$*W]=K[G+$*W]-K[G+$*Q]*E;while(--X)}while(W--)}while(--Q);Q=2;do{let E=1/K[Q+$*Q];X=$;do G=$-X,K[G+$*Q]=K[G+$*Q]*E;while(--X)}while(Q--);Q=2;do{W=2;do{if(G=K[Z+W+$*Q],isNaN(G)||G===1/0)throw`Could not reverse! A=[${this.toString()}]`;J.e(Q,W,G)}while(W--)}while(Q--);return J}setRotationFromQuaternion(J){let{x:Z,y:$,z:K,w:Q}=J,W=Z+Z,H=$+$,Y=K+K,X=Z*W,U=Z*H,G=Z*Y,E=$*H,N=$*Y,F=K*Y,R=Q*W,M=Q*H,O=Q*Y,D=this.elements;return D[0]=1-(E+F),D[1]=U-O,D[2]=G+M,D[3]=U+O,D[4]=1-(X+F),D[5]=N-R,D[6]=G-M,D[7]=N+R,D[8]=1-(X+E),this}transpose(J){if(J===void 0)J=new E8;let Z=this.elements,$=J.elements,K;return $[0]=Z[0],$[4]=Z[4],$[8]=Z[8],K=Z[1],$[1]=Z[3],$[3]=K,K=Z[2],$[2]=Z[6],$[6]=K,K=Z[5],$[5]=Z[7],$[7]=K,J}}var RO=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class _{constructor(J,Z,$){if(J===void 0)J=0;if(Z===void 0)Z=0;if($===void 0)$=0;this.x=J,this.y=Z,this.z=$}cross(J,Z){if(Z===void 0)Z=new _;let{x:$,y:K,z:Q}=J,W=this.x,H=this.y,Y=this.z;return Z.x=H*Q-Y*K,Z.y=Y*$-W*Q,Z.z=W*K-H*$,Z}set(J,Z,$){return this.x=J,this.y=Z,this.z=$,this}setZero(){this.x=this.y=this.z=0}vadd(J,Z){if(Z)Z.x=J.x+this.x,Z.y=J.y+this.y,Z.z=J.z+this.z;else return new _(this.x+J.x,this.y+J.y,this.z+J.z)}vsub(J,Z){if(Z)Z.x=this.x-J.x,Z.y=this.y-J.y,Z.z=this.z-J.z;else return new _(this.x-J.x,this.y-J.y,this.z-J.z)}crossmat(){return new E8([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let J=this.x,Z=this.y,$=this.z,K=Math.sqrt(J*J+Z*Z+$*$);if(K>0){let Q=1/K;this.x*=Q,this.y*=Q,this.z*=Q}else this.x=0,this.y=0,this.z=0;return K}unit(J){if(J===void 0)J=new _;let Z=this.x,$=this.y,K=this.z,Q=Math.sqrt(Z*Z+$*$+K*K);if(Q>0)Q=1/Q,J.x=Z*Q,J.y=$*Q,J.z=K*Q;else J.x=1,J.y=0,J.z=0;return J}length(){let J=this.x,Z=this.y,$=this.z;return Math.sqrt(J*J+Z*Z+$*$)}lengthSquared(){return this.dot(this)}distanceTo(J){let Z=this.x,$=this.y,K=this.z,Q=J.x,W=J.y,H=J.z;return Math.sqrt((Q-Z)*(Q-Z)+(W-$)*(W-$)+(H-K)*(H-K))}distanceSquared(J){let Z=this.x,$=this.y,K=this.z,Q=J.x,W=J.y,H=J.z;return(Q-Z)*(Q-Z)+(W-$)*(W-$)+(H-K)*(H-K)}scale(J,Z){if(Z===void 0)Z=new _;let $=this.x,K=this.y,Q=this.z;return Z.x=J*$,Z.y=J*K,Z.z=J*Q,Z}vmul(J,Z){if(Z===void 0)Z=new _;return Z.x=J.x*this.x,Z.y=J.y*this.y,Z.z=J.z*this.z,Z}addScaledVector(J,Z,$){if($===void 0)$=new _;return $.x=this.x+J*Z.x,$.y=this.y+J*Z.y,$.z=this.z+J*Z.z,$}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(J){if(J===void 0)J=new _;return J.x=-this.x,J.y=-this.y,J.z=-this.z,J}tangents(J,Z){let $=this.length();if($>0){let K=qO,Q=1/$;K.set(this.x*Q,this.y*Q,this.z*Q);let W=MO;if(Math.abs(K.x)<0.9)W.set(1,0,0),K.cross(W,J);else W.set(0,1,0),K.cross(W,J);K.cross(J,Z)}else J.set(1,0,0),Z.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}lerp(J,Z,$){let K=this.x,Q=this.y,W=this.z;$.x=K+(J.x-K)*Z,$.y=Q+(J.y-Q)*Z,$.z=W+(J.z-W)*Z}almostEquals(J,Z){if(Z===void 0)Z=0.000001;if(Math.abs(this.x-J.x)>Z||Math.abs(this.y-J.y)>Z||Math.abs(this.z-J.z)>Z)return!1;return!0}almostZero(J){if(J===void 0)J=0.000001;if(Math.abs(this.x)>J||Math.abs(this.y)>J||Math.abs(this.z)>J)return!1;return!0}isAntiparallelTo(J,Z){return this.negate(vY),vY.almostEquals(J,Z)}clone(){return new _(this.x,this.y,this.z)}}_.ZERO=new _(0,0,0);_.UNIT_X=new _(1,0,0);_.UNIT_Y=new _(0,1,0);_.UNIT_Z=new _(0,0,1);var qO=new _,MO=new _,vY=new _;class y6{constructor(J){if(J===void 0)J={};if(this.lowerBound=new _,this.upperBound=new _,J.lowerBound)this.lowerBound.copy(J.lowerBound);if(J.upperBound)this.upperBound.copy(J.upperBound)}setFromPoints(J,Z,$,K){let Q=this.lowerBound,W=this.upperBound,H=$;if(Q.copy(J[0]),H)H.vmult(Q,Q);W.copy(Q);for(let Y=1;Y<J.length;Y++){let X=J[Y];if(H)H.vmult(X,yY),X=yY;if(X.x>W.x)W.x=X.x;if(X.x<Q.x)Q.x=X.x;if(X.y>W.y)W.y=X.y;if(X.y<Q.y)Q.y=X.y;if(X.z>W.z)W.z=X.z;if(X.z<Q.z)Q.z=X.z}if(Z)Z.vadd(Q,Q),Z.vadd(W,W);if(K)Q.x-=K,Q.y-=K,Q.z-=K,W.x+=K,W.y+=K,W.z+=K;return this}copy(J){return this.lowerBound.copy(J.lowerBound),this.upperBound.copy(J.upperBound),this}clone(){return new y6().copy(this)}extend(J){this.lowerBound.x=Math.min(this.lowerBound.x,J.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,J.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,J.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,J.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,J.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,J.upperBound.z)}overlaps(J){let Z=this.lowerBound,$=this.upperBound,K=J.lowerBound,Q=J.upperBound,W=K.x<=$.x&&$.x<=Q.x||Z.x<=Q.x&&Q.x<=$.x,H=K.y<=$.y&&$.y<=Q.y||Z.y<=Q.y&&Q.y<=$.y,Y=K.z<=$.z&&$.z<=Q.z||Z.z<=Q.z&&Q.z<=$.z;return W&&H&&Y}volume(){let J=this.lowerBound,Z=this.upperBound;return(Z.x-J.x)*(Z.y-J.y)*(Z.z-J.z)}contains(J){let Z=this.lowerBound,$=this.upperBound,K=J.lowerBound,Q=J.upperBound;return Z.x<=K.x&&$.x>=Q.x&&Z.y<=K.y&&$.y>=Q.y&&Z.z<=K.z&&$.z>=Q.z}getCorners(J,Z,$,K,Q,W,H,Y){let X=this.lowerBound,U=this.upperBound;J.copy(X),Z.set(U.x,X.y,X.z),$.set(U.x,U.y,X.z),K.set(X.x,U.y,U.z),Q.set(U.x,X.y,U.z),W.set(X.x,U.y,X.z),H.set(X.x,X.y,U.z),Y.copy(U)}toLocalFrame(J,Z){let $=xY,K=$[0],Q=$[1],W=$[2],H=$[3],Y=$[4],X=$[5],U=$[6],G=$[7];this.getCorners(K,Q,W,H,Y,X,U,G);for(let E=0;E!==8;E++){let N=$[E];J.pointToLocal(N,N)}return Z.setFromPoints($)}toWorldFrame(J,Z){let $=xY,K=$[0],Q=$[1],W=$[2],H=$[3],Y=$[4],X=$[5],U=$[6],G=$[7];this.getCorners(K,Q,W,H,Y,X,U,G);for(let E=0;E!==8;E++){let N=$[E];J.pointToWorld(N,N)}return Z.setFromPoints($)}overlapsRay(J){let{direction:Z,from:$}=J,K=1/Z.x,Q=1/Z.y,W=1/Z.z,H=(this.lowerBound.x-$.x)*K,Y=(this.upperBound.x-$.x)*K,X=(this.lowerBound.y-$.y)*Q,U=(this.upperBound.y-$.y)*Q,G=(this.lowerBound.z-$.z)*W,E=(this.upperBound.z-$.z)*W,N=Math.max(Math.max(Math.min(H,Y),Math.min(X,U)),Math.min(G,E)),F=Math.min(Math.min(Math.max(H,Y),Math.max(X,U)),Math.max(G,E));if(F<0)return!1;if(N>F)return!1;return!0}}var yY=new _,xY=[new _,new _,new _,new _,new _,new _,new _,new _];class cK{constructor(){this.matrix=[]}get(J,Z){let{index:$}=J,{index:K}=Z;if(K>$){let Q=K;K=$,$=Q}return this.matrix[($*($+1)>>1)+K-1]}set(J,Z,$){let{index:K}=J,{index:Q}=Z;if(Q>K){let W=Q;Q=K,K=W}this.matrix[(K*(K+1)>>1)+Q-1]=$?1:0}reset(){for(let J=0,Z=this.matrix.length;J!==Z;J++)this.matrix[J]=0}setNumObjects(J){this.matrix.length=J*(J-1)>>1}}class oK{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if(!$[J].includes(Z))$[J].push(Z);return this}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let $=this._listeners;if($[J]!==void 0&&$[J].includes(Z))return!0;return!1}hasAnyEventListener(J){if(this._listeners===void 0)return!1;return this._listeners[J]!==void 0}removeEventListener(J,Z){if(this._listeners===void 0)return this;let $=this._listeners;if($[J]===void 0)return this;let K=$[J].indexOf(Z);if(K!==-1)$[J].splice(K,1);return this}dispatchEvent(J){if(this._listeners===void 0)return this;let $=this._listeners[J.type];if($!==void 0){J.target=this;for(let K=0,Q=$.length;K<Q;K++)$[K].call(this,J)}return this}}class e0{constructor(J,Z,$,K){if(J===void 0)J=0;if(Z===void 0)Z=0;if($===void 0)$=0;if(K===void 0)K=1;this.x=J,this.y=Z,this.z=$,this.w=K}set(J,Z,$,K){return this.x=J,this.y=Z,this.z=$,this.w=K,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(J,Z){let $=Math.sin(Z*0.5);return this.x=J.x*$,this.y=J.y*$,this.z=J.z*$,this.w=Math.cos(Z*0.5),this}toAxisAngle(J){if(J===void 0)J=new _;this.normalize();let Z=2*Math.acos(this.w),$=Math.sqrt(1-this.w*this.w);if($<0.001)J.x=this.x,J.y=this.y,J.z=this.z;else J.x=this.x/$,J.y=this.y/$,J.z=this.z/$;return[J,Z]}setFromVectors(J,Z){if(J.isAntiparallelTo(Z)){let $=LO,K=VO;J.tangents($,K),this.setFromAxisAngle($,Math.PI)}else{let $=J.cross(Z);this.x=$.x,this.y=$.y,this.z=$.z,this.w=Math.sqrt(J.length()**2*Z.length()**2)+J.dot(Z),this.normalize()}return this}mult(J,Z){if(Z===void 0)Z=new e0;let $=this.x,K=this.y,Q=this.z,W=this.w,H=J.x,Y=J.y,X=J.z,U=J.w;return Z.x=$*U+W*H+K*X-Q*Y,Z.y=K*U+W*Y+Q*H-$*X,Z.z=Q*U+W*X+$*Y-K*H,Z.w=W*U-$*H-K*Y-Q*X,Z}inverse(J){if(J===void 0)J=new e0;let Z=this.x,$=this.y,K=this.z,Q=this.w;this.conjugate(J);let W=1/(Z*Z+$*$+K*K+Q*Q);return J.x*=W,J.y*=W,J.z*=W,J.w*=W,J}conjugate(J){if(J===void 0)J=new e0;return J.x=-this.x,J.y=-this.y,J.z=-this.z,J.w=this.w,J}normalize(){let J=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);if(J===0)this.x=0,this.y=0,this.z=0,this.w=0;else J=1/J,this.x*=J,this.y*=J,this.z*=J,this.w*=J;return this}normalizeFast(){let J=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;if(J===0)this.x=0,this.y=0,this.z=0,this.w=0;else this.x*=J,this.y*=J,this.z*=J,this.w*=J;return this}vmult(J,Z){if(Z===void 0)Z=new _;let{x:$,y:K,z:Q}=J,W=this.x,H=this.y,Y=this.z,X=this.w,U=X*$+H*Q-Y*K,G=X*K+Y*$-W*Q,E=X*Q+W*K-H*$,N=-W*$-H*K-Y*Q;return Z.x=U*X+N*-W+G*-Y-E*-H,Z.y=G*X+N*-H+E*-W-U*-Y,Z.z=E*X+N*-Y+U*-H-G*-W,Z}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w,this}toEuler(J,Z){if(Z===void 0)Z="YZX";let $,K,Q,W=this.x,H=this.y,Y=this.z,X=this.w;switch(Z){case"YZX":let U=W*H+Y*X;if(U>0.499)$=2*Math.atan2(W,X),K=Math.PI/2,Q=0;if(U<-0.499)$=-2*Math.atan2(W,X),K=-Math.PI/2,Q=0;if($===void 0){let G=W*W,E=H*H,N=Y*Y;$=Math.atan2(2*H*X-2*W*Y,1-2*E-2*N),K=Math.asin(2*U),Q=Math.atan2(2*W*X-2*H*Y,1-2*G-2*N)}break;default:throw Error(`Euler order ${Z} not supported yet.`)}J.y=$,J.z=K,J.x=Q}setFromEuler(J,Z,$,K){if(K===void 0)K="XYZ";let Q=Math.cos(J/2),W=Math.cos(Z/2),H=Math.cos($/2),Y=Math.sin(J/2),X=Math.sin(Z/2),U=Math.sin($/2);if(K==="XYZ")this.x=Y*W*H+Q*X*U,this.y=Q*X*H-Y*W*U,this.z=Q*W*U+Y*X*H,this.w=Q*W*H-Y*X*U;else if(K==="YXZ")this.x=Y*W*H+Q*X*U,this.y=Q*X*H-Y*W*U,this.z=Q*W*U-Y*X*H,this.w=Q*W*H+Y*X*U;else if(K==="ZXY")this.x=Y*W*H-Q*X*U,this.y=Q*X*H+Y*W*U,this.z=Q*W*U+Y*X*H,this.w=Q*W*H-Y*X*U;else if(K==="ZYX")this.x=Y*W*H-Q*X*U,this.y=Q*X*H+Y*W*U,this.z=Q*W*U-Y*X*H,this.w=Q*W*H+Y*X*U;else if(K==="YZX")this.x=Y*W*H+Q*X*U,this.y=Q*X*H+Y*W*U,this.z=Q*W*U-Y*X*H,this.w=Q*W*H-Y*X*U;else if(K==="XZY")this.x=Y*W*H-Q*X*U,this.y=Q*X*H-Y*W*U,this.z=Q*W*U+Y*X*H,this.w=Q*W*H+Y*X*U;return this}clone(){return new e0(this.x,this.y,this.z,this.w)}slerp(J,Z,$){if($===void 0)$=new e0;let K=this.x,Q=this.y,W=this.z,H=this.w,Y=J.x,X=J.y,U=J.z,G=J.w,E,N,F,R,M;if(N=K*Y+Q*X+W*U+H*G,N<0)N=-N,Y=-Y,X=-X,U=-U,G=-G;if(1-N>0.000001)E=Math.acos(N),F=Math.sin(E),R=Math.sin((1-Z)*E)/F,M=Math.sin(Z*E)/F;else R=1-Z,M=Z;return $.x=R*K+M*Y,$.y=R*Q+M*X,$.z=R*W+M*U,$.w=R*H+M*G,$}integrate(J,Z,$,K){if(K===void 0)K=new e0;let Q=J.x*$.x,W=J.y*$.y,H=J.z*$.z,Y=this.x,X=this.y,U=this.z,G=this.w,E=Z*0.5;return K.x+=E*(Q*G+W*U-H*X),K.y+=E*(W*G+H*Y-Q*U),K.z+=E*(H*G+Q*X-W*Y),K.w+=E*(-Q*Y-W*X-H*U),K}}var LO=new _,VO=new _,IO={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class h1{constructor(J){if(J===void 0)J={};this.id=h1.idCounter++,this.type=J.type||0,this.boundingSphereRadius=0,this.collisionResponse=J.collisionResponse?J.collisionResponse:!0,this.collisionFilterGroup=J.collisionFilterGroup!==void 0?J.collisionFilterGroup:1,this.collisionFilterMask=J.collisionFilterMask!==void 0?J.collisionFilterMask:-1,this.material=J.material?J.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(J,Z){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(J,Z,$,K){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}h1.idCounter=0;h1.types=IO;class k0{constructor(J){if(J===void 0)J={};if(this.position=new _,this.quaternion=new e0,J.position)this.position.copy(J.position);if(J.quaternion)this.quaternion.copy(J.quaternion)}pointToLocal(J,Z){return k0.pointToLocalFrame(this.position,this.quaternion,J,Z)}pointToWorld(J,Z){return k0.pointToWorldFrame(this.position,this.quaternion,J,Z)}vectorToWorldFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.vmult(J,Z),Z}static pointToLocalFrame(J,Z,$,K){if(K===void 0)K=new _;return $.vsub(J,K),Z.conjugate(bY),bY.vmult(K,K),K}static pointToWorldFrame(J,Z,$,K){if(K===void 0)K=new _;return Z.vmult($,K),K.vadd(J,K),K}static vectorToWorldFrame(J,Z,$){if($===void 0)$=new _;return J.vmult(Z,$),$}static vectorToLocalFrame(J,Z,$,K){if(K===void 0)K=new _;return Z.w*=-1,Z.vmult($,K),Z.w*=-1,K}}var bY=new e0;class p9 extends h1{constructor(J){if(J===void 0)J={};let{vertices:Z=[],faces:$=[],normals:K=[],axes:Q,boundingSphereRadius:W}=J;super({type:h1.types.CONVEXPOLYHEDRON});if(this.vertices=Z,this.faces=$,this.faceNormals=K,this.faceNormals.length===0)this.computeNormals();if(!W)this.updateBoundingSphereRadius();else this.boundingSphereRadius=W;this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=Q?Q.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let J=this.faces,Z=this.vertices,$=this.uniqueEdges;$.length=0;let K=new _;for(let Q=0;Q!==J.length;Q++){let W=J[Q],H=W.length;for(let Y=0;Y!==H;Y++){let X=(Y+1)%H;Z[W[Y]].vsub(Z[W[X]],K),K.normalize();let U=!1;for(let G=0;G!==$.length;G++)if($[G].almostEquals(K)||$[G].almostEquals(K)){U=!0;break}if(!U)$.push(K.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let J=0;J<this.faces.length;J++){for(let K=0;K<this.faces[J].length;K++)if(!this.vertices[this.faces[J][K]])throw Error(`Vertex ${this.faces[J][K]} not found!`);let Z=this.faceNormals[J]||new _;this.getFaceNormal(J,Z),Z.negate(Z),this.faceNormals[J]=Z;let $=this.vertices[this.faces[J][0]];if(Z.dot($)<0){console.error(`.faceNormals[${J}] = Vec3(${Z.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let K=0;K<this.faces[J].length;K++)console.warn(`.vertices[${this.faces[J][K]}] = Vec3(${this.vertices[this.faces[J][K]].toString()})`)}}}getFaceNormal(J,Z){let $=this.faces[J],K=this.vertices[$[0]],Q=this.vertices[$[1]],W=this.vertices[$[2]];p9.computeNormal(K,Q,W,Z)}static computeNormal(J,Z,$,K){let Q=new _,W=new _;if(Z.vsub(J,W),$.vsub(Z,Q),Q.cross(W,K),!K.isZero())K.normalize()}clipAgainstHull(J,Z,$,K,Q,W,H,Y,X){let U=new _,G=-1,E=-Number.MAX_VALUE;for(let F=0;F<$.faces.length;F++){U.copy($.faceNormals[F]),Q.vmult(U,U);let R=U.dot(W);if(R>E)E=R,G=F}let N=[];for(let F=0;F<$.faces[G].length;F++){let R=$.vertices[$.faces[G][F]],M=new _;M.copy(R),Q.vmult(M,M),K.vadd(M,M),N.push(M)}if(G>=0)this.clipFaceAgainstHull(W,J,Z,N,H,Y,X)}findSeparatingAxis(J,Z,$,K,Q,W,H,Y){let X=new _,U=new _,G=new _,E=new _,N=new _,F=new _,R=Number.MAX_VALUE,M=this;if(!M.uniqueAxes){let O=H?H.length:M.faces.length;for(let D=0;D<O;D++){let I=H?H[D]:D;X.copy(M.faceNormals[I]),$.vmult(X,X);let B=M.testSepAxis(X,J,Z,$,K,Q);if(B===!1)return!1;if(B<R)R=B,W.copy(X)}}else for(let O=0;O!==M.uniqueAxes.length;O++){$.vmult(M.uniqueAxes[O],X);let D=M.testSepAxis(X,J,Z,$,K,Q);if(D===!1)return!1;if(D<R)R=D,W.copy(X)}if(!J.uniqueAxes){let O=Y?Y.length:J.faces.length;for(let D=0;D<O;D++){let I=Y?Y[D]:D;U.copy(J.faceNormals[I]),Q.vmult(U,U);let B=M.testSepAxis(U,J,Z,$,K,Q);if(B===!1)return!1;if(B<R)R=B,W.copy(U)}}else for(let O=0;O!==J.uniqueAxes.length;O++){Q.vmult(J.uniqueAxes[O],U);let D=M.testSepAxis(U,J,Z,$,K,Q);if(D===!1)return!1;if(D<R)R=D,W.copy(U)}for(let O=0;O!==M.uniqueEdges.length;O++){$.vmult(M.uniqueEdges[O],E);for(let D=0;D!==J.uniqueEdges.length;D++)if(Q.vmult(J.uniqueEdges[D],N),E.cross(N,F),!F.almostZero()){F.normalize();let I=M.testSepAxis(F,J,Z,$,K,Q);if(I===!1)return!1;if(I<R)R=I,W.copy(F)}}if(K.vsub(Z,G),G.dot(W)>0)W.negate(W);return!0}testSepAxis(J,Z,$,K,Q,W){let H=this;p9.project(H,J,$,K,gK),p9.project(Z,J,Q,W,pK);let Y=gK[0],X=gK[1],U=pK[0],G=pK[1];if(Y<G||U<X)return!1;let E=Y-G,N=U-X;return E<N?E:N}calculateLocalInertia(J,Z){let $=new _,K=new _;this.computeLocalAABB(K,$);let Q=$.x-K.x,W=$.y-K.y,H=$.z-K.z;Z.x=0.08333333333333333*J*(2*W*2*W+2*H*2*H),Z.y=0.08333333333333333*J*(2*Q*2*Q+2*H*2*H),Z.z=0.08333333333333333*J*(2*W*2*W+2*Q*2*Q)}getPlaneConstantOfFace(J){let Z=this.faces[J],$=this.faceNormals[J],K=this.vertices[Z[0]];return-$.dot(K)}clipFaceAgainstHull(J,Z,$,K,Q,W,H){let Y=new _,X=new _,U=new _,G=new _,E=new _,N=new _,F=new _,R=new _,M=this,O=[],D=K,I=O,B=-1,V=Number.MAX_VALUE;for(let A=0;A<M.faces.length;A++){Y.copy(M.faceNormals[A]),$.vmult(Y,Y);let w=Y.dot(J);if(w<V)V=w,B=A}if(B<0)return;let k=M.faces[B];k.connectedFaces=[];for(let A=0;A<M.faces.length;A++)for(let w=0;w<M.faces[A].length;w++)if(k.indexOf(M.faces[A][w])!==-1&&A!==B&&k.connectedFaces.indexOf(A)===-1)k.connectedFaces.push(A);let z=k.length;for(let A=0;A<z;A++){let w=M.vertices[k[A]],T=M.vertices[k[(A+1)%z]];w.vsub(T,X),U.copy(X),$.vmult(U,U),Z.vadd(U,U),G.copy(this.faceNormals[B]),$.vmult(G,G),Z.vadd(G,G),U.cross(G,E),E.negate(E),N.copy(w),$.vmult(N,N),Z.vadd(N,N);let j=k.connectedFaces[A];F.copy(this.faceNormals[j]);let y=this.getPlaneConstantOfFace(j);R.copy(F),$.vmult(R,R);let x=y-R.dot(Z);this.clipFaceAgainstPlane(D,I,R,x);while(D.length)D.shift();while(I.length)D.push(I.shift())}F.copy(this.faceNormals[B]);let q=this.getPlaneConstantOfFace(B);R.copy(F),$.vmult(R,R);let L=q-R.dot(Z);for(let A=0;A<D.length;A++){let w=R.dot(D[A])+L;if(w<=Q)console.log(`clamped: depth=${w} to minDist=${Q}`),w=Q;if(w<=W){let T=D[A];if(w<=0.000001){let j={point:T,normal:R,depth:w};H.push(j)}}}}clipFaceAgainstPlane(J,Z,$,K){let Q,W,H=J.length;if(H<2)return Z;let Y=J[J.length-1],X=J[0];Q=$.dot(Y)+K;for(let U=0;U<H;U++){if(X=J[U],W=$.dot(X)+K,Q<0)if(W<0){let G=new _;G.copy(X),Z.push(G)}else{let G=new _;Y.lerp(X,Q/(Q-W),G),Z.push(G)}else if(W<0){let G=new _;Y.lerp(X,Q/(Q-W),G),Z.push(G),Z.push(X)}Y=X,Q=W}return Z}computeWorldVertices(J,Z){while(this.worldVertices.length<this.vertices.length)this.worldVertices.push(new _);let $=this.vertices,K=this.worldVertices;for(let Q=0;Q!==this.vertices.length;Q++)Z.vmult($[Q],K[Q]),J.vadd(K[Q],K[Q]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(J,Z){let $=this.vertices;J.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),Z.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let K=0;K<this.vertices.length;K++){let Q=$[K];if(Q.x<J.x)J.x=Q.x;else if(Q.x>Z.x)Z.x=Q.x;if(Q.y<J.y)J.y=Q.y;else if(Q.y>Z.y)Z.y=Q.y;if(Q.z<J.z)J.z=Q.z;else if(Q.z>Z.z)Z.z=Q.z}}computeWorldFaceNormals(J){let Z=this.faceNormals.length;while(this.worldFaceNormals.length<Z)this.worldFaceNormals.push(new _);let $=this.faceNormals,K=this.worldFaceNormals;for(let Q=0;Q!==Z;Q++)J.vmult($[Q],K[Q]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let J=0,Z=this.vertices;for(let $=0;$!==Z.length;$++){let K=Z[$].lengthSquared();if(K>J)J=K}this.boundingSphereRadius=Math.sqrt(J)}calculateWorldAABB(J,Z,$,K){let Q=this.vertices,W,H,Y,X,U,G,E=new _;for(let N=0;N<Q.length;N++){E.copy(Q[N]),Z.vmult(E,E),J.vadd(E,E);let F=E;if(W===void 0||F.x<W)W=F.x;if(X===void 0||F.x>X)X=F.x;if(H===void 0||F.y<H)H=F.y;if(U===void 0||F.y>U)U=F.y;if(Y===void 0||F.z<Y)Y=F.z;if(G===void 0||F.z>G)G=F.z}$.set(W,H,Y),K.set(X,U,G)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(J){if(J===void 0)J=new _;let Z=this.vertices;for(let $=0;$<Z.length;$++)J.vadd(Z[$],J);return J.scale(1/Z.length,J),J}transformAllPoints(J,Z){let $=this.vertices.length,K=this.vertices;if(Z){for(let Q=0;Q<$;Q++){let W=K[Q];Z.vmult(W,W)}for(let Q=0;Q<this.faceNormals.length;Q++){let W=this.faceNormals[Q];Z.vmult(W,W)}}if(J)for(let Q=0;Q<$;Q++){let W=K[Q];W.vadd(J,W)}}pointIsInside(J){let Z=this.vertices,$=this.faces,K=this.faceNormals,Q=null,W=new _;this.getAveragePointLocal(W);for(let H=0;H<this.faces.length;H++){let Y=K[H],X=Z[$[H][0]],U=new _;J.vsub(X,U);let G=Y.dot(U),E=new _;W.vsub(X,E);let N=Y.dot(E);if(G<0&&N>0||G>0&&N<0)return!1}return-1}static project(J,Z,$,K,Q){let W=J.vertices.length,H=zO,Y=0,X=0,U=kO,G=J.vertices;U.setZero(),k0.vectorToLocalFrame($,K,Z,H),k0.pointToLocalFrame($,K,U,U);let E=U.dot(H);X=Y=G[0].dot(H);for(let N=1;N<W;N++){let F=G[N].dot(H);if(F>Y)Y=F;if(F<X)X=F}if(X-=E,Y-=E,X>Y){let N=X;X=Y,Y=N}Q[0]=Y,Q[1]=X}}var gK=[],pK=[],BO=new _,zO=new _,kO=new _;class x6 extends h1{constructor(J){super({type:h1.types.BOX});this.halfExtents=J,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let J=this.halfExtents.x,Z=this.halfExtents.y,$=this.halfExtents.z,K=_,Q=[new K(-J,-Z,-$),new K(J,-Z,-$),new K(J,Z,-$),new K(-J,Z,-$),new K(-J,-Z,$),new K(J,-Z,$),new K(J,Z,$),new K(-J,Z,$)],W=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],H=[new K(0,0,1),new K(0,1,0),new K(1,0,0)],Y=new p9({vertices:Q,faces:W,axes:H});this.convexPolyhedronRepresentation=Y,Y.material=this.material}calculateLocalInertia(J,Z){if(Z===void 0)Z=new _;return x6.calculateInertia(this.halfExtents,J,Z),Z}static calculateInertia(J,Z,$){let K=J;$.x=0.08333333333333333*Z*(2*K.y*2*K.y+2*K.z*2*K.z),$.y=0.08333333333333333*Z*(2*K.x*2*K.x+2*K.z*2*K.z),$.z=0.08333333333333333*Z*(2*K.y*2*K.y+2*K.x*2*K.x)}getSideNormals(J,Z){let $=J,K=this.halfExtents;if($[0].set(K.x,0,0),$[1].set(0,K.y,0),$[2].set(0,0,K.z),$[3].set(-K.x,0,0),$[4].set(0,-K.y,0),$[5].set(0,0,-K.z),Z!==void 0)for(let Q=0;Q!==$.length;Q++)Z.vmult($[Q],$[Q]);return $}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(J,Z,$){let K=this.halfExtents,Q=[[K.x,K.y,K.z],[-K.x,K.y,K.z],[-K.x,-K.y,K.z],[-K.x,-K.y,-K.z],[K.x,-K.y,-K.z],[K.x,K.y,-K.z],[-K.x,K.y,-K.z],[K.x,-K.y,K.z]];for(let W=0;W<Q.length;W++)E7.set(Q[W][0],Q[W][1],Q[W][2]),Z.vmult(E7,E7),J.vadd(E7,E7),$(E7.x,E7.y,E7.z)}calculateWorldAABB(J,Z,$,K){let Q=this.halfExtents;I8[0].set(Q.x,Q.y,Q.z),I8[1].set(-Q.x,Q.y,Q.z),I8[2].set(-Q.x,-Q.y,Q.z),I8[3].set(-Q.x,-Q.y,-Q.z),I8[4].set(Q.x,-Q.y,-Q.z),I8[5].set(Q.x,Q.y,-Q.z),I8[6].set(-Q.x,Q.y,-Q.z),I8[7].set(Q.x,-Q.y,Q.z);let W=I8[0];Z.vmult(W,W),J.vadd(W,W),K.copy(W),$.copy(W);for(let H=1;H<8;H++){let Y=I8[H];Z.vmult(Y,Y),J.vadd(Y,Y);let{x:X,y:U,z:G}=Y;if(X>K.x)K.x=X;if(U>K.y)K.y=U;if(G>K.z)K.z=G;if(X<$.x)$.x=X;if(U<$.y)$.y=U;if(G<$.z)$.z=G}}}var E7=new _,I8=[new _,new _,new _,new _,new _,new _,new _,new _],aK={DYNAMIC:1,STATIC:2,KINEMATIC:4},rK={AWAKE:0,SLEEPY:1,SLEEPING:2};class v1 extends oK{constructor(J){if(J===void 0)J={};super();if(this.id=v1.idCounter++,this.index=-1,this.world=null,this.vlambda=new _,this.collisionFilterGroup=typeof J.collisionFilterGroup==="number"?J.collisionFilterGroup:1,this.collisionFilterMask=typeof J.collisionFilterMask==="number"?J.collisionFilterMask:-1,this.collisionResponse=typeof J.collisionResponse==="boolean"?J.collisionResponse:!0,this.position=new _,this.previousPosition=new _,this.interpolatedPosition=new _,this.initPosition=new _,J.position)this.position.copy(J.position),this.previousPosition.copy(J.position),this.interpolatedPosition.copy(J.position),this.initPosition.copy(J.position);if(this.velocity=new _,J.velocity)this.velocity.copy(J.velocity);this.initVelocity=new _,this.force=new _;let Z=typeof J.mass==="number"?J.mass:0;if(this.mass=Z,this.invMass=Z>0?1/Z:0,this.material=J.material||null,this.linearDamping=typeof J.linearDamping==="number"?J.linearDamping:0.01,this.type=Z<=0?v1.STATIC:v1.DYNAMIC,typeof J.type===typeof v1.STATIC)this.type=J.type;if(this.allowSleep=typeof J.allowSleep<"u"?J.allowSleep:!0,this.sleepState=v1.AWAKE,this.sleepSpeedLimit=typeof J.sleepSpeedLimit<"u"?J.sleepSpeedLimit:0.1,this.sleepTimeLimit=typeof J.sleepTimeLimit<"u"?J.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new _,this.quaternion=new e0,this.initQuaternion=new e0,this.previousQuaternion=new e0,this.interpolatedQuaternion=new e0,J.quaternion)this.quaternion.copy(J.quaternion),this.initQuaternion.copy(J.quaternion),this.previousQuaternion.copy(J.quaternion),this.interpolatedQuaternion.copy(J.quaternion);if(this.angularVelocity=new _,J.angularVelocity)this.angularVelocity.copy(J.angularVelocity);if(this.initAngularVelocity=new _,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new _,this.invInertia=new _,this.invInertiaWorld=new E8,this.invMassSolve=0,this.invInertiaSolve=new _,this.invInertiaWorldSolve=new E8,this.fixedRotation=typeof J.fixedRotation<"u"?J.fixedRotation:!1,this.angularDamping=typeof J.angularDamping<"u"?J.angularDamping:0.01,this.linearFactor=new _(1,1,1),J.linearFactor)this.linearFactor.copy(J.linearFactor);if(this.angularFactor=new _(1,1,1),J.angularFactor)this.angularFactor.copy(J.angularFactor);if(this.aabb=new y6,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new _,this.isTrigger=Boolean(J.isTrigger),J.shape)this.addShape(J.shape);this.updateMassProperties()}wakeUp(){let J=this.sleepState;if(this.sleepState=v1.AWAKE,this.wakeUpAfterNarrowphase=!1,J===v1.SLEEPING)this.dispatchEvent(v1.wakeupEvent)}sleep(){this.sleepState=v1.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(J){if(this.allowSleep){let Z=this.sleepState,$=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),K=this.sleepSpeedLimit**2;if(Z===v1.AWAKE&&$<K)this.sleepState=v1.SLEEPY,this.timeLastSleepy=J,this.dispatchEvent(v1.sleepyEvent);else if(Z===v1.SLEEPY&&$>K)this.wakeUp();else if(Z===v1.SLEEPY&&J-this.timeLastSleepy>this.sleepTimeLimit)this.sleep(),this.dispatchEvent(v1.sleepEvent)}}updateSolveMassProperties(){if(this.sleepState===v1.SLEEPING||this.type===v1.KINEMATIC)this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero();else this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld)}pointToLocalFrame(J,Z){if(Z===void 0)Z=new _;return J.vsub(this.position,Z),this.quaternion.conjugate().vmult(Z,Z),Z}vectorToLocalFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.conjugate().vmult(J,Z),Z}pointToWorldFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.vmult(J,Z),Z.vadd(this.position,Z),Z}vectorToWorldFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.vmult(J,Z),Z}addShape(J,Z,$){let K=new _,Q=new e0;if(Z)K.copy(Z);if($)Q.copy($);return this.shapes.push(J),this.shapeOffsets.push(K),this.shapeOrientations.push(Q),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,J.body=this,this}removeShape(J){let Z=this.shapes.indexOf(J);if(Z===-1)return console.warn("Shape does not belong to the body"),this;return this.shapes.splice(Z,1),this.shapeOffsets.splice(Z,1),this.shapeOrientations.splice(Z,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,J.body=null,this}updateBoundingRadius(){let J=this.shapes,Z=this.shapeOffsets,$=J.length,K=0;for(let Q=0;Q!==$;Q++){let W=J[Q];W.updateBoundingSphereRadius();let H=Z[Q].length(),Y=W.boundingSphereRadius;if(H+Y>K)K=H+Y}this.boundingRadius=K}updateAABB(){let J=this.shapes,Z=this.shapeOffsets,$=this.shapeOrientations,K=J.length,Q=CO,W=_O,H=this.quaternion,Y=this.aabb,X=PO;for(let U=0;U!==K;U++){let G=J[U];if(H.vmult(Z[U],Q),Q.vadd(this.position,Q),H.mult($[U],W),G.calculateWorldAABB(Q,W,X.lowerBound,X.upperBound),U===0)Y.copy(X);else Y.extend(X)}this.aabbNeedsUpdate=!1}updateInertiaWorld(J){let Z=this.invInertia;if(Z.x===Z.y&&Z.y===Z.z&&!J);else{let $=AO,K=TO;$.setRotationFromQuaternion(this.quaternion),$.transpose(K),$.scale(Z,$),$.mmult(K,this.invInertiaWorld)}}applyForce(J,Z){if(Z===void 0)Z=new _;if(this.type!==v1.DYNAMIC)return;if(this.sleepState===v1.SLEEPING)this.wakeUp();let $=SO;Z.cross(J,$),this.force.vadd(J,this.force),this.torque.vadd($,this.torque)}applyLocalForce(J,Z){if(Z===void 0)Z=new _;if(this.type!==v1.DYNAMIC)return;let $=jO,K=fO;this.vectorToWorldFrame(J,$),this.vectorToWorldFrame(Z,K),this.applyForce($,K)}applyTorque(J){if(this.type!==v1.DYNAMIC)return;if(this.sleepState===v1.SLEEPING)this.wakeUp();this.torque.vadd(J,this.torque)}applyImpulse(J,Z){if(Z===void 0)Z=new _;if(this.type!==v1.DYNAMIC)return;if(this.sleepState===v1.SLEEPING)this.wakeUp();let $=Z,K=vO;K.copy(J),K.scale(this.invMass,K),this.velocity.vadd(K,this.velocity);let Q=yO;$.cross(J,Q),this.invInertiaWorld.vmult(Q,Q),this.angularVelocity.vadd(Q,this.angularVelocity)}applyLocalImpulse(J,Z){if(Z===void 0)Z=new _;if(this.type!==v1.DYNAMIC)return;let $=xO,K=bO;this.vectorToWorldFrame(J,$),this.vectorToWorldFrame(Z,K),this.applyImpulse($,K)}updateMassProperties(){let J=hO;this.invMass=this.mass>0?1/this.mass:0;let Z=this.inertia,$=this.fixedRotation;this.updateAABB(),J.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),x6.calculateInertia(J,this.mass,Z),this.invInertia.set(Z.x>0&&!$?1/Z.x:0,Z.y>0&&!$?1/Z.y:0,Z.z>0&&!$?1/Z.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(J,Z){let $=new _;return J.vsub(this.position,$),this.angularVelocity.cross($,Z),this.velocity.vadd(Z,Z),Z}integrate(J,Z,$){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===v1.DYNAMIC||this.type===v1.KINEMATIC)||this.sleepState===v1.SLEEPING)return;let K=this.velocity,Q=this.angularVelocity,W=this.position,H=this.force,Y=this.torque,X=this.quaternion,U=this.invMass,G=this.invInertiaWorld,E=this.linearFactor,N=U*J;K.x+=H.x*N*E.x,K.y+=H.y*N*E.y,K.z+=H.z*N*E.z;let F=G.elements,R=this.angularFactor,M=Y.x*R.x,O=Y.y*R.y,D=Y.z*R.z;if(Q.x+=J*(F[0]*M+F[1]*O+F[2]*D),Q.y+=J*(F[3]*M+F[4]*O+F[5]*D),Q.z+=J*(F[6]*M+F[7]*O+F[8]*D),W.x+=K.x*J,W.y+=K.y*J,W.z+=K.z*J,X.integrate(this.angularVelocity,J,this.angularFactor,X),Z)if($)X.normalizeFast();else X.normalize();this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}v1.idCounter=0;v1.COLLIDE_EVENT_NAME="collide";v1.DYNAMIC=aK.DYNAMIC;v1.STATIC=aK.STATIC;v1.KINEMATIC=aK.KINEMATIC;v1.AWAKE=rK.AWAKE;v1.SLEEPY=rK.SLEEPY;v1.SLEEPING=rK.SLEEPING;v1.wakeupEvent={type:"wakeup"};v1.sleepyEvent={type:"sleepy"};v1.sleepEvent={type:"sleep"};var CO=new _,_O=new e0,PO=new y6,AO=new E8,TO=new E8,wO=new E8,SO=new _,jO=new _,fO=new _,vO=new _,yO=new _,xO=new _,bO=new _,hO=new _;class oY{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(J,Z,$){throw Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(J,Z){if((J.collisionFilterGroup&Z.collisionFilterMask)===0||(Z.collisionFilterGroup&J.collisionFilterMask)===0)return!1;if(((J.type&v1.STATIC)!==0||J.sleepState===v1.SLEEPING)&&((Z.type&v1.STATIC)!==0||Z.sleepState===v1.SLEEPING))return!1;return!0}intersectionTest(J,Z,$,K){if(this.useBoundingBoxes)this.doBoundingBoxBroadphase(J,Z,$,K);else this.doBoundingSphereBroadphase(J,Z,$,K)}doBoundingSphereBroadphase(J,Z,$,K){let Q=gO;Z.position.vsub(J.position,Q);let W=(J.boundingRadius+Z.boundingRadius)**2;if(Q.lengthSquared()<W)$.push(J),K.push(Z)}doBoundingBoxBroadphase(J,Z,$,K){if(J.aabbNeedsUpdate)J.updateAABB();if(Z.aabbNeedsUpdate)Z.updateAABB();if(J.aabb.overlaps(Z.aabb))$.push(J),K.push(Z)}makePairsUnique(J,Z){let $=pO,K=mO,Q=uO,W=J.length;for(let H=0;H!==W;H++)K[H]=J[H],Q[H]=Z[H];J.length=0,Z.length=0;for(let H=0;H!==W;H++){let Y=K[H].id,X=Q[H].id,U=Y<X?`${Y},${X}`:`${X},${Y}`;$[U]=H,$.keys.push(U)}for(let H=0;H!==$.keys.length;H++){let Y=$.keys.pop(),X=$[Y];J.push(K[X]),Z.push(Q[X]),delete $[Y]}}setWorld(J){}static boundingSphereCheck(J,Z){let $=new _;J.position.vsub(Z.position,$);let K=J.shapes[0],Q=Z.shapes[0];return Math.pow(K.boundingSphereRadius+Q.boundingSphereRadius,2)>$.lengthSquared()}aabbQuery(J,Z,$){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}var gO=new _;new _;new e0;new _;var pO={keys:[]},mO=[],uO=[];new _;var I2=new _;new _;class aY extends oY{constructor(){super()}collisionPairs(J,Z,$){let K=J.bodies,Q=K.length,W,H;for(let Y=0;Y!==Q;Y++)for(let X=0;X!==Y;X++){if(W=K[Y],H=K[X],!this.needBroadphaseCollision(W,H))continue;this.intersectionTest(W,H,Z,$)}}aabbQuery(J,Z,$){if($===void 0)$=[];for(let K=0;K<J.bodies.length;K++){let Q=J.bodies[K];if(Q.aabbNeedsUpdate)Q.updateAABB();if(Q.aabb.overlaps(Z))$.push(Q)}return $}}class f5{constructor(){this.rayFromWorld=new _,this.rayToWorld=new _,this.hitNormalWorld=new _,this.hitPointWorld=new _,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(J,Z,$,K,Q,W,H){this.rayFromWorld.copy(J),this.rayToWorld.copy(Z),this.hitNormalWorld.copy($),this.hitPointWorld.copy(K),this.shape=Q,this.body=W,this.distance=H}}var rY,tY,eY,JX,ZX,$X,KX,tK={CLOSEST:1,ANY:2,ALL:4};rY=h1.types.SPHERE;tY=h1.types.PLANE;eY=h1.types.BOX;JX=h1.types.CYLINDER;ZX=h1.types.CONVEXPOLYHEDRON;$X=h1.types.HEIGHTFIELD;KX=h1.types.TRIMESH;class t0{get[rY](){return this._intersectSphere}get[tY](){return this._intersectPlane}get[eY](){return this._intersectBox}get[JX](){return this._intersectConvex}get[ZX](){return this._intersectConvex}get[$X](){return this._intersectHeightfield}get[KX](){return this._intersectTrimesh}constructor(J,Z){if(J===void 0)J=new _;if(Z===void 0)Z=new _;this.from=J.clone(),this.to=Z.clone(),this.direction=new _,this.precision=0.0001,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=t0.ANY,this.result=new f5,this.hasHit=!1,this.callback=($)=>{}}intersectWorld(J,Z){if(this.mode=Z.mode||t0.ANY,this.result=Z.result||new f5,this.skipBackfaces=!!Z.skipBackfaces,this.collisionFilterMask=typeof Z.collisionFilterMask<"u"?Z.collisionFilterMask:-1,this.collisionFilterGroup=typeof Z.collisionFilterGroup<"u"?Z.collisionFilterGroup:-1,this.checkCollisionResponse=typeof Z.checkCollisionResponse<"u"?Z.checkCollisionResponse:!0,Z.from)this.from.copy(Z.from);if(Z.to)this.to.copy(Z.to);return this.callback=Z.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(hY),mK.length=0,J.broadphase.aabbQuery(J,hY,mK),this.intersectBodies(mK),this.hasHit}intersectBody(J,Z){if(Z)this.result=Z,this.updateDirection();let $=this.checkCollisionResponse;if($&&!J.collisionResponse)return;if((this.collisionFilterGroup&J.collisionFilterMask)===0||(J.collisionFilterGroup&this.collisionFilterMask)===0)return;let K=lO,Q=dO;for(let W=0,H=J.shapes.length;W<H;W++){let Y=J.shapes[W];if($&&!Y.collisionResponse)continue;if(J.quaternion.mult(J.shapeOrientations[W],Q),J.quaternion.vmult(J.shapeOffsets[W],K),K.vadd(J.position,K),this.intersectShape(Y,Q,K,J),this.result.shouldStop)break}}intersectBodies(J,Z){if(Z)this.result=Z,this.updateDirection();for(let $=0,K=J.length;!this.result.shouldStop&&$<K;$++)this.intersectBody(J[$])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(J,Z,$,K){let Q=this.from;if(HR(Q,this.direction,$)>J.boundingSphereRadius)return;let H=this[J.type];if(H)H.call(this,J,Z,$,K,J)}_intersectBox(J,Z,$,K,Q){return this._intersectConvex(J.convexPolyhedronRepresentation,Z,$,K,Q)}_intersectPlane(J,Z,$,K,Q){let W=this.from,H=this.to,Y=this.direction,X=new _(0,0,1);Z.vmult(X,X);let U=new _;W.vsub($,U);let G=U.dot(X);H.vsub($,U);let E=U.dot(X);if(G*E>0)return;if(W.distanceTo(H)<G)return;let N=X.dot(Y);if(Math.abs(N)<this.precision)return;let F=new _,R=new _,M=new _;W.vsub($,F);let O=-X.dot(F)/N;Y.scale(O,R),W.vadd(R,M),this.reportIntersection(X,M,Q,K,-1)}getAABB(J){let{lowerBound:Z,upperBound:$}=J,K=this.to,Q=this.from;Z.x=Math.min(K.x,Q.x),Z.y=Math.min(K.y,Q.y),Z.z=Math.min(K.z,Q.z),$.x=Math.max(K.x,Q.x),$.y=Math.max(K.y,Q.y),$.z=Math.max(K.z,Q.z)}_intersectHeightfield(J,Z,$,K,Q){J.data,J.elementSize;let W=cO;W.from.copy(this.from),W.to.copy(this.to),k0.pointToLocalFrame($,Z,W.from,W.from),k0.pointToLocalFrame($,Z,W.to,W.to),W.updateDirection();let H=nO,Y,X,U,G;Y=X=0,U=G=J.data.length-1;let E=new y6;W.getAABB(E),J.getIndexOfPosition(E.lowerBound.x,E.lowerBound.y,H,!0),Y=Math.max(Y,H[0]),X=Math.max(X,H[1]),J.getIndexOfPosition(E.upperBound.x,E.upperBound.y,H,!0),U=Math.min(U,H[0]+1),G=Math.min(G,H[1]+1);for(let N=Y;N<U;N++)for(let F=X;F<G;F++){if(this.result.shouldStop)return;if(J.getAabbAtIndex(N,F,E),!E.overlapsRay(W))continue;if(J.getConvexTrianglePillar(N,F,!1),k0.pointToWorldFrame($,Z,J.pillarOffset,XZ),this._intersectConvex(J.pillarConvex,Z,XZ,K,Q,gY),this.result.shouldStop)return;J.getConvexTrianglePillar(N,F,!0),k0.pointToWorldFrame($,Z,J.pillarOffset,XZ),this._intersectConvex(J.pillarConvex,Z,XZ,K,Q,gY)}}_intersectSphere(J,Z,$,K,Q){let W=this.from,H=this.to,Y=J.radius,X=(H.x-W.x)**2+(H.y-W.y)**2+(H.z-W.z)**2,U=2*((H.x-W.x)*(W.x-$.x)+(H.y-W.y)*(W.y-$.y)+(H.z-W.z)*(W.z-$.z)),G=(W.x-$.x)**2+(W.y-$.y)**2+(W.z-$.z)**2-Y**2,E=U**2-4*X*G,N=sO,F=iO;if(E<0)return;else if(E===0)W.lerp(H,E,N),N.vsub($,F),F.normalize(),this.reportIntersection(F,N,Q,K,-1);else{let R=(-U-Math.sqrt(E))/(2*X),M=(-U+Math.sqrt(E))/(2*X);if(R>=0&&R<=1)W.lerp(H,R,N),N.vsub($,F),F.normalize(),this.reportIntersection(F,N,Q,K,-1);if(this.result.shouldStop)return;if(M>=0&&M<=1)W.lerp(H,M,N),N.vsub($,F),F.normalize(),this.reportIntersection(F,N,Q,K,-1)}}_intersectConvex(J,Z,$,K,Q,W){let H=oO,Y=pY,X=W&&W.faceList||null,U=J.faces,G=J.vertices,E=J.faceNormals,N=this.direction,F=this.from,R=this.to,M=F.distanceTo(R),O=X?X.length:U.length,D=this.result;for(let I=0;!D.shouldStop&&I<O;I++){let B=X?X[I]:I,V=U[B],k=E[B],z=Z,q=$;Y.copy(G[V[0]]),z.vmult(Y,Y),Y.vadd(q,Y),Y.vsub(F,Y),z.vmult(k,H);let L=N.dot(H);if(Math.abs(L)<this.precision)continue;let A=H.dot(Y)/L;if(A<0)continue;N.scale(A,k6),k6.vadd(F,k6),G8.copy(G[V[0]]),z.vmult(G8,G8),q.vadd(G8,G8);for(let w=1;!D.shouldStop&&w<V.length-1;w++){B8.copy(G[V[w]]),z8.copy(G[V[w+1]]),z.vmult(B8,B8),z.vmult(z8,z8),q.vadd(B8,B8),q.vadd(z8,z8);let T=k6.distanceTo(F);if(!(t0.pointInTriangle(k6,G8,B8,z8)||t0.pointInTriangle(k6,B8,G8,z8))||T>M)continue;this.reportIntersection(H,k6,Q,K,B)}}}_intersectTrimesh(J,Z,$,K,Q,W){let H=tO,Y=QR,X=WR,U=pY,G=eO,E=JR,N=ZR,F=KR,R=$R,M=J.indices;J.vertices;let O=this.from,D=this.to,I=this.direction;X.position.copy($),X.quaternion.copy(Z),k0.vectorToLocalFrame($,Z,I,G),k0.pointToLocalFrame($,Z,O,E),k0.pointToLocalFrame($,Z,D,N),N.x*=J.scale.x,N.y*=J.scale.y,N.z*=J.scale.z,E.x*=J.scale.x,E.y*=J.scale.y,E.z*=J.scale.z,N.vsub(E,G),G.normalize();let B=E.distanceSquared(N);J.tree.rayQuery(this,X,Y);for(let V=0,k=Y.length;!this.result.shouldStop&&V!==k;V++){let z=Y[V];J.getNormal(z,H),J.getVertex(M[z*3],G8),G8.vsub(E,U);let q=G.dot(H),L=H.dot(U)/q;if(L<0)continue;G.scale(L,k6),k6.vadd(E,k6),J.getVertex(M[z*3+1],B8),J.getVertex(M[z*3+2],z8);let A=k6.distanceSquared(E);if(!(t0.pointInTriangle(k6,B8,G8,z8)||t0.pointInTriangle(k6,G8,B8,z8))||A>B)continue;k0.vectorToWorldFrame(Z,H,R),k0.pointToWorldFrame($,Z,k6,F),this.reportIntersection(R,F,Q,K,z)}Y.length=0}reportIntersection(J,Z,$,K,Q){let W=this.from,H=this.to,Y=W.distanceTo(Z),X=this.result;if(this.skipBackfaces&&J.dot(this.direction)>0)return;switch(X.hitFaceIndex=typeof Q<"u"?Q:-1,this.mode){case t0.ALL:this.hasHit=!0,X.set(W,H,J,Z,$,K,Y),X.hasHit=!0,this.callback(X);break;case t0.CLOSEST:if(Y<X.distance||!X.hasHit)this.hasHit=!0,X.hasHit=!0,X.set(W,H,J,Z,$,K,Y);break;case t0.ANY:this.hasHit=!0,X.hasHit=!0,X.set(W,H,J,Z,$,K,Y),X.shouldStop=!0;break}}static pointInTriangle(J,Z,$,K){K.vsub(Z,o7),$.vsub(Z,T5),J.vsub(Z,uK);let Q=o7.dot(o7),W=o7.dot(T5),H=o7.dot(uK),Y=T5.dot(T5),X=T5.dot(uK),U,G;return(U=Y*H-W*X)>=0&&(G=Q*X-W*H)>=0&&U+G<Q*Y-W*W}}t0.CLOSEST=tK.CLOSEST;t0.ANY=tK.ANY;t0.ALL=tK.ALL;var hY=new y6,mK=[],T5=new _,uK=new _,lO=new _,dO=new e0,k6=new _,G8=new _,B8=new _,z8=new _;new _;new f5;var gY={faceList:[0]},XZ=new _,cO=new t0,nO=[],sO=new _,iO=new _,oO=new _,aO=new _,rO=new _,pY=new _,tO=new _,eO=new _,JR=new _,ZR=new _,$R=new _,KR=new _;new y6;var QR=[],WR=new k0,o7=new _,UZ=new _;function HR(J,Z,$){$.vsub(J,o7);let K=o7.dot(Z);return Z.scale(K,UZ),UZ.vadd(J,UZ),$.distanceTo(UZ)}class eK{static defaults(J,Z){if(J===void 0)J={};for(let $ in Z)if(!($ in J))J[$]=Z[$];return J}}class JQ{constructor(J,Z,$){if($===void 0)$={};if($=eK.defaults($,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=J,this.bodyB=Z,this.id=JQ.idCounter++,this.collideConnected=$.collideConnected,$.wakeUpBodies){if(J)J.wakeUp();if(Z)Z.wakeUp()}}update(){throw Error("method update() not implmemented in this Constraint subclass!")}enable(){let J=this.equations;for(let Z=0;Z<J.length;Z++)J[Z].enabled=!0}disable(){let J=this.equations;for(let Z=0;Z<J.length;Z++)J[Z].enabled=!1}}JQ.idCounter=0;class nK{constructor(){this.spatial=new _,this.rotational=new _}multiplyElement(J){return J.spatial.dot(this.spatial)+J.rotational.dot(this.rotational)}multiplyVectors(J,Z){return J.dot(this.spatial)+Z.dot(this.rotational)}}class v5{constructor(J,Z,$,K){if($===void 0)$=-1e6;if(K===void 0)K=1e6;this.id=v5.idCounter++,this.minForce=$,this.maxForce=K,this.bi=J,this.bj=Z,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new nK,this.jacobianElementB=new nK,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,0.016666666666666666)}setSpookParams(J,Z,$){let K=Z,Q=J,W=$;this.a=4/(W*(1+4*K)),this.b=4*K/(1+4*K),this.eps=4/(W*W*Q*(1+4*K))}computeB(J,Z,$){let K=this.computeGW(),Q=this.computeGq(),W=this.computeGiMf();return-Q*J-K*Z-W*$}computeGq(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.position,W=K.position;return J.spatial.dot(Q)+Z.spatial.dot(W)}computeGW(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.velocity,W=K.velocity,H=$.angularVelocity,Y=K.angularVelocity;return J.multiplyVectors(Q,H)+Z.multiplyVectors(W,Y)}computeGWlambda(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.vlambda,W=K.vlambda,H=$.wlambda,Y=K.wlambda;return J.multiplyVectors(Q,H)+Z.multiplyVectors(W,Y)}computeGiMf(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.force,W=$.torque,H=K.force,Y=K.torque,X=$.invMassSolve,U=K.invMassSolve;return Q.scale(X,mY),H.scale(U,uY),$.invInertiaWorldSolve.vmult(W,lY),K.invInertiaWorldSolve.vmult(Y,dY),J.multiplyVectors(mY,lY)+Z.multiplyVectors(uY,dY)}computeGiMGt(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.invMassSolve,W=K.invMassSolve,H=$.invInertiaWorldSolve,Y=K.invInertiaWorldSolve,X=Q+W;return H.vmult(J.rotational,GZ),X+=GZ.dot(J.rotational),Y.vmult(Z.rotational,GZ),X+=GZ.dot(Z.rotational),X}addToWlambda(J){let Z=this.jacobianElementA,$=this.jacobianElementB,K=this.bi,Q=this.bj,W=YR;K.vlambda.addScaledVector(K.invMassSolve*J,Z.spatial,K.vlambda),Q.vlambda.addScaledVector(Q.invMassSolve*J,$.spatial,Q.vlambda),K.invInertiaWorldSolve.vmult(Z.rotational,W),K.wlambda.addScaledVector(J,W,K.wlambda),Q.invInertiaWorldSolve.vmult($.rotational,W),Q.wlambda.addScaledVector(J,W,Q.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}v5.idCounter=0;var mY=new _,uY=new _,lY=new _,dY=new _,GZ=new _,YR=new _;class QX extends v5{constructor(J,Z,$){if($===void 0)$=1e6;super(J,Z,0,$);this.restitution=0,this.ri=new _,this.rj=new _,this.ni=new _}computeB(J){let Z=this.a,$=this.b,K=this.bi,Q=this.bj,W=this.ri,H=this.rj,Y=XR,X=UR,U=K.velocity,G=K.angularVelocity;K.force,K.torque;let{velocity:E,angularVelocity:N}=Q;Q.force,Q.torque;let F=GR,R=this.jacobianElementA,M=this.jacobianElementB,O=this.ni;W.cross(O,Y),H.cross(O,X),O.negate(R.spatial),Y.negate(R.rotational),M.spatial.copy(O),M.rotational.copy(X),F.copy(Q.position),F.vadd(H,F),F.vsub(K.position,F),F.vsub(W,F);let D=O.dot(F),I=this.restitution+1,B=I*E.dot(O)-I*U.dot(O)+N.dot(X)-G.dot(Y),V=this.computeGiMf();return-D*Z-B*$-J*V}getImpactVelocityAlongNormal(){let J=ER,Z=NR,$=FR,K=DR,Q=OR;return this.bi.position.vadd(this.ri,$),this.bj.position.vadd(this.rj,K),this.bi.getVelocityAtWorldPoint($,J),this.bj.getVelocityAtWorldPoint(K,Z),J.vsub(Z,Q),this.ni.dot(Q)}}var XR=new _,UR=new _,GR=new _,ER=new _,NR=new _,FR=new _,DR=new _,OR=new _;var B2=new _,z2=new _;var k2=new _,C2=new _;new _;new _;var _2=new _,P2=new _;var A2=new _,T2=new _;class sK extends v5{constructor(J,Z,$){super(J,Z,-$,$);this.ri=new _,this.rj=new _,this.t=new _}computeB(J){this.a;let Z=this.b;this.bi,this.bj;let $=this.ri,K=this.rj,Q=RR,W=qR,H=this.t;$.cross(H,Q),K.cross(H,W);let Y=this.jacobianElementA,X=this.jacobianElementB;H.negate(Y.spatial),Q.negate(Y.rotational),X.spatial.copy(H),X.rotational.copy(W);let U=this.computeGW(),G=this.computeGiMf();return-U*Z-J*G}}var RR=new _,qR=new _;class a7{constructor(J,Z,$){$=eK.defaults($,{friction:0.3,restitution:0.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=a7.idCounter++,this.materials=[J,Z],this.friction=$.friction,this.restitution=$.restitution,this.contactEquationStiffness=$.contactEquationStiffness,this.contactEquationRelaxation=$.contactEquationRelaxation,this.frictionEquationStiffness=$.frictionEquationStiffness,this.frictionEquationRelaxation=$.frictionEquationRelaxation}}a7.idCounter=0;class r7{constructor(J){if(J===void 0)J={};let Z="";if(typeof J==="string")Z=J,J={};this.name=Z,this.id=r7.idCounter++,this.friction=typeof J.friction<"u"?J.friction:-1,this.restitution=typeof J.restitution<"u"?J.restitution:-1}}r7.idCounter=0;var w2=new _,S2=new _,j2=new _,f2=new _,v2=new _,y2=new _,x2=new _,b2=new _,h2=new _,g2=new _,p2=new _;var m2=new _,u2=new _;new _;new _;new _;var l2=new _,d2=new _,c2=new _;new t0;new _;var n2=new _,s2=new _,i2=[new _(1,0,0),new _(0,1,0),new _(0,0,1)],o2=new _;var a2=new _,r2=new _,t2=new _;var e2=new _,JV=new _,ZV=new _,$V=new _;var KV=new _,QV=new _,WV=new _;class FZ extends h1{constructor(J){super({type:h1.types.SPHERE});if(this.radius=J!==void 0?J:1,this.radius<0)throw Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(J,Z){if(Z===void 0)Z=new _;let $=2*J*this.radius*this.radius/5;return Z.x=$,Z.y=$,Z.z=$,Z}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(J,Z,$,K){let Q=this.radius,W=["x","y","z"];for(let H=0;H<W.length;H++){let Y=W[H];$[Y]=J[Y]-Q,K[Y]=J[Y]+Q}}}var HV=new _,YV=new _;var XV=new _,UV=new _,GV=new _,EV=new _,NV=new _,FV=new _,DV=new _;class ZQ extends p9{constructor(J,Z,$,K){if(J===void 0)J=1;if(Z===void 0)Z=1;if($===void 0)$=1;if(K===void 0)K=8;if(J<0)throw Error("The cylinder radiusTop cannot be negative.");if(Z<0)throw Error("The cylinder radiusBottom cannot be negative.");let Q=K,W=[],H=[],Y=[],X=[],U=[],G=Math.cos,E=Math.sin;W.push(new _(-Z*E(0),-$*0.5,Z*G(0))),X.push(0),W.push(new _(-J*E(0),$*0.5,J*G(0))),U.push(1);for(let F=0;F<Q;F++){let R=2*Math.PI/Q*(F+1),M=2*Math.PI/Q*(F+0.5);if(F<Q-1)W.push(new _(-Z*E(R),-$*0.5,Z*G(R))),X.push(2*F+2),W.push(new _(-J*E(R),$*0.5,J*G(R))),U.push(2*F+3),Y.push([2*F,2*F+1,2*F+3,2*F+2]);else Y.push([2*F,2*F+1,1,0]);if(Q%2===1||F<Q/2)H.push(new _(-E(M),0,G(M)))}Y.push(X),H.push(new _(0,1,0));let N=[];for(let F=0;F<U.length;F++)N.push(U[U.length-F-1]);Y.push(N);super({vertices:W,faces:Y,axes:H});this.type=h1.types.CYLINDER,this.radiusTop=J,this.radiusBottom=Z,this.height=$,this.numSegments=K}}class $Q extends h1{constructor(){super({type:h1.types.PLANE});this.worldNormal=new _,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(J){let Z=this.worldNormal;Z.set(0,0,1),J.vmult(Z,Z),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(J,Z){if(Z===void 0)Z=new _;return Z}volume(){return Number.MAX_VALUE}calculateWorldAABB(J,Z,$,K){l8.set(0,0,1),Z.vmult(l8,l8);let Q=Number.MAX_VALUE;if($.set(-Q,-Q,-Q),K.set(Q,Q,Q),l8.x===1)K.x=J.x;else if(l8.x===-1)$.x=J.x;if(l8.y===1)K.y=J.y;else if(l8.y===-1)$.y=J.y;if(l8.z===1)K.z=J.z;else if(l8.z===-1)$.z=J.z}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}var l8=new _;var OV=new _,RV=new _,qV=new _,MV=new _,LV=new _,VV=new _,IV=new _,BV=new _,zV=new _;var kV=new _,CV=new y6;var _V=new _,PV=new y6,AV=new _,TV=new _,wV=new _,SV=new _,jV=new _,fV=new _,vV=new _,yV=new y6,xV=new _,bV=new k0,hV=new y6;class WX{constructor(){this.equations=[]}solve(J,Z){return 0}addEquation(J){if(J.enabled&&!J.bi.isTrigger&&!J.bj.isTrigger)this.equations.push(J)}removeEquation(J){let Z=this.equations,$=Z.indexOf(J);if($!==-1)Z.splice($,1)}removeAllEquations(){this.equations.length=0}}class HX extends WX{constructor(){super();this.iterations=10,this.tolerance=0.0000001}solve(J,Z){let $=0,K=this.iterations,Q=this.tolerance*this.tolerance,W=this.equations,H=W.length,Y=Z.bodies,X=Y.length,U=J,G,E,N,F,R,M;if(H!==0)for(let B=0;B!==X;B++)Y[B].updateSolveMassProperties();let O=LR,D=VR,I=MR;O.length=H,D.length=H,I.length=H;for(let B=0;B!==H;B++){let V=W[B];I[B]=0,D[B]=V.computeB(U),O[B]=1/V.computeC()}if(H!==0){for(let k=0;k!==X;k++){let z=Y[k],q=z.vlambda,L=z.wlambda;q.set(0,0,0),L.set(0,0,0)}for($=0;$!==K;$++){F=0;for(let k=0;k!==H;k++){let z=W[k];if(G=D[k],E=O[k],M=I[k],R=z.computeGWlambda(),N=E*(G-R-z.eps*M),M+N<z.minForce)N=z.minForce-M;else if(M+N>z.maxForce)N=z.maxForce-M;I[k]+=N,F+=N>0?N:-N,z.addToWlambda(N)}if(F*F<Q)break}for(let k=0;k!==X;k++){let z=Y[k],q=z.velocity,L=z.angularVelocity;z.vlambda.vmul(z.linearFactor,z.vlambda),q.vadd(z.vlambda,q),z.wlambda.vmul(z.angularFactor,z.wlambda),L.vadd(z.wlambda,L)}let B=W.length,V=1/U;while(B--)W[B].multiplier=I[B]*V}return $}}var MR=[],LR=[],VR=[];var gV=v1.STATIC;class YX{constructor(){this.objects=[],this.type=Object}release(){let J=arguments.length;for(let Z=0;Z!==J;Z++)this.objects.push(Z<0||arguments.length<=Z?void 0:arguments[Z]);return this}get(){if(this.objects.length===0)return this.constructObject();else return this.objects.pop()}constructObject(){throw Error("constructObject() not implemented in this Pool subclass yet!")}resize(J){let Z=this.objects;while(Z.length>J)Z.pop();while(Z.length<J)Z.push(this.constructObject());return this}}class XX extends YX{constructor(){super(...arguments);this.type=_}constructObject(){return new _}}var x0={sphereSphere:h1.types.SPHERE,spherePlane:h1.types.SPHERE|h1.types.PLANE,boxBox:h1.types.BOX|h1.types.BOX,sphereBox:h1.types.SPHERE|h1.types.BOX,planeBox:h1.types.PLANE|h1.types.BOX,convexConvex:h1.types.CONVEXPOLYHEDRON,sphereConvex:h1.types.SPHERE|h1.types.CONVEXPOLYHEDRON,planeConvex:h1.types.PLANE|h1.types.CONVEXPOLYHEDRON,boxConvex:h1.types.BOX|h1.types.CONVEXPOLYHEDRON,sphereHeightfield:h1.types.SPHERE|h1.types.HEIGHTFIELD,boxHeightfield:h1.types.BOX|h1.types.HEIGHTFIELD,convexHeightfield:h1.types.CONVEXPOLYHEDRON|h1.types.HEIGHTFIELD,sphereParticle:h1.types.PARTICLE|h1.types.SPHERE,planeParticle:h1.types.PLANE|h1.types.PARTICLE,boxParticle:h1.types.BOX|h1.types.PARTICLE,convexParticle:h1.types.PARTICLE|h1.types.CONVEXPOLYHEDRON,cylinderCylinder:h1.types.CYLINDER,sphereCylinder:h1.types.SPHERE|h1.types.CYLINDER,planeCylinder:h1.types.PLANE|h1.types.CYLINDER,boxCylinder:h1.types.BOX|h1.types.CYLINDER,convexCylinder:h1.types.CONVEXPOLYHEDRON|h1.types.CYLINDER,heightfieldCylinder:h1.types.HEIGHTFIELD|h1.types.CYLINDER,particleCylinder:h1.types.PARTICLE|h1.types.CYLINDER,sphereTrimesh:h1.types.SPHERE|h1.types.TRIMESH,planeTrimesh:h1.types.PLANE|h1.types.TRIMESH};class UX{get[x0.sphereSphere](){return this.sphereSphere}get[x0.spherePlane](){return this.spherePlane}get[x0.boxBox](){return this.boxBox}get[x0.sphereBox](){return this.sphereBox}get[x0.planeBox](){return this.planeBox}get[x0.convexConvex](){return this.convexConvex}get[x0.sphereConvex](){return this.sphereConvex}get[x0.planeConvex](){return this.planeConvex}get[x0.boxConvex](){return this.boxConvex}get[x0.sphereHeightfield](){return this.sphereHeightfield}get[x0.boxHeightfield](){return this.boxHeightfield}get[x0.convexHeightfield](){return this.convexHeightfield}get[x0.sphereParticle](){return this.sphereParticle}get[x0.planeParticle](){return this.planeParticle}get[x0.boxParticle](){return this.boxParticle}get[x0.convexParticle](){return this.convexParticle}get[x0.cylinderCylinder](){return this.convexConvex}get[x0.sphereCylinder](){return this.sphereConvex}get[x0.planeCylinder](){return this.planeConvex}get[x0.boxCylinder](){return this.boxConvex}get[x0.convexCylinder](){return this.convexConvex}get[x0.heightfieldCylinder](){return this.heightfieldCylinder}get[x0.particleCylinder](){return this.particleCylinder}get[x0.sphereTrimesh](){return this.sphereTrimesh}get[x0.planeTrimesh](){return this.planeTrimesh}constructor(J){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new XX,this.world=J,this.currentContactMaterial=J.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(J,Z,$,K,Q,W){let H;if(this.contactPointPool.length)H=this.contactPointPool.pop(),H.bi=J,H.bj=Z;else H=new QX(J,Z);H.enabled=J.collisionResponse&&Z.collisionResponse&&$.collisionResponse&&K.collisionResponse;let Y=this.currentContactMaterial;H.restitution=Y.restitution,H.setSpookParams(Y.contactEquationStiffness,Y.contactEquationRelaxation,this.world.dt);let X=$.material||J.material,U=K.material||Z.material;if(X&&U&&X.restitution>=0&&U.restitution>=0)H.restitution=X.restitution*U.restitution;return H.si=Q||$,H.sj=W||K,H}createFrictionEquationsFromContact(J,Z){let{bi:$,bj:K,si:Q,sj:W}=J,H=this.world,Y=this.currentContactMaterial,X=Y.friction,U=Q.material||$.material,G=W.material||K.material;if(U&&G&&U.friction>=0&&G.friction>=0)X=U.friction*G.friction;if(X>0){let E=X*(H.frictionGravity||H.gravity).length(),N=$.invMass+K.invMass;if(N>0)N=1/N;let F=this.frictionEquationPool,R=F.length?F.pop():new sK($,K,E*N),M=F.length?F.pop():new sK($,K,E*N);return R.bi=M.bi=$,R.bj=M.bj=K,R.minForce=M.minForce=-E*N,R.maxForce=M.maxForce=E*N,R.ri.copy(J.ri),R.rj.copy(J.rj),M.ri.copy(J.ri),M.rj.copy(J.rj),J.ni.tangents(R.t,M.t),R.setSpookParams(Y.frictionEquationStiffness,Y.frictionEquationRelaxation,H.dt),M.setSpookParams(Y.frictionEquationStiffness,Y.frictionEquationRelaxation,H.dt),R.enabled=M.enabled=J.enabled,Z.push(R,M),!0}return!1}createFrictionFromAverage(J){let Z=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(Z,this.frictionResult)||J===1)return;let $=this.frictionResult[this.frictionResult.length-2],K=this.frictionResult[this.frictionResult.length-1];i7.setZero(),h9.setZero(),g9.setZero();let Q=Z.bi;Z.bj;for(let H=0;H!==J;H++)if(Z=this.result[this.result.length-1-H],Z.bi!==Q)i7.vadd(Z.ni,i7),h9.vadd(Z.ri,h9),g9.vadd(Z.rj,g9);else i7.vsub(Z.ni,i7),h9.vadd(Z.rj,h9),g9.vadd(Z.ri,g9);let W=1/J;h9.scale(W,$.ri),g9.scale(W,$.rj),K.ri.copy($.ri),K.rj.copy($.rj),i7.normalize(),i7.tangents($.t,K.t)}getContacts(J,Z,$,K,Q,W,H){this.contactPointPool=Q,this.frictionEquationPool=H,this.result=K,this.frictionResult=W;let Y=zR,X=kR,U=IR,G=BR;for(let E=0,N=J.length;E!==N;E++){let F=J[E],R=Z[E],M=null;if(F.material&&R.material)M=$.getContactMaterial(F.material,R.material)||null;let O=F.type&v1.KINEMATIC&&R.type&v1.STATIC||F.type&v1.STATIC&&R.type&v1.KINEMATIC||F.type&v1.KINEMATIC&&R.type&v1.KINEMATIC;for(let D=0;D<F.shapes.length;D++){F.quaternion.mult(F.shapeOrientations[D],Y),F.quaternion.vmult(F.shapeOffsets[D],U),U.vadd(F.position,U);let I=F.shapes[D];for(let B=0;B<R.shapes.length;B++){R.quaternion.mult(R.shapeOrientations[B],X),R.quaternion.vmult(R.shapeOffsets[B],G),G.vadd(R.position,G);let V=R.shapes[B];if(!(I.collisionFilterMask&V.collisionFilterGroup&&V.collisionFilterMask&I.collisionFilterGroup))continue;if(U.distanceTo(G)>I.boundingSphereRadius+V.boundingSphereRadius)continue;let k=null;if(I.material&&V.material)k=$.getContactMaterial(I.material,V.material)||null;this.currentContactMaterial=k||M||$.defaultContactMaterial;let z=I.type|V.type,q=this[z];if(q){let L=!1;if(I.type<V.type)L=q.call(this,I,V,U,G,Y,X,F,R,I,V,O);else L=q.call(this,V,I,G,U,X,Y,R,F,I,V,O);if(L&&O)$.shapeOverlapKeeper.set(I.id,V.id),$.bodyOverlapKeeper.set(F.id,R.id)}}}}}sphereSphere(J,Z,$,K,Q,W,H,Y,X,U,G){if(G)return $.distanceSquared(K)<(J.radius+Z.radius)**2;let E=this.createContactEquation(H,Y,J,Z,X,U);K.vsub($,E.ni),E.ni.normalize(),E.ri.copy(E.ni),E.rj.copy(E.ni),E.ri.scale(J.radius,E.ri),E.rj.scale(-Z.radius,E.rj),E.ri.vadd($,E.ri),E.ri.vsub(H.position,E.ri),E.rj.vadd(K,E.rj),E.rj.vsub(Y.position,E.rj),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult)}spherePlane(J,Z,$,K,Q,W,H,Y,X,U,G){let E=this.createContactEquation(H,Y,J,Z,X,U);if(E.ni.set(0,0,1),W.vmult(E.ni,E.ni),E.ni.negate(E.ni),E.ni.normalize(),E.ni.scale(J.radius,E.ri),$.vsub(K,EZ),E.ni.scale(E.ni.dot(EZ),cY),EZ.vsub(cY,E.rj),-EZ.dot(E.ni)<=J.radius){if(G)return!0;let{ri:N,rj:F}=E;N.vadd($,N),N.vsub(H.position,N),F.vadd(K,F),F.vsub(Y.position,F),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult)}}boxBox(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,Z.convexPolyhedronRepresentation.material=Z.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,Z.convexPolyhedronRepresentation.collisionResponse=Z.collisionResponse,this.convexConvex(J.convexPolyhedronRepresentation,Z.convexPolyhedronRepresentation,$,K,Q,W,H,Y,J,Z,G)}sphereBox(J,Z,$,K,Q,W,H,Y,X,U,G){let E=this.v3pool,N=aR;$.vsub(K,NZ),Z.getSideNormals(N,W);let F=J.radius,R=!1,M=tR,O=eR,D=Jq,I=null,B=0,V=0,k=0,z=null;for(let h=0,o=N.length;h!==o&&R===!1;h++){let f=sR;f.copy(N[h]);let l=f.length();f.normalize();let u=NZ.dot(f);if(u<l+F&&u>0){let i=iR,e=oR;i.copy(N[(h+1)%3]),e.copy(N[(h+2)%3]);let G1=i.length(),r=e.length();i.normalize(),e.normalize();let Y1=NZ.dot(i),T1=NZ.dot(e);if(Y1<G1&&Y1>-G1&&T1<r&&T1>-r){let C1=Math.abs(u-l-F);if(z===null||C1<z){if(z=C1,V=Y1,k=T1,I=l,M.copy(f),O.copy(i),D.copy(e),B++,G)return!0}}}}if(B){R=!0;let h=this.createContactEquation(H,Y,J,Z,X,U);M.scale(-F,h.ri),h.ni.copy(M),h.ni.negate(h.ni),M.scale(I,M),O.scale(V,O),M.vadd(O,M),D.scale(k,D),M.vadd(D,h.rj),h.ri.vadd($,h.ri),h.ri.vsub(H.position,h.ri),h.rj.vadd(K,h.rj),h.rj.vsub(Y.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}let q=E.get(),L=rR;for(let h=0;h!==2&&!R;h++)for(let o=0;o!==2&&!R;o++)for(let f=0;f!==2&&!R;f++){if(q.set(0,0,0),h)q.vadd(N[0],q);else q.vsub(N[0],q);if(o)q.vadd(N[1],q);else q.vsub(N[1],q);if(f)q.vadd(N[2],q);else q.vsub(N[2],q);if(K.vadd(q,L),L.vsub($,L),L.lengthSquared()<F*F){if(G)return!0;R=!0;let l=this.createContactEquation(H,Y,J,Z,X,U);l.ri.copy(L),l.ri.normalize(),l.ni.copy(l.ri),l.ri.scale(F,l.ri),l.rj.copy(q),l.ri.vadd($,l.ri),l.ri.vsub(H.position,l.ri),l.rj.vadd(K,l.rj),l.rj.vsub(Y.position,l.rj),this.result.push(l),this.createFrictionEquationsFromContact(l,this.frictionResult)}}E.release(q),q=null;let A=E.get(),w=E.get(),T=E.get(),j=E.get(),y=E.get(),x=N.length;for(let h=0;h!==x&&!R;h++)for(let o=0;o!==x&&!R;o++)if(h%3!==o%3){N[o].cross(N[h],A),A.normalize(),N[h].vadd(N[o],w),T.copy($),T.vsub(w,T),T.vsub(K,T);let f=T.dot(A);A.scale(f,j);let l=0;while(l===h%3||l===o%3)l++;y.copy($),y.vsub(j,y),y.vsub(w,y),y.vsub(K,y);let u=Math.abs(f),i=y.length();if(u<N[l].length()&&i<F){if(G)return!0;R=!0;let e=this.createContactEquation(H,Y,J,Z,X,U);w.vadd(j,e.rj),e.rj.copy(e.rj),y.negate(e.ni),e.ni.normalize(),e.ri.copy(e.rj),e.ri.vadd(K,e.ri),e.ri.vsub($,e.ri),e.ri.normalize(),e.ri.scale(F,e.ri),e.ri.vadd($,e.ri),e.ri.vsub(H.position,e.ri),e.rj.vadd(K,e.rj),e.rj.vsub(Y.position,e.rj),this.result.push(e),this.createFrictionEquationsFromContact(e,this.frictionResult)}}E.release(A,w,T,j,y)}planeBox(J,Z,$,K,Q,W,H,Y,X,U,G){return Z.convexPolyhedronRepresentation.material=Z.material,Z.convexPolyhedronRepresentation.collisionResponse=Z.collisionResponse,Z.convexPolyhedronRepresentation.id=Z.id,this.planeConvex(J,Z.convexPolyhedronRepresentation,$,K,Q,W,H,Y,J,Z,G)}convexConvex(J,Z,$,K,Q,W,H,Y,X,U,G,E,N){let F=Oq;if($.distanceTo(K)>J.boundingSphereRadius+Z.boundingSphereRadius)return;if(J.findSeparatingAxis(Z,$,Q,K,W,F,E,N)){let R=[],M=Rq;J.clipAgainstHull($,Q,Z,K,W,F,-100,100,R);let O=0;for(let D=0;D!==R.length;D++){if(G)return!0;let I=this.createContactEquation(H,Y,J,Z,X,U),B=I.ri,V=I.rj;if(F.negate(I.ni),R[D].normal.negate(M),M.scale(R[D].depth,M),R[D].point.vadd(M,B),V.copy(R[D].point),B.vsub($,B),V.vsub(K,V),B.vadd($,B),B.vsub(H.position,B),V.vadd(K,V),V.vsub(Y.position,V),this.result.push(I),O++,!this.enableFrictionReduction)this.createFrictionEquationsFromContact(I,this.frictionResult)}if(this.enableFrictionReduction&&O)this.createFrictionFromAverage(O)}}sphereConvex(J,Z,$,K,Q,W,H,Y,X,U,G){let E=this.v3pool;$.vsub(K,Zq);let{faceNormals:N,faces:F,vertices:R}=Z,M=J.radius,O=!1;for(let D=0;D!==R.length;D++){let I=R[D],B=Wq;W.vmult(I,B),K.vadd(B,B);let V=Qq;if(B.vsub($,V),V.lengthSquared()<M*M){if(G)return!0;O=!0;let k=this.createContactEquation(H,Y,J,Z,X,U);k.ri.copy(V),k.ri.normalize(),k.ni.copy(k.ri),k.ri.scale(M,k.ri),B.vsub(K,k.rj),k.ri.vadd($,k.ri),k.ri.vsub(H.position,k.ri),k.rj.vadd(K,k.rj),k.rj.vsub(Y.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult);return}}for(let D=0,I=F.length;D!==I&&O===!1;D++){let B=N[D],V=F[D],k=Hq;W.vmult(B,k);let z=Yq;W.vmult(R[V[0]],z),z.vadd(K,z);let q=Xq;k.scale(-M,q),$.vadd(q,q);let L=Uq;q.vsub(z,L);let A=L.dot(k),w=Gq;if($.vsub(z,w),A<0&&w.dot(k)>0){let T=[];for(let j=0,y=V.length;j!==y;j++){let x=E.get();W.vmult(R[V[j]],x),K.vadd(x,x),T.push(x)}if(nR(T,k,$)){if(G)return!0;O=!0;let j=this.createContactEquation(H,Y,J,Z,X,U);k.scale(-M,j.ri),k.negate(j.ni);let y=E.get();k.scale(-A,y);let x=E.get();k.scale(-M,x),$.vsub(K,j.rj),j.rj.vadd(x,j.rj),j.rj.vadd(y,j.rj),j.rj.vadd(K,j.rj),j.rj.vsub(Y.position,j.rj),j.ri.vadd($,j.ri),j.ri.vsub(H.position,j.ri),E.release(y),E.release(x),this.result.push(j),this.createFrictionEquationsFromContact(j,this.frictionResult);for(let h=0,o=T.length;h!==o;h++)E.release(T[h]);return}else for(let j=0;j!==V.length;j++){let y=E.get(),x=E.get();W.vmult(R[V[(j+1)%V.length]],y),W.vmult(R[V[(j+2)%V.length]],x),K.vadd(y,y),K.vadd(x,x);let h=$q;x.vsub(y,h);let o=Kq;h.unit(o);let f=E.get(),l=E.get();$.vsub(y,l);let u=l.dot(o);o.scale(u,f),f.vadd(y,f);let i=E.get();if(f.vsub($,i),u>0&&u*u<h.lengthSquared()&&i.lengthSquared()<M*M){if(G)return!0;let e=this.createContactEquation(H,Y,J,Z,X,U);f.vsub(K,e.rj),f.vsub($,e.ni),e.ni.normalize(),e.ni.scale(M,e.ri),e.rj.vadd(K,e.rj),e.rj.vsub(Y.position,e.rj),e.ri.vadd($,e.ri),e.ri.vsub(H.position,e.ri),this.result.push(e),this.createFrictionEquationsFromContact(e,this.frictionResult);for(let G1=0,r=T.length;G1!==r;G1++)E.release(T[G1]);E.release(y),E.release(x),E.release(f),E.release(i),E.release(l);return}E.release(y),E.release(x),E.release(f),E.release(i),E.release(l)}for(let j=0,y=T.length;j!==y;j++)E.release(T[j])}}}planeConvex(J,Z,$,K,Q,W,H,Y,X,U,G){let E=Eq,N=Nq;N.set(0,0,1),Q.vmult(N,N);let F=0,R=Fq;for(let M=0;M!==Z.vertices.length;M++)if(E.copy(Z.vertices[M]),W.vmult(E,E),K.vadd(E,E),E.vsub($,R),N.dot(R)<=0){if(G)return!0;let D=this.createContactEquation(H,Y,J,Z,X,U),I=Dq;if(N.scale(N.dot(R),I),E.vsub(I,I),I.vsub($,D.ri),D.ni.copy(N),E.vsub(K,D.rj),D.ri.vadd($,D.ri),D.ri.vsub(H.position,D.ri),D.rj.vadd(K,D.rj),D.rj.vsub(Y.position,D.rj),this.result.push(D),F++,!this.enableFrictionReduction)this.createFrictionEquationsFromContact(D,this.frictionResult)}if(this.enableFrictionReduction&&F)this.createFrictionFromAverage(F)}boxConvex(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,this.convexConvex(J.convexPolyhedronRepresentation,Z,$,K,Q,W,H,Y,J,Z,G)}sphereHeightfield(J,Z,$,K,Q,W,H,Y,X,U,G){let E=Z.data,N=J.radius,F=Z.elementSize,R=Aq,M=Pq;k0.pointToLocalFrame(K,W,$,M);let O=Math.floor((M.x-N)/F)-1,D=Math.ceil((M.x+N)/F)+1,I=Math.floor((M.y-N)/F)-1,B=Math.ceil((M.y+N)/F)+1;if(D<0||B<0||O>E.length||I>E[0].length)return;if(O<0)O=0;if(D<0)D=0;if(I<0)I=0;if(B<0)B=0;if(O>=E.length)O=E.length-1;if(D>=E.length)D=E.length-1;if(B>=E[0].length)B=E[0].length-1;if(I>=E[0].length)I=E[0].length-1;let V=[];Z.getRectMinMax(O,I,D,B,V);let k=V[0],z=V[1];if(M.z-N>z||M.z+N<k)return;let q=this.result;for(let L=O;L<D;L++)for(let A=I;A<B;A++){let w=q.length,T=!1;if(Z.getConvexTrianglePillar(L,A,!1),k0.pointToWorldFrame(K,W,Z.pillarOffset,R),$.distanceTo(R)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)T=this.sphereConvex(J,Z.pillarConvex,$,R,Q,W,H,Y,J,Z,G);if(G&&T)return!0;if(Z.getConvexTrianglePillar(L,A,!0),k0.pointToWorldFrame(K,W,Z.pillarOffset,R),$.distanceTo(R)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)T=this.sphereConvex(J,Z.pillarConvex,$,R,Q,W,H,Y,J,Z,G);if(G&&T)return!0;if(q.length-w>2)return}}boxHeightfield(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,this.convexHeightfield(J.convexPolyhedronRepresentation,Z,$,K,Q,W,H,Y,J,Z,G)}convexHeightfield(J,Z,$,K,Q,W,H,Y,X,U,G){let{data:E,elementSize:N}=Z,F=J.boundingSphereRadius,R=Cq,M=_q,O=kq;k0.pointToLocalFrame(K,W,$,O);let D=Math.floor((O.x-F)/N)-1,I=Math.ceil((O.x+F)/N)+1,B=Math.floor((O.y-F)/N)-1,V=Math.ceil((O.y+F)/N)+1;if(I<0||V<0||D>E.length||B>E[0].length)return;if(D<0)D=0;if(I<0)I=0;if(B<0)B=0;if(V<0)V=0;if(D>=E.length)D=E.length-1;if(I>=E.length)I=E.length-1;if(V>=E[0].length)V=E[0].length-1;if(B>=E[0].length)B=E[0].length-1;let k=[];Z.getRectMinMax(D,B,I,V,k);let z=k[0],q=k[1];if(O.z-F>q||O.z+F<z)return;for(let L=D;L<I;L++)for(let A=B;A<V;A++){let w=!1;if(Z.getConvexTrianglePillar(L,A,!1),k0.pointToWorldFrame(K,W,Z.pillarOffset,R),$.distanceTo(R)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)w=this.convexConvex(J,Z.pillarConvex,$,R,Q,W,H,Y,null,null,G,M,null);if(G&&w)return!0;if(Z.getConvexTrianglePillar(L,A,!0),k0.pointToWorldFrame(K,W,Z.pillarOffset,R),$.distanceTo(R)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)w=this.convexConvex(J,Z.pillarConvex,$,R,Q,W,H,Y,null,null,G,M,null);if(G&&w)return!0}}sphereParticle(J,Z,$,K,Q,W,H,Y,X,U,G){let E=Vq;if(E.set(0,0,1),K.vsub($,E),E.lengthSquared()<=J.radius*J.radius){if(G)return!0;let F=this.createContactEquation(Y,H,Z,J,X,U);E.normalize(),F.rj.copy(E),F.rj.scale(J.radius,F.rj),F.ni.copy(E),F.ni.negate(F.ni),F.ri.set(0,0,0),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}planeParticle(J,Z,$,K,Q,W,H,Y,X,U,G){let E=qq;E.set(0,0,1),H.quaternion.vmult(E,E);let N=Mq;if(K.vsub(H.position,N),E.dot(N)<=0){if(G)return!0;let R=this.createContactEquation(Y,H,Z,J,X,U);R.ni.copy(E),R.ni.negate(R.ni),R.ri.set(0,0,0);let M=Lq;E.scale(E.dot(K),M),K.vsub(M,M),R.rj.copy(M),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult)}}boxParticle(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,this.convexParticle(J.convexPolyhedronRepresentation,Z,$,K,Q,W,H,Y,J,Z,G)}convexParticle(J,Z,$,K,Q,W,H,Y,X,U,G){let E=-1,N=Bq,F=zq,R=null,M=Iq;if(M.copy(K),M.vsub($,M),Q.conjugate(nY),nY.vmult(M,M),J.pointIsInside(M)){if(J.worldVerticesNeedsUpdate)J.computeWorldVertices($,Q);if(J.worldFaceNormalsNeedsUpdate)J.computeWorldFaceNormals(Q);for(let O=0,D=J.faces.length;O!==D;O++){let I=[J.worldVertices[J.faces[O][0]]],B=J.worldFaceNormals[O];K.vsub(I[0],sY);let V=-B.dot(sY);if(R===null||Math.abs(V)<Math.abs(R)){if(G)return!0;R=V,E=O,N.copy(B)}}if(E!==-1){let O=this.createContactEquation(Y,H,Z,J,X,U);N.scale(R,F),F.vadd(K,F),F.vsub($,F),O.rj.copy(F),N.negate(O.ni),O.ri.set(0,0,0);let{ri:D,rj:I}=O;D.vadd(K,D),D.vsub(Y.position,D),I.vadd($,I),I.vsub(H.position,I),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(J,Z,$,K,Q,W,H,Y,X,U,G){return this.convexHeightfield(Z,J,K,$,W,Q,Y,H,X,U,G)}particleCylinder(J,Z,$,K,Q,W,H,Y,X,U,G){return this.convexParticle(Z,J,K,$,W,Q,Y,H,X,U,G)}sphereTrimesh(J,Z,$,K,Q,W,H,Y,X,U,G){let E=jR,N=fR,F=vR,R=yR,M=xR,O=bR,D=mR,I=SR,B=TR,V=uR;k0.pointToLocalFrame(K,W,$,M);let k=J.radius;D.lowerBound.set(M.x-k,M.y-k,M.z-k),D.upperBound.set(M.x+k,M.y+k,M.z+k),Z.getTrianglesInAABB(D,V);let z=wR,q=J.radius*J.radius;for(let j=0;j<V.length;j++)for(let y=0;y<3;y++)if(Z.getVertex(Z.indices[V[j]*3+y],z),z.vsub(M,B),B.lengthSquared()<=q){if(I.copy(z),k0.pointToWorldFrame(K,W,I,z),z.vsub($,B),G)return!0;let x=this.createContactEquation(H,Y,J,Z,X,U);x.ni.copy(B),x.ni.normalize(),x.ri.copy(x.ni),x.ri.scale(J.radius,x.ri),x.ri.vadd($,x.ri),x.ri.vsub(H.position,x.ri),x.rj.copy(z),x.rj.vsub(Y.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}for(let j=0;j<V.length;j++)for(let y=0;y<3;y++){Z.getVertex(Z.indices[V[j]*3+y],E),Z.getVertex(Z.indices[V[j]*3+(y+1)%3],N),N.vsub(E,F),M.vsub(N,O);let x=O.dot(F);M.vsub(E,O);let h=O.dot(F);if(h>0&&x<0){if(M.vsub(E,O),R.copy(F),R.normalize(),h=O.dot(R),R.scale(h,O),O.vadd(E,O),O.distanceTo(M)<J.radius){if(G)return!0;let f=this.createContactEquation(H,Y,J,Z,X,U);O.vsub(M,f.ni),f.ni.normalize(),f.ni.scale(J.radius,f.ri),f.ri.vadd($,f.ri),f.ri.vsub(H.position,f.ri),k0.pointToWorldFrame(K,W,O,O),O.vsub(Y.position,f.rj),k0.vectorToWorldFrame(W,f.ni,f.ni),k0.vectorToWorldFrame(W,f.ri,f.ri),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}}let L=hR,A=gR,w=pR,T=AR;for(let j=0,y=V.length;j!==y;j++){Z.getTriangleVertices(V[j],L,A,w),Z.getNormal(V[j],T),M.vsub(L,O);let x=O.dot(T);if(T.scale(x,O),M.vsub(O,O),x=O.distanceTo(M),t0.pointInTriangle(O,L,A,w)&&x<J.radius){if(G)return!0;let h=this.createContactEquation(H,Y,J,Z,X,U);O.vsub(M,h.ni),h.ni.normalize(),h.ni.scale(J.radius,h.ri),h.ri.vadd($,h.ri),h.ri.vsub(H.position,h.ri),k0.pointToWorldFrame(K,W,O,O),O.vsub(Y.position,h.rj),k0.vectorToWorldFrame(W,h.ni,h.ni),k0.vectorToWorldFrame(W,h.ri,h.ri),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}V.length=0}planeTrimesh(J,Z,$,K,Q,W,H,Y,X,U,G){let E=new _,N=CR;N.set(0,0,1),Q.vmult(N,N);for(let F=0;F<Z.vertices.length/3;F++){Z.getVertex(F,E);let R=new _;R.copy(E),k0.pointToWorldFrame(K,W,R,E);let M=_R;if(E.vsub($,M),N.dot(M)<=0){if(G)return!0;let D=this.createContactEquation(H,Y,J,Z,X,U);D.ni.copy(N);let I=PR;N.scale(M.dot(N),I),E.vsub(I,I),D.ri.copy(I),D.ri.vsub(H.position,D.ri),D.rj.copy(E),D.rj.vsub(Y.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}}}var i7=new _,h9=new _,g9=new _,IR=new _,BR=new _,zR=new e0,kR=new e0,CR=new _,_R=new _,PR=new _,AR=new _,TR=new _;new _;var wR=new _,SR=new _,jR=new _,fR=new _,vR=new _,yR=new _,xR=new _,bR=new _,hR=new _,gR=new _,pR=new _,mR=new y6,uR=[],EZ=new _,cY=new _,lR=new _,dR=new _,cR=new _;function nR(J,Z,$){let K=null,Q=J.length;for(let W=0;W!==Q;W++){let H=J[W],Y=lR;J[(W+1)%Q].vsub(H,Y);let X=dR;Y.cross(Z,X);let U=cR;$.vsub(H,U);let G=X.dot(U);if(K===null||G>0&&K===!0||G<=0&&K===!1){if(K===null)K=G>0;continue}else return!1}return!0}var NZ=new _,sR=new _,iR=new _,oR=new _,aR=[new _,new _,new _,new _,new _,new _],rR=new _,tR=new _,eR=new _,Jq=new _,Zq=new _,$q=new _,Kq=new _,Qq=new _,Wq=new _,Hq=new _,Yq=new _,Xq=new _,Uq=new _,Gq=new _;new _;new _;var Eq=new _,Nq=new _,Fq=new _,Dq=new _,Oq=new _,Rq=new _,qq=new _,Mq=new _,Lq=new _,Vq=new _,nY=new e0,Iq=new _;new _;var Bq=new _,sY=new _,zq=new _,kq=new _,Cq=new _,_q=[0],Pq=new _,Aq=new _;class iK{constructor(){this.current=[],this.previous=[]}getKey(J,Z){if(Z<J){let $=Z;Z=J,J=$}return J<<16|Z}set(J,Z){let $=this.getKey(J,Z),K=this.current,Q=0;while($>K[Q])Q++;if($===K[Q])return;for(let W=K.length-1;W>=Q;W--)K[W+1]=K[W];K[Q]=$}tick(){let J=this.current;this.current=this.previous,this.previous=J,this.current.length=0}getDiff(J,Z){let $=this.current,K=this.previous,Q=$.length,W=K.length,H=0;for(let Y=0;Y<Q;Y++){let X=!1,U=$[Y];while(U>K[H])H++;if(X=U===K[H],!X)iY(J,U)}H=0;for(let Y=0;Y<W;Y++){let X=!1,U=K[Y];while(U>$[H])H++;if(X=$[H]===U,!X)iY(Z,U)}}}function iY(J,Z){J.push((Z&4294901760)>>16,Z&65535)}var lK=(J,Z)=>J<Z?`${J}-${Z}`:`${Z}-${J}`;class GX{constructor(){this.data={keys:[]}}get(J,Z){let $=lK(J,Z);return this.data[$]}set(J,Z,$){let K=lK(J,Z);if(!this.get(J,Z))this.data.keys.push(K);this.data[K]=$}delete(J,Z){let $=lK(J,Z),K=this.data.keys.indexOf($);if(K!==-1)this.data.keys.splice(K,1);delete this.data[$]}reset(){let J=this.data,Z=J.keys;while(Z.length>0){let $=Z.pop();delete J[$]}}}class KQ extends oK{constructor(J){if(J===void 0)J={};super();if(this.dt=-1,this.allowSleep=!!J.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=J.quatNormalizeSkip!==void 0?J.quatNormalizeSkip:0,this.quatNormalizeFast=J.quatNormalizeFast!==void 0?J.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=0.016666666666666666,this.nextId=0,this.gravity=new _,J.gravity)this.gravity.copy(J.gravity);if(J.frictionGravity)this.frictionGravity=new _,this.frictionGravity.copy(J.frictionGravity);this.broadphase=J.broadphase!==void 0?J.broadphase:new aY,this.bodies=[],this.hasActiveBodies=!1,this.solver=J.solver!==void 0?J.solver:new HX,this.constraints=[],this.narrowphase=new UX(this),this.collisionMatrix=new cK,this.collisionMatrixPrevious=new cK,this.bodyOverlapKeeper=new iK,this.shapeOverlapKeeper=new iK,this.contactmaterials=[],this.contactMaterialTable=new GX,this.defaultMaterial=new r7("default"),this.defaultContactMaterial=new a7(this.defaultMaterial,this.defaultMaterial,{friction:0.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(J,Z){return this.contactMaterialTable.get(J.id,Z.id)}collisionMatrixTick(){let J=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=J,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(J){this.constraints.push(J)}removeConstraint(J){let Z=this.constraints.indexOf(J);if(Z!==-1)this.constraints.splice(Z,1)}rayTest(J,Z,$){if($ instanceof f5)this.raycastClosest(J,Z,{skipBackfaces:!0},$);else this.raycastAll(J,Z,{skipBackfaces:!0},$)}raycastAll(J,Z,$,K){if($===void 0)$={};return $.mode=t0.ALL,$.from=J,$.to=Z,$.callback=K,dK.intersectWorld(this,$)}raycastAny(J,Z,$,K){if($===void 0)$={};return $.mode=t0.ANY,$.from=J,$.to=Z,$.result=K,dK.intersectWorld(this,$)}raycastClosest(J,Z,$,K){if($===void 0)$={};return $.mode=t0.CLOSEST,$.from=J,$.to=Z,$.result=K,dK.intersectWorld(this,$)}addBody(J){if(this.bodies.includes(J))return;if(J.index=this.bodies.length,this.bodies.push(J),J.world=this,J.initPosition.copy(J.position),J.initVelocity.copy(J.velocity),J.timeLastSleepy=this.time,J instanceof v1)J.initAngularVelocity.copy(J.angularVelocity),J.initQuaternion.copy(J.quaternion);this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=J,this.idToBodyMap[J.id]=J,this.dispatchEvent(this.addBodyEvent)}removeBody(J){J.world=null;let Z=this.bodies.length-1,$=this.bodies,K=$.indexOf(J);if(K!==-1){$.splice(K,1);for(let Q=0;Q!==$.length;Q++)$[Q].index=Q;this.collisionMatrix.setNumObjects(Z),this.removeBodyEvent.body=J,delete this.idToBodyMap[J.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(J){return this.idToBodyMap[J]}getShapeById(J){let Z=this.bodies;for(let $=0;$<Z.length;$++){let K=Z[$].shapes;for(let Q=0;Q<K.length;Q++){let W=K[Q];if(W.id===J)return W}}return null}addContactMaterial(J){this.contactmaterials.push(J),this.contactMaterialTable.set(J.materials[0].id,J.materials[1].id,J)}removeContactMaterial(J){let Z=this.contactmaterials.indexOf(J);if(Z===-1)return;this.contactmaterials.splice(Z,1),this.contactMaterialTable.delete(J.materials[0].id,J.materials[1].id)}fixedStep(J,Z){if(J===void 0)J=0.016666666666666666;if(Z===void 0)Z=10;let $=W6.now()/1000;if(!this.lastCallTime)this.step(J,void 0,Z);else{let K=$-this.lastCallTime;this.step(J,K,Z)}this.lastCallTime=$}step(J,Z,$){if($===void 0)$=10;if(Z===void 0)this.internalStep(J),this.time+=J;else{this.accumulator+=Z;let K=W6.now(),Q=0;while(this.accumulator>=J&&Q<$)if(this.internalStep(J),this.accumulator-=J,Q++,W6.now()-K>J*1000)break;this.accumulator=this.accumulator%J;let W=this.accumulator/J;for(let H=0;H!==this.bodies.length;H++){let Y=this.bodies[H];Y.previousPosition.lerp(Y.position,W,Y.interpolatedPosition),Y.previousQuaternion.slerp(Y.quaternion,W,Y.interpolatedQuaternion),Y.previousQuaternion.normalize()}this.time+=Z}}internalStep(J){this.dt=J;let Z=this.contacts,$=fq,K=vq,Q=this.bodies.length,W=this.bodies,H=this.solver,Y=this.gravity,X=this.doProfiling,U=this.profile,G=v1.DYNAMIC,E=-1/0,N=this.constraints,F=jq;Y.length();let{x:R,y:M,z:O}=Y,D=0;if(X)E=W6.now();for(D=0;D!==Q;D++){let j=W[D];if(j.type===G){let{force:y,mass:x}=j;y.x+=x*R,y.y+=x*M,y.z+=x*O}}for(let j=0,y=this.subsystems.length;j!==y;j++)this.subsystems[j].update();if(X)E=W6.now();if($.length=0,K.length=0,this.broadphase.collisionPairs(this,$,K),X)U.broadphase=W6.now()-E;let I=N.length;for(D=0;D!==I;D++){let j=N[D];if(!j.collideConnected){for(let y=$.length-1;y>=0;y-=1)if(j.bodyA===$[y]&&j.bodyB===K[y]||j.bodyB===$[y]&&j.bodyA===K[y])$.splice(y,1),K.splice(y,1)}}if(this.collisionMatrixTick(),X)E=W6.now();let B=Sq,V=Z.length;for(D=0;D!==V;D++)B.push(Z[D]);Z.length=0;let k=this.frictionEquations.length;for(D=0;D!==k;D++)F.push(this.frictionEquations[D]);if(this.frictionEquations.length=0,this.narrowphase.getContacts($,K,this,Z,B,this.frictionEquations,F),X)U.narrowphase=W6.now()-E;if(X)E=W6.now();for(D=0;D<this.frictionEquations.length;D++)H.addEquation(this.frictionEquations[D]);let z=Z.length;for(let j=0;j!==z;j++){let y=Z[j],x=y.bi,h=y.bj,o=y.si,f=y.sj,l;if(x.material&&h.material)l=this.getContactMaterial(x.material,h.material)||this.defaultContactMaterial;else l=this.defaultContactMaterial;if(l.friction,x.material&&h.material){if(x.material.friction>=0&&h.material.friction>=0)x.material.friction*h.material.friction;if(x.material.restitution>=0&&h.material.restitution>=0)y.restitution=x.material.restitution*h.material.restitution}if(H.addEquation(y),x.allowSleep&&x.type===v1.DYNAMIC&&x.sleepState===v1.SLEEPING&&h.sleepState===v1.AWAKE&&h.type!==v1.STATIC){let u=h.velocity.lengthSquared()+h.angularVelocity.lengthSquared(),i=h.sleepSpeedLimit**2;if(u>=i*2)x.wakeUpAfterNarrowphase=!0}if(h.allowSleep&&h.type===v1.DYNAMIC&&h.sleepState===v1.SLEEPING&&x.sleepState===v1.AWAKE&&x.type!==v1.STATIC){let u=x.velocity.lengthSquared()+x.angularVelocity.lengthSquared(),i=x.sleepSpeedLimit**2;if(u>=i*2)h.wakeUpAfterNarrowphase=!0}if(this.collisionMatrix.set(x,h,!0),!this.collisionMatrixPrevious.get(x,h))w5.body=h,w5.contact=y,x.dispatchEvent(w5),w5.body=x,h.dispatchEvent(w5);this.bodyOverlapKeeper.set(x.id,h.id),this.shapeOverlapKeeper.set(o.id,f.id)}if(this.emitContactEvents(),X)U.makeContactConstraints=W6.now()-E,E=W6.now();for(D=0;D!==Q;D++){let j=W[D];if(j.wakeUpAfterNarrowphase)j.wakeUp(),j.wakeUpAfterNarrowphase=!1}I=N.length;for(D=0;D!==I;D++){let j=N[D];j.update();for(let y=0,x=j.equations.length;y!==x;y++){let h=j.equations[y];H.addEquation(h)}}if(H.solve(J,this),X)U.solve=W6.now()-E;H.removeAllEquations();let q=Math.pow;for(D=0;D!==Q;D++){let j=W[D];if(j.type&G){let y=q(1-j.linearDamping,J),x=j.velocity;x.scale(y,x);let h=j.angularVelocity;if(h){let o=q(1-j.angularDamping,J);h.scale(o,h)}}}if(this.dispatchEvent(wq),X)E=W6.now();let A=this.stepnumber%(this.quatNormalizeSkip+1)===0,w=this.quatNormalizeFast;for(D=0;D!==Q;D++)W[D].integrate(J,A,w);if(this.clearForces(),this.broadphase.dirty=!0,X)U.integrate=W6.now()-E;this.stepnumber+=1,this.dispatchEvent(Tq);let T=!0;if(this.allowSleep){T=!1;for(D=0;D!==Q;D++){let j=W[D];if(j.sleepTick(this.time),j.sleepState!==v1.SLEEPING)T=!0}}this.hasActiveBodies=T}emitContactEvents(){let J=this.hasAnyEventListener("beginContact"),Z=this.hasAnyEventListener("endContact");if(J||Z)this.bodyOverlapKeeper.getDiff(d8,c8);if(J){for(let Q=0,W=d8.length;Q<W;Q+=2)S5.bodyA=this.getBodyById(d8[Q]),S5.bodyB=this.getBodyById(d8[Q+1]),this.dispatchEvent(S5);S5.bodyA=S5.bodyB=null}if(Z){for(let Q=0,W=c8.length;Q<W;Q+=2)j5.bodyA=this.getBodyById(c8[Q]),j5.bodyB=this.getBodyById(c8[Q+1]),this.dispatchEvent(j5);j5.bodyA=j5.bodyB=null}d8.length=c8.length=0;let $=this.hasAnyEventListener("beginShapeContact"),K=this.hasAnyEventListener("endShapeContact");if($||K)this.shapeOverlapKeeper.getDiff(d8,c8);if($){for(let Q=0,W=d8.length;Q<W;Q+=2){let H=this.getShapeById(d8[Q]),Y=this.getShapeById(d8[Q+1]);if(n8.shapeA=H,n8.shapeB=Y,H)n8.bodyA=H.body;if(Y)n8.bodyB=Y.body;this.dispatchEvent(n8)}n8.bodyA=n8.bodyB=n8.shapeA=n8.shapeB=null}if(K){for(let Q=0,W=c8.length;Q<W;Q+=2){let H=this.getShapeById(c8[Q]),Y=this.getShapeById(c8[Q+1]);if(s8.shapeA=H,s8.shapeB=Y,H)s8.bodyA=H.body;if(Y)s8.bodyB=Y.body;this.dispatchEvent(s8)}s8.bodyA=s8.bodyB=s8.shapeA=s8.shapeB=null}}clearForces(){let J=this.bodies,Z=J.length;for(let $=0;$!==Z;$++){let K=J[$];K.force,K.torque,K.force.set(0,0,0),K.torque.set(0,0,0)}}}new y6;var dK=new t0,W6=globalThis.performance||{};if(!W6.now){let J=Date.now();if(W6.timing&&W6.timing.navigationStart)J=W6.timing.navigationStart;W6.now=()=>Date.now()-J}new _;var Tq={type:"postStep"},wq={type:"preStep"},w5={type:v1.COLLIDE_EVENT_NAME,body:null,contact:null},Sq=[],jq=[],fq=[],vq=[],d8=[],c8=[],S5={type:"beginContact",bodyA:null,bodyB:null},j5={type:"endContact",bodyA:null,bodyB:null},n8={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},s8={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var QQ={logos:{vrcmods:'<defs><path id="k" d="M149 38c19 0 33 12 38 28 3 10 4 20 7 28 12-2 20 1 25 8 5 6 7 12 8 19l-15 3c-2-6-6-9-11-8 3 18-2 38-14 52H91c-11-12-15-32-11-56 1-8-1-11-3-12-3 3-5 7-6 11l-13-5c3-12 12-22 25-23 9-1 14-7 19-17 6-18 26-28 47-28Z"/></defs><g class="fill" fill="var(--teal)"><use href="#k"/><rect x="60" y="163" width="160" height="46" rx="11"/></g><use href="#k" fill="var(--line)"/><path class="white thin" d="M211 122c-3 4-4 10-2 15 2 5 6 3 7 1l3 12c1 4 6 3 6-1v-11c5-1 7-10 3-17ZM58 105c-6 3-9 8-8 13l-5 10c-1 4 4 5 6 2l5-6c5 2 12-4 15-13Z"/><ellipse class="white thin" cx="111" cy="66" rx="9" ry="10"/><ellipse class="white thin" cx="149" cy="69" rx="11" ry="11"/><path class="white thin" d="M94 76c6-6 14 0 22 0 6-6 14-2 20 3 10 5 20 1 27 3-1 10-13 18-29 19-16-1-30-11-40-25Z"/><path class="on thin" d="M95 77c13 7 21 12 35 13 14 1 24-2 32-7"/><circle class="dot" cx="108" cy="65" r="5"/><circle class="dot" cx="146" cy="70" r="6"/><circle class="dot" cx="121" cy="79" r="1.5"/><circle class="dot" cx="129" cy="80" r="1.5"/><path fill="#fff" d="M71 164c46-2 92-1 138 0 8 0 11 4 11 11 1 8 1 16 0 23 0 8-4 11-11 11-46 1-92 1-138 0-8 0-11-4-11-11-1-8-1-16 0-23 0-7 4-11 11-11Z"/><path fill="#20242b" stroke="none" d="M133 168c25-1 50-1 74 0 6 0 9 3 9 8v21c0 5-3 8-9 8-24 1-49 1-74 0-5 0-8-3-8-8v-21c0-5 3-8 8-8Z"/><text x="94" y="195" font-size="24" fill="#20242b">VRC</text><text x="170" y="195" font-size="24" fill="#fff">MODS</text>',crateyard:'<defs><path id="j" d="M75 136c-1-32 23-52 49-58 10-3 14-12 16-24 2 12 7 21 17 24 27 6 50 26 49 58ZM139 53c-7-13-25-17-38-13 5 14 23 20 38 13ZM141 53c5-15 25-23 41-18-4 15-24 25-41 18Z"/></defs><use href="#j" fill="#fff" stroke="none"/><use href="#j" class="fill" fill="var(--jelly)"/><path d="M75 136c-1-32 23-52 49-58 10-3 14-12 16-24 2 12 7 21 17 24 27 6 50 26 49 58M139 53c-7-13-25-17-38-13 5 14 23 20 38 13ZM141 53c5-15 25-23 41-18-4 15-24 25-41 18Z"/><path stroke="#fff" d="M89 112c3-8 8-13 15-17"/><ellipse class="dot" cx="117" cy="110" rx="7" ry="9"/><ellipse class="dot" cx="163" cy="110" rx="7" ry="9"/><circle cx="120" cy="106" r="2.5" fill="#fff" stroke="none"/><circle cx="166" cy="106" r="2.5" fill="#fff" stroke="none"/><path class="on" d="M132 121c4 6 13 6 17 0"/><path fill="#fff" stroke="none" d="M63 137c52-2 103-2 154-1l-1 73H64Z"/><path class="fill" fill="var(--wood)" d="M63 137c52-2 103-2 154-1l-1 68H64Z"/><path d="M63 137c52-2 103-2 154-1 1 24 0 49-1 73-51 1-101 1-152 0-1-24-2-48-1-72ZM86 137c1 24 0 48 0 72M194 137c-1 24 0 48 0 72M87 173c36-2 71 0 106-1"/><path fill="var(--jelly)" d="M103 137v16c0 9 15 9 15 0v-16M162 137v10c0 8 13 8 13 0v-10"/><path d="M74 148h1M74 197h1M205 148h1M205 197h1"/><text x="140" y="196" font-size="15" fill="var(--line)">CRATEYARD</text>',sbox:'<defs><path id="t" d="M71 120c33-1 46-16 49-38 1-8 0-16 0-24 0-20 11-32 31-32 19 0 30 10 30 30 1 16 0 32-1 46 10-1 21 0 29 5 10 7 11 23 3 31 9 6 9 20-1 26 4 7 3 17-7 23 2 8-1 17-9 20-15 4-33 2-43-1-10 2-22 0-32-4-14-6-28-7-45-3-15-23-15-59-4-79Z"/></defs><use href="#t" fill="#fff" stroke="none"/><use href="#t" class="fill" fill="var(--skin)"/><path d="M180 117c1-19 2-41 1-61 0-20-11-30-30-30-20 0-31 12-31 32 0 8 1 16 0 24-3 22-16 37-49 38-11 20-11 56 4 79 17-4 31-3 45 3 10 4 21 6 32 4"/><path fill="var(--skin)" d="M120 64c-9-2-11 5-8 11 2 6 6 7 8 7M182 65c6 0 5 14-1 17"/><path d="M116 166c12-2 21-8 28-17"/><path d="M180 102c10-1 21 0 29 5 10 7 11 26-1 31-12 4-38 10-55 7-8-3-9-15-1-22 8-6 24-3 28-5 4-2 7-5 12-6M153 145c-10 3-11 18-2 21 19 5 47 4 59-2 11-6 11-21 0-27M151 166c-9 4-9 18-1 21 18 5 44 4 55-1 10-5 10-16 5-22M151 187c-7 4-7 15 0 18 13 5 33 5 44 2 9-4 11-13 9-20"/><path class="thin" d="M152 129c4-2 8-2 11-1 1 4 1 7 0 10-4 1-8 1-11 0-1-3-1-6 0-9ZM151 151c4-1 7-1 10 0 1 3 1 7 0 10-3 1-7 1-10 0-1-3-1-7 0-10ZM151 172c3-1 6-1 9 0 1 3 1 6 0 9-3 1-6 1-9 0-1-3-1-6 0-9ZM152 192c3-1 5-1 7 0 1 3 1 5 0 8-2 1-5 1-7 0-1-3-1-5 0-8Z"/><path class="white thin" d="M133 65c0 11 16 11 16 0ZM163.5 65c0 11 13 11 13 0Z"/><circle class="dot" cx="142" cy="68" r="3"/><circle class="dot" cx="170" cy="68" r="3"/><path class="thin" d="M133 65c0-10 16-10 16 0ZM163.5 65c0-10 13-10 13 0ZM154 74c2 4 7 4 9 0M140 80c9 9 26 9 35 0M152 95c4 2 8 2 12 0"/>',buglab:'<defs><path id="b" d="M102 46c14-4 26-15 45-15 23 0 38 13 41 31 10 0 14 8 10 16-3 8-8 12-13 17-13 10-45 13-63 8-14-3-25-9-30-17-10-4-12-14-8-22 1-8 2-14 4-18 4-4 10-3 14 0Z"/><g id="f"><use href="#b" fill="#fff" stroke="none"/><use href="#b" class="fill" fill="var(--frog)"/><use href="#b"/><path class="thin" d="M87 82c13 6 32 6 45-3M133 88c14-3 27 0 26 7-2 6-17 6-33 3M188 62c-13 4-21 16-19 28 2 5 7 4 11 0M190 73c-6 3-10 9-12 15M158 105l15-8M170 105l12-9M107 57c4-6 14-8 21-2"/><ellipse class="white thin" cx="119" cy="67" rx="9" ry="8.5"/><ellipse class="dot" cx="119" cy="67" rx="5" ry="4"/><ellipse class="white thin" cx="87" cy="56" rx="3.5" ry="6"/><circle class="dot" cx="86" cy="57" r="2"/><circle cx="94" cy="73" r="1.5" fill="var(--line)" stroke="none"/></g></defs><use href="#f" y="104"/><use href="#f" y="53"/><use href="#f" y="2"/>'},poster:`<path fill="#e8762c" d="M6 6C80 3 160 4 234 7 236 116 235 226 233 334 156 337 82 336 7 333 4 224 5 114 6 6Z"/>
    <path fill="#b9481d" stroke="none" d="M9 9H120V331H10C7 224 8 116 9 9Z"/>
    <path fill="#ffb84a" fill-opacity=".35" stroke="none" d="M120 60L231 20V90L120 96ZM120 120L231 130V210L120 170Z"/>
    <path stroke-width="17" d="M202 232L186 72C184 54 200 46 212 56"/><path stroke="#d8372e" stroke-width="9" d="M202 232L186 72C184 54 200 46 212 56"/>
    <path fill="#f58a2c" d="M34 292C34 240 66 214 118 214S206 240 208 292Z"/><path fill="#5b6270" d="M78 222C92 246 148 246 164 222L172 236C152 264 90 264 68 236Z"/><path stroke-width="4" d="M62 292V262M180 292V262"/>
    <circle cx="120" cy="274" r="13" fill="var(--line)" stroke="#ffd34d" stroke-width="3"/><path stroke="#ffd34d" stroke-width="3.5" d="M114 267C118 266 119 268 120 271L126 281M120 272L114 281"/>
    <g transform="translate(4 62) scale(.79)" stroke-width="6"><defs><clipPath id="pch"><path d="M76 74C70 52 68 32 72 16C90 22 108 34 120 46C138 41 156 40 174 44C190 26 210 12 232 8C240 30 242 56 238 80C250 96 256 114 255 130L267 137L254 144L263 156L246 160C232 184 196 199 150 199C104 199 66 186 52 162L38 161L47 149L34 141L48 133C48 110 58 90 76 74Z"/></clipPath><clipPath id="pel"><ellipse cx="91" cy="121" rx="18" ry="21"/></clipPath><clipPath id="per"><ellipse cx="164" cy="119" rx="22" ry="23"/></clipPath></defs><g><path fill="#f79a3e" stroke="none" d="M76 74C70 52 68 32 72 16C90 22 108 34 120 46C138 41 156 40 174 44C190 26 210 12 232 8C240 30 242 56 238 80C250 96 256 114 255 130L267 137L254 144L263 156L246 160C232 184 196 199 150 199C104 199 66 186 52 162L38 161L47 149L34 141L48 133C48 110 58 90 76 74Z"/><g clip-path="url(#pch)" stroke="none"><path fill="#e37f24" d="M262 90C258 150 220 186 130 184C90 184 60 172 44 150L40 210H270Z"/><path fill="#ffb562" d="M84 78C104 58 128 52 150 52C130 60 104 74 92 94Z"/><path fill="#f59c97" d="M82 32C94 38 103 45 110 53C98 58 90 66 86 74C81 60 80 46 82 32ZM222 24C228 44 230 62 227 82C216 66 204 56 188 50C198 38 209 30 222 24Z"/><path stroke="#fff3e2" stroke-width="4" d="M90 72C94 64 98 58 104 54M96 74C98 68 102 63 107 60M222 78C216 66 208 58 198 52M212 72C207 65 202 60 194 56"/><path stroke="#cf6417" stroke-width="8" d="M106 56C108 66 110 74 110 82M134 46C133 58 133 68 134 80M162 47C160 58 158 68 158 78M262 104C248 104 238 107 230 112M264 124C250 122 240 124 232 128M40 112C50 112 56 114 62 118"/><path fill="#fff3e2" d="M122 134C108 132 92 144 80 152C62 166 84 204 130 204C178 204 196 176 180 158C168 144 142 134 122 134Z"/><path fill="#a3560a" fill-opacity=".2" d="M60 176C100 194 160 194 214 168V210H60Z"/></g><path d="M76 74C70 52 68 32 72 16C90 22 108 34 120 46C138 41 156 40 174 44C190 26 210 12 232 8C240 30 242 56 238 80C250 96 256 114 255 130L267 137L254 144L263 156L246 160C232 184 196 199 150 199C104 199 66 186 52 162L38 161L47 149L34 141L48 133C48 110 58 90 76 74Z"/><g stroke-width="4"><ellipse cx="91" cy="121" rx="18" ry="21" fill="#7ee05a"/><ellipse cx="164" cy="119" rx="22" ry="23" fill="#7ee05a"/></g><g clip-path="url(#pel)" stroke="none"><path fill="#3fae45" d="M70 98H112V118C100 108 84 108 70 118Z"/><g><ellipse cx="91" cy="122" rx="9.5" ry="14" fill="#15171b"/><circle cx="87" cy="115" r="4.5" fill="#fff"/><circle cx="95" cy="129" r="2" fill="#fff"/></g></g><g clip-path="url(#per)" stroke="none"><path fill="#3fae45" d="M140 94H188V116C174 104 154 104 140 116Z"/><g><ellipse cx="164" cy="120" rx="12" ry="16" fill="#15171b"/><circle cx="159" cy="112" r="5.5" fill="#fff"/><circle cx="169" cy="128" r="2.5" fill="#fff"/></g></g><path d="M73 116C76 102 84 98 93 99C101 100 107 106 109 114M142 114C145 101 154 95 165 95C176 95 184 102 187 114M187 114L194 108M73 116L67 111"/><path fill="#f0827f" stroke-width="3.5" d="M112 144C119 141 128 141 135 144C134 151 128 156 124 156C119 156 113 151 112 144Z"/><path stroke-width="4" d="M124 157V163C120 173 106 174 101 165M124 163C129 174 144 174 149 165"/></g>
      <path fill="#7a4420" stroke-width="4" d="M106 172C112 180 138 180 144 172C146 188 136 204 125 206C114 204 104 188 106 172Z"/><path stroke-width="4" d="M116 170C121 174 129 174 134 170"/>
      <path fill="#fff" fill-opacity=".18" stroke-width="9" d="M66 98H114L112 142H70ZM138 94H192L190 140H142Z"/><path stroke-width="8" d="M114 114C122 108 130 108 138 112M192 108L240 102M66 110L54 108"/><path stroke="#fff" stroke-width="4" d="M76 108L86 104M150 106L162 101"/></g>
    <g fill="#fff8e6" stroke="none" font-weight="800"><text x="108" y="52" font-size="30" textLength="172">NINE LIVES</text><text x="210" y="38" font-size="20">2</text><text x="120" y="308" font-size="11.5" textLength="188">The right cat in the wrong place</text><text x="120" y="324" font-size="9" fill="#ffd9a8">RATED M FOR MEOW</text></g>
    <path stroke-width="3" fill="#fffd" d="M-14 14L22 -10 30 4-6 26ZM218-8L254 14 246 28 210 6Z"/>`};var j0='"Shantell Sans", sans-serif',k8=[{id:"vrcmods",play:"Start browsing",url:"https://vrcmods.com",name:"vrcmods.com",title:"VRCMods",text:"Thousands of free VRChat avatars, models and Unity assets.",dark:"#04110f",light:"#4dd0c4",loading:["Waking up avatars","Counting polygons","Asking for the way","Compiling shaders"]},{id:"crateyard",play:"Start creating",url:"https://crateyard.com",name:"crateyard.com",title:"Crateyard",text:"Make VRChat avatars and 3D assets right in your browser.",dark:"#150d16",light:"#ffb454",loading:["Watering the sprout","Opening crates","Rigging the jelly","Sanding splinters"]},{id:"sbox",play:"Open the tools",url:"https://sbox.cool",name:"sbox.cool",title:"sbox.cool",text:"Free model, material and terrain tools for s&box developers.",dark:"#0b0615",light:"#a855f7",loading:["Raising mountains","Flexing the thumb","Importing models","Baking materials"]},{id:"buglab",play:"Start playing",url:"https://buglabgames.com",name:"buglabgames.com",title:"BugLab Games",text:"Free, quirky games for s&box. Making games, not bugs.",dark:"#0c2413",light:"#58c66b",loading:["Stacking frogs","Hiding bugs","Labelling jars","Ribbiting"]}];function n0(J,Z,$){let K=document.createElement("canvas");return K.width=J,K.height=Z,$?.(K.getContext("2d"),J,Z),K}function s0(J){let Z=new pJ(J);return Z.colorSpace=fJ,Z.anisotropy=8,Z}var xq=`svg{--line:#14161b;--teal:#3fd6c0;--jelly:#46dba2;--wood:#d98d45;--skin:#e29a66;--frog:#63b857;fill:none;stroke:var(--line);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.logo .fill{stroke:none;transform:translate(5px,4px)}.dot{fill:var(--line);stroke:none}.white{fill:#fff}.thin{stroke-width:2.5}`,EX="";async function NX(){let[J]=await Promise.all([fetch("/shantell-sans.woff2").then(($)=>$.blob()),document.fonts.load(`800 40px ${j0}`)]);EX=`@font-face{font-family:S;src:url(${await new Promise(($)=>{let K=new FileReader;K.onload=()=>$(K.result),K.readAsDataURL(J)})});font-weight:400 800}`}async function y5(J,Z,$,K,Q="xMidYMid meet"){let W=new Image;return W.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${J}" width="${Z}" height="${$}" preserveAspectRatio="${Q}"><style>${EX}text{font-family:S;font-weight:800;stroke:none;text-anchor:middle}${xq}</style>${K}</svg>`),await W.decode(),n0(Z,$,(H)=>H.drawImage(W,0,0,Z,$))}var N8=(J,Z)=>Array.from({length:J},($,K)=>Z(K)).join(""),v0=(J,Z,$=1)=>(Math.sin(J*127.1+$*311.7)*43758.5453%1+1)%1*Z,t7=(J,Z,$,K,Q)=>`<radialGradient id="${J}" gradientUnits="userSpaceOnUse" cx="${$}" cy="${K}" r="${Q}"><stop offset="0" stop-color="${Z}"/><stop offset="1" stop-color="${Z}" stop-opacity="0"/></radialGradient>`,a6=(J,...Z)=>`<linearGradient id="${J}" x2="0" y2="1">${Z.map(([$,K])=>`<stop offset="${$}" stop-color="${K}"/>`).join("")}</linearGradient>`,bq={vrcmods:`<defs>${a6("bg",[0,"#020807"],[0.6,"#07302c"],[1,"#0b5a50"])}${t7("g","#4dd0c4",310,300,270)}${a6("tt",[0,"#ffffff"],[0.5,"#c9fff6"],[0.52,"#3fc9b7"],[1,"#0d7f73"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><g fill="#d8fff8" stroke="none">${N8(90,(J)=>`<circle cx="${v0(J,620)}" cy="${v0(J,340,2)}" r="${0.6+v0(J,2.2,3)}" opacity="${0.3+v0(J,0.7,4)}"/>`)}</g>
    <g stroke="#4dd0c4" stroke-width="2.5" opacity=".75">${N8(17,(J)=>`<path d="M310 372L${-660+J*121} 570"/>`)}${N8(8,(J)=>`<path d="M0 ${376+J*J*3.7}H620"/>`)}</g>
    <path fill="url(#g)" opacity=".8" stroke="none" d="M0 0H620V560H0Z"/>`,crateyard:`<defs>${a6("bg",[0,"#0d0a12"],[1,"#1c1220"])}${t7("a","#c47d12",110,420,330)}${t7("b","#12937f",330,330,330)}${t7("c","#9c1f66",560,420,300)}${a6("tt",[0,"#fff7dc"],[0.5,"#ffd27a"],[0.52,"#f39a2d"],[1,"#b35410"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#a)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#b)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#c)" stroke="none" d="M0 0H620V560H0Z"/>
    <g stroke="#fff" stroke-width="1.5" opacity=".09">${N8(16,(J)=>`<path d="M${J*42} 0V560M0 ${J*42}H620"/>`)}</g>
    ${[[48,408,96,9],[482,420,104,-8],[92,330,64,-12],[508,336,62,14]].map(([J,Z,$,K])=>`<g transform="translate(${J} ${Z}) rotate(${K})" stroke-width="5"><path fill="#8a5426" d="M0 0H${$}V${$}H0Z"/><path fill="#b87738" d="M9 9H${$-9}V${$-9}H9Z"/><path d="M9 ${$-9}L${$-9} 9M9 ${$/3}H${$-9}M9 ${$*0.67}H${$-9}"/></g>`).join("")}
    <g fill="#ffe9b0" stroke="none">${N8(36,(J)=>`<circle cx="${v0(J,620,5)}" cy="${120+v0(J,330,6)}" r="${1+v0(J,3,7)}" opacity="${0.25+v0(J,0.6,8)}"/>`)}</g>`,sbox:`<defs>${a6("bg",[0,"#08040f"],[0.55,"#2d0f52"],[1,"#7c2fd0"])}${t7("g","#d8b4fe",310,260,240)}${a6("m",[0,"#c99cff"],[1,"#2b0f4d"])}${a6("tt",[0,"#ffffff"],[0.5,"#ead5ff"],[0.52,"#a855f7"],[1,"#5b18a8"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><circle cx="310" cy="250" r="150" fill="#f3e2ff" stroke="none" opacity=".16"/><path fill="url(#g)" opacity=".7" stroke="none" d="M0 0H620V560H0Z"/>
    <path fill="url(#m)" stroke="#1a0833" stroke-width="4" d="M-10 470L60 330 96 372 160 262 222 366 262 330 330 420 400 318 446 372 512 268 572 356 630 312V570H-10Z"/>
    <g stroke="#ecd9ff" stroke-width="1.8" opacity=".55">${N8(12,(J)=>`<path d="M-10 ${400+J*15}Q155 ${360+J*17} 310 ${400+J*15}T630 ${400+J*15}"/>`)}${N8(20,(J)=>`<path d="M${310+(J-9.5)*34} 400L${310+(J-9.5)*92} 570"/>`)}</g>
    <path fill="#fff" fill-opacity=".85" stroke="none" d="M160 262L180 296 164 290 152 300 142 292ZM512 268L532 304 516 296 504 306 492 298Z"/>`,buglab:`<defs>${a6("bg",[0,"#f8fbf4"],[1,"#d6ead0"])}${a6("tt",[0,"#5fc56d"],[0.5,"#3c9a4c"],[0.52,"#23713a"],[1,"#0f4423"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><g stroke="#7ab883" stroke-width="1.5" opacity=".5">${N8(26,(J)=>`<path d="M${J*25} 0V560M0 ${J*25}H620"/>`)}</g><g stroke="#3f8f50" stroke-width="2" opacity=".5">${N8(7,(J)=>`<path d="M${J*100} 0V560M0 ${J*100}H620"/>`)}</g>
    <g stroke="#1d5a30" stroke-width="5"><path fill="#cdf5d2" fill-opacity=".8" d="M56 300V250M56 250H104V300L146 396C150 408 144 416 132 416H28C16 416 10 408 14 396L56 300Z"/><path fill="#5fd06f" d="M34 352C60 340 96 364 126 350L146 396C150 408 144 416 132 416H28C16 416 10 408 14 396Z"/><circle cx="66" cy="384" r="7" fill="#fff"/><circle cx="96" cy="372" r="5" fill="#fff"/><path d="M48 250H112"/>
    <circle cx="534" cy="300" r="52" fill="#e6fbff" fill-opacity=".8"/><path stroke-width="16" d="M500 342L462 402"/><g stroke-width="4"><ellipse cx="534" cy="302" rx="17" ry="23" fill="#e35d4f"/><path d="M534 280V325M517 292L502 284M516 304H499M518 316L504 326M551 292L566 284M552 304H569M550 316L564 326M528 280L520 268M540 280L548 268"/></g></g>`};async function FX(J){let Z=await y5("20 0 240 240",960,960,`<g class="logo">${QQ.logos[J.id]}</g>`),$=Z.width,{data:K}=Z.getContext("2d").getImageData(0,0,$,$),Q=$,W=0,H=$,Y=0;for(let E=3,N=0;E<K.length;E+=4,N++){if(K[E]<20)continue;let F=N%$,R=N/$|0;Q=Math.min(Q,F),W=Math.max(W,F),H=Math.min(H,R),Y=Math.max(Y,R)}let X=W-Q+1,U=Y-H+1,G=700/Math.max(X,U);return n0(720,720,(E)=>E.drawImage(Z,Q,H,X,U,360-X*G/2,360-U*G/2,X*G,U*G))}function DX(J,Z,$,K,Q,W,H){let Y=n0(Z.width,Z.height,(E,N,F)=>{E.drawImage(Z,0,0),E.globalCompositeOperation="source-in",E.fillStyle="#fff",E.fillRect(0,0,N,F)}),X=n0(Q+W*4,Q+W*4,(E)=>{for(let N=0;N<40;N++)E.drawImage(Y,W*2+Math.cos(N*0.157)*W,W*2+Math.sin(N*0.157)*W,Q,Q)}),U=$-Q/2,G=K-Q/2;J.save(),J.shadowColor=H,J.shadowBlur=W*7,J.drawImage(X,U-W*2,G-W*2),J.shadowColor="#000a",J.shadowBlur=W*2,J.shadowOffsetY=W*1.4,J.drawImage(X,U-W*2,G-W*2),J.restore(),J.drawImage(Z,U,G,Q,Q)}function OX(J,Z,$,K,Q,W,[H,Y,X],U){J.save(),J.textAlign="center",J.textBaseline="alphabetic",J.lineJoin="round",J.font=`800 ${W}px ${j0}`;let G=Math.min(1,Q/J.measureText(Z).width);W*=G,J.font=`800 ${W}px ${j0}`,J.strokeStyle=J.fillStyle=U,J.lineWidth=W*0.2;for(let N=9;N>=0;N--)J.strokeText(Z,$,K+N*W*0.012),J.fillText(Z,$,K+N*W*0.012);J.strokeStyle="#fff",J.lineWidth=W*0.075,J.strokeText(Z,$,K);let E=J.createLinearGradient(0,K-W*0.75,0,K+W*0.08);[[0,"#ffffff"],[0.2,H],[0.55,Y],[0.57,X],[1,Y]].forEach(([N,F])=>E.addColorStop(N,F)),J.fillStyle=E,J.fillText(Z,$,K),J.restore()}var RX={vrcmods:[["#b8fff2","#3fd6c0","#128a7b"],"#03211e","Dress up. Log in."],crateyard:[["#ffeab0","#ffb52e","#d9690f"],"#3b1405","Build it. Wear it."],sbox:[["#f0dcff","#b368ff","#6d1fd0"],"#1c0538","Tools for makers"],buglab:[["#c9ffcf","#4fcf63","#17823a"],"#06280f","Games, not bugs"]},qX=(J,Z,$)=>y5("0 0 620 560",Z,$,bq[J.id],"xMidYMid slice");async function MX(J,Z){let[Q,W,H]=RX[J.id],Y=await qX(J,1200,1180),X=Y.getContext("2d"),U=X.createRadialGradient(600,590,260,600,590,860);U.addColorStop(0,"#0000"),U.addColorStop(1,J.id==="buglab"?"#0a3a1899":"#000c"),X.fillStyle=U,X.fillRect(0,0,1200,1180),X.save(),X.translate(600,610),X.globalAlpha=0.2,X.fillStyle=J.light;for(let E=0;E<18;E++)X.rotate(Math.PI/9),X.beginPath(),X.moveTo(0,0),X.lineTo(900,-70),X.lineTo(900,70),X.fill();X.restore(),DX(X,Z,600,640,600,13,J.light),OX(X,J.title,600,232,1010,236,Q,W),X.fillStyle=J.dark,X.fillRect(0,1010,1200,170),X.fillStyle=J.light,X.fillRect(0,1002,1200,10),X.textAlign="center",X.fillStyle="#fff",X.font=`800 66px ${j0}`,X.fillText(J.name,600,1090,640),X.fillStyle=J.light,X.font=`700 38px ${j0}`,X.fillText(H,600,1142),X.fillStyle="#fff",X.fillRect(48,1036,122,118),X.fillStyle="#111",X.font=`800 78px ${j0}`,X.fillText("M",109,1106),X.font=`800 24px ${j0}`,X.fillText("FOR MEOW",109,1140,108),X.fillStyle="#fff",X.fillRect(1030,1036,122,118),X.fillStyle="#111",X.font=`800 46px ${j0}`,X.fillText("PC",1091,1078),X.font=`800 25px ${j0}`,X.fillText("CD-ROM",1091,1106,108);for(let E=0;E<15;E++)X.fillRect(1044+E*6.6,1116,2+E*7%3,28);let G=X.createLinearGradient(0,0,1200,1180);return[["#fff",0],[J.light,0.25],["#fff",0.5],[J.light,0.75],["#fff",1]].forEach(([E,N])=>G.addColorStop(N,E)),X.strokeStyle=G,X.lineWidth=14,X.strokeRect(7,7,1186,1166),Y}async function LX(J,Z){let[Q,W]=RX[J.id],H=await qX(J,1024,1024),Y=(X,U,G,E)=>{X.beginPath(),X.arc(512,512,U,0,7),X.strokeStyle=G,X.lineWidth=E,X.stroke()};return n0(1024,1024,(X)=>{let U=(M,O)=>{X.beginPath(),X.arc(512,512,M,0,Math.PI*2),X.moveTo(512+O,512),X.arc(512,512,O,0,Math.PI*2,!0),X.clip()};U(508,64);let G=X.createConicGradient(0.5,512,512);["#f4f7fb","#a9b5c6","#d5f5ff","#d9c4ff","#ffd0e4","#eef2f7","#a9b5c6","#cbffe1","#fff2bd","#f4f7fb"].forEach((M,O,D)=>G.addColorStop(O/(D.length-1),M)),X.fillStyle=G,X.fillRect(0,0,1024,1024),X.save(),U(488,132),X.drawImage(H,0,0);let E=X.createRadialGradient(512,512,150,512,512,488);E.addColorStop(0,J.dark+"66"),E.addColorStop(0.72,J.dark+"22"),E.addColorStop(1,J.dark+"f2"),X.fillStyle=E,X.fillRect(0,0,1024,1024),X.fillStyle=J.dark+"d9",X.fillRect(0,648,1024,400),X.fillStyle=J.light,X.fillRect(0,644,1024,7),X.restore(),DX(X,Z,512,218,276,8,J.light),OX(X,J.title,512,790,640,150,Q,W),X.textAlign="center",X.fillStyle="#fff",X.font=`700 40px ${j0}`,X.fillText(J.name,512,868),X.fillStyle="#ffffffd9",X.font=`700 23px ${j0}`,X.textBaseline="middle";let N=`${J.title.toUpperCase()} * PLEASE DO NOT LICK THE DISC * DO NOT FEED TO CAT * `.repeat(2),F=Math.PI*2/N.length;[...N].forEach((M,O)=>{X.save(),X.translate(512,512),X.rotate(O*F),X.fillText(M,0,-466),X.restore()}),X.globalCompositeOperation="screen",X.globalAlpha=0.26;let R=X.createConicGradient(0.9,512,512);["#0000","#7fe8ff","#0000","#0000","#ff9ed8","#fff3a0","#0000","#0000","#9dffb8","#0000"].forEach((M,O,D)=>R.addColorStop(O/(D.length-1),M)),X.fillStyle=R,X.fillRect(0,0,1024,1024),X.globalCompositeOperation="source-over",X.globalAlpha=1,Y(X,488,J.light,8),Y(X,500,"#ffffffaa",5),Y(X,132,J.light,8),Y(X,98,"#ffffffcc",6),Y(X,68,"#8893a5",8)})}var VX=()=>y5("4 4 232 332",696,996,QQ.poster.replace(/<path stroke-width="3" fill="#fffd"[^>]*\/>/,"")),hq={sunset:["#5b45b0","#c060b4","#ff8f7d","#ffc977","#fff0a8","#574a8f","#3b3468"],night:["#060a24","#121b48","#22306b","#3a4a8c","#f3f6ff","#141a3c","#0b1029"],day:["#3f9df0","#74bff7","#a8dbfb","#d9f2ff","#fff3b0","#6fbf6a","#4d7fa8"]};function IX(J){let[Z,$,K,Q,W,H,Y]=hq[J],X=J!=="day";return y5("0 0 420 360",840,720,`<defs>${a6("s",[0,Z],[0.4,$],[0.68,K],[1,Q])}${t7("g",W,120,J==="night"?80:240,170)}${a6("h",[0,H],[1,Y])}</defs>
    <path fill="url(#s)" stroke="none" d="M0 0H420V360H0Z"/>${X?`<g fill="#fff" stroke="none">${N8(J==="night"?80:22,(U)=>`<circle cx="${v0(U,420,9)}" cy="${v0(U,J==="night"?250:110,10)}" r="${0.6+v0(U,1.5,11)}"/>`)}</g>`:""}
    <path fill="url(#g)" stroke="none" d="M0 0H420V360H0Z" opacity=".8"/><circle cx="120" cy="${J==="night"?80:240}" r="32" fill="${W}" stroke="none"/>
    <g fill="#fff" stroke="none" opacity="${J==="night"?0.14:0.75}"><path d="M210 112c-20 0-22-24-2-28 2-22 36-26 44-6 18-10 38 4 32 20 14 2 10 14-2 14ZM20 70c-14 0-15-17-1-20 2-15 25-18 31-4 13-7 26 3 22 14 10 1 7 10-1 10Z"/></g>
    <path fill="url(#h)" stroke="none" d="M0 290C60 262 110 270 170 286S330 250 420 280V360H0Z"/><path fill="${Y}" stroke="none" d="M194 300L200 110 206 24 213 20 219 112 228 300Z"/><path stroke="#fff" stroke-opacity=".35" stroke-width="2" d="M212 40V280M201 150L222 146M200 200L224 196"/>
    <path fill="${Y}" stroke="none" d="M250 300V262H270V248H288V300ZM296 300V270H322V300ZM40 306V276H58V260H76V306Z"/><g fill="#ffd873" stroke="none"><path d="M255 270h5v6h-5ZM275 256h5v6h-5ZM302 278h5v6h-5ZM312 286h5v6h-5ZM62 268h5v6h-5ZM46 284h5v6h-5Z"/></g>
    <path fill="${H}" stroke="none" d="M0 322C90 296 170 330 250 312S370 306 420 320V360H0Z"/>`)}function BX(){return n0(2048,1024,(J,Z,$)=>{for(let Q=0;Q<6;Q++){let W=Q*$/6,H=v0(Q,16,21);J.fillStyle=`hsl(${25+v0(Q,4,22)} 47% ${45+H/2}%)`,J.fillRect(0,W,Z,$/6);for(let Y=0;Y<34;Y++){let X=W+v0(Y+Q*50,$/6,23),U=v0(Y,14,24)-7;J.strokeStyle=`hsla(20 55% ${22+v0(Y,20,25)}% / ${0.08+v0(Y,0.2,26)})`,J.lineWidth=1+v0(Y,3,27),J.beginPath(),J.moveTo(0,X),J.bezierCurveTo(Z*0.3,X+U,Z*0.6,X-U,Z,X),J.stroke()}for(let Y=0;Y<2;Y++){let X=v0(Y+Q*7,Z,28),U=W+$/6/2+v0(Y+Q,40,29)-20;for(let G=5;G>0;G--)J.strokeStyle=`hsla(18 60% 22% / ${0.32-G*0.045})`,J.lineWidth=3,J.beginPath(),J.ellipse(X,U,G*13,G*5,0,0,7),J.stroke()}J.fillStyle="#4b2a12aa",J.fillRect(0,W,Z,4),J.fillStyle="#ffffff22",J.fillRect(0,W+4,Z,3)}})}function WQ(){let J=n0(256,256,($)=>{$.fillStyle="#8394d4",$.fillRect(0,0,256,256),$.fillStyle="#7e8fd0";for(let K=0;K<256;K+=64)$.fillRect(K,0,32,256);for(let K=0;K<900;K++)$.fillStyle=K%2?"#ffffff0d":"#0000000a",$.fillRect(v0(K,256,31),v0(K,256,32),2,2)}),Z=s0(J);return Z.wrapS=Z.wrapT=kJ,Z.repeat.set(9,5),Z}var zX=()=>y5("0 0 400 300",1024,768,`<defs>${a6("r",[0,"#ff5a44"],[0.5,"#d9261c"],[1,"#94120f"])}${t7("g","#ffe37a",200,150,170)}</defs>
  <path fill="url(#r)" stroke="none" d="M0 0H400V300H0Z"/><path fill="url(#g)" stroke="none" d="M0 0H400V300H0Z"/><path fill="#ffc928" stroke="none" d="M0 96C120 60 260 128 400 82V196C270 232 130 170 0 210Z"/><path fill="#1c1a22" stroke="none" d="M0 90C120 54 260 122 400 76V84C260 130 120 62 0 98ZM0 206C130 166 270 228 400 192V200C270 236 130 174 0 214Z"/>
  <g transform="rotate(-3 200 150)"><text x="204" y="150" font-size="72" fill="#5c0c08">NACHO</text><text x="200" y="146" font-size="72" fill="#d9261c" style="stroke:#fff;stroke-width:9;paint-order:stroke">NACHO</text><text x="200" y="190" font-size="46" fill="#1c1a22">KIBBLE</text></g>
  <g fill="#ffae2b" stroke="#7a3b06" stroke-width="4"><path d="M300 214L366 226 322 270ZM40 220L98 236 50 274ZM318 26L372 40 330 72Z"/></g><text x="196" y="266" font-size="22" fill="#fff">EXTREME FISH FLAVOUR</text><text x="80" y="54" font-size="20" fill="#fff">NET WT: NOT ENOUGH</text>
  ${N8(40,(J)=>`<path stroke="#ffffff66" stroke-width="3" d="M${J*10+3} 0V13M${J*10+3} 287V300"/>`)}`),kX=(J)=>n0(1024,512,(Z,$,K)=>{let[Q,W,H,Y,X]={cola:["#2f6fe8","#0b2f86","#fff","#ff4b3e","COLA"],frag:["#7d35d8","#371070","#a6ff3c","#a6ff3c","FRAG"],volt:["#23262f","#0a0b0f","#a6ff3c","#a6ff3c","VOLT"]}[J],U=Z.createLinearGradient(0,0,0,K);U.addColorStop(0,Q),U.addColorStop(1,W),Z.fillStyle=U,Z.fillRect(0,0,$,K),Z.textAlign="center";for(let G of[$/4,$*3/4]){if(Z.fillStyle=Y,J==="volt")Z.beginPath(),[[20,-190],[-80,20],[-10,20],[-50,180],[90,-50],[20,-50],[80,-190]].forEach(([E,N])=>Z.lineTo(G+E,K/2+N)),Z.fill();else Z.beginPath(),Z.ellipse(G,K/2,190,100,-0.15,0,7),Z.fill(),Z.fillStyle=J==="cola"?H:"#2b0b58",Z.font=`800 120px ${j0}`,Z.fillText(X,G,K/2+42);Z.fillStyle="#fff",Z.font=`700 30px ${j0}`,Z.fillText(J==="volt"?"VOLT ENERGY":"0% NUTRITION",G,K-40)}}),CX=(J,Z)=>n0(256,256,($)=>{$.fillStyle=Z,$.fillRect(0,0,256,256),$.fillStyle="#c9d0da",$.fillRect(62,0,132,84),$.fillStyle=Z,$.fillRect(142,12,32,60),$.fillStyle="#fffdf2",$.fillRect(30,118,196,138),$.fillStyle="#d8443b",$.fillRect(30,118,196,20),$.fillStyle="#23262f",$.textAlign="center",$.font=`700 42px ${j0}`,J.split(`
`).forEach((K,Q)=>$.fillText(K,128,184+Q*44))}),_X=()=>n0(768,600,(J,Z,$)=>{let K=J.createLinearGradient(0,0,Z,$);K.addColorStop(0,"#141a3a"),K.addColorStop(1,"#4a2c8f"),J.fillStyle=K,J.fillRect(0,0,Z,$),J.strokeStyle="#6ef0ff55",J.lineWidth=3;for(let Q=-4;Q<14;Q++)J.beginPath(),J.moveTo(Z/2+(Q-5)*26,280),J.lineTo(Z/2+(Q-5)*150,$),J.stroke();for(let Q=0;Q<8;Q++)J.beginPath(),J.moveTo(0,280+Q*Q*6.5),J.lineTo(Z,280+Q*Q*6.5),J.stroke();J.fillStyle="#ff8b3d",J.beginPath(),J.arc(Z/2,280,150,Math.PI,0),J.fill(),J.beginPath(),[[-140,200],[-120,60],[-40,136],[40,136],[120,60],[140,200]].forEach(([Q,W])=>J.lineTo(Z/2+Q,W)),J.fill(),J.fillStyle="#fff",J.font=`800 74px ${j0}`,J.textAlign="center",J.fillText("SDKMODS",Z/2,$-60),J.strokeStyle="#0a0d1f",J.lineWidth=16,J.strokeRect(8,8,Z-16,$-16)}),PX=(J,Z,$)=>n0(512,640,(K,Q,W)=>{let H=K.createLinearGradient(0,0,Q,W);H.addColorStop(0,Z),H.addColorStop(1,"#0b0c12"),K.fillStyle=H,K.fillRect(0,0,Q,W),K.fillStyle=$,K.globalAlpha=0.22;for(let Y=0;Y<7;Y++)K.beginPath(),K.arc(Q*0.5,W*0.62,40+Y*44,0,7),K.lineWidth=12,K.strokeStyle=$,K.stroke();K.globalAlpha=1,K.beginPath(),[[-95,100],[-95,-60],[-50,-20],[50,-20],[95,-60],[95,100]].forEach(([Y,X])=>K.lineTo(Q/2+Y,W*0.6+X)),K.fill(),K.textAlign="center",K.font=`800 92px ${j0}`,J.split(" ").forEach((Y,X)=>K.fillText(Y,Q/2,120+X*92,Q-40))}),F8=(J,Z,$,{background:K="#fff8e6",color:Q="#23262f",size:W=60,border:H=0}={})=>n0(Z,$,(Y)=>{if(Y.fillStyle=K,Y.fillRect(0,0,Z,$),H)Y.strokeStyle=Q,Y.lineWidth=H,Y.strokeRect(H/2,H/2,Z-H,$-H);Y.fillStyle=Q,Y.textAlign="center",Y.textBaseline="middle",Y.font=`800 ${W}px ${j0}`;let X=J.split(`
`);X.forEach((U,G)=>Y.fillText(U,Z/2,$/2+(G-(X.length-1)/2)*W*1.05))}),AX=()=>n0(1024,1024,(J,Z,$)=>{let K=J.createRadialGradient(500,460,60,500,500,700);K.addColorStop(0,"#1b6bff"),K.addColorStop(0.55,"#0a2a86"),K.addColorStop(1,"#040a2a"),J.fillStyle=K,J.fillRect(0,0,Z,$),J.fillStyle="#0c5a4a",J.fillRect(150,90,620,800),J.strokeStyle="#39d6a3aa",J.lineWidth=3;for(let Q=0;Q<46;Q++){let W=160+v0(Q,590,41),H=100+v0(Q,770,42);J.beginPath(),J.moveTo(W,H),J.lineTo(W+50,H),J.lineTo(W+80,H+36),J.lineTo(W+80,H+90),J.stroke()}for(let Q=0;Q<4;Q++)J.fillStyle=["#1a1d2b","#e2433a","#1a1d2b","#ffcf3f"][Q],J.fillRect(600+Q*38,130,22,300);for(let Q=0;Q<4;Q++)J.fillStyle="#f1ead6",J.fillRect(190,560+Q*76,430,22);J.fillStyle="#c33bd6",J.fillRect(170,600,560,34),J.fillStyle="#20242f",J.fillRect(170,634,560,34);for(let Q=0;Q<18;Q++)J.fillStyle=Q%3?"#cfd6e4":"#23262f",J.beginPath(),J.arc(180+v0(Q,380,43),480+v0(Q,60,44),13,0,7),J.fill();["#ff4b3e","#ffd23f","#4be36a","#f2f4ff"].forEach((Q,W)=>{J.strokeStyle=Q,J.lineWidth=12,J.beginPath(),J.moveTo(1024,700+W*30),J.bezierCurveTo(820,640+W*60,900,260+W*20,740,200+W*40),J.stroke()}),J.strokeStyle="#9fe8ff",J.lineWidth=16,J.shadowColor="#39b6ff",J.shadowBlur=60;for(let Q=0;Q<3;Q++)J.beginPath(),J.moveTo(60,40),J.lineTo(960,40),J.moveTo(60,984),J.lineTo(960,984),J.stroke()});var b6=1024,m9=768,gq=["Mods, tools and odd little games, for","people who can’t leave a game the way","they found it."],pq={vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D map; uniform float time, wobble, power, lines; varying vec2 vUv;
    void main(){
      vec2 p = vUv * 2.0 - 1.0;
      p *= 1.05 + 0.035 * dot(p.yx, p.yx);
      p.x += wobble * 0.07 * sin(p.y * 9.0 + time * 31.0);
      p.y += wobble * 0.04 * sin(p.x * 7.0 - time * 23.0);
      vec2 uv = p * 0.5 + 0.5;
      float split = 0.0011 + wobble * 0.014;
      vec3 color = vec3(texture2D(map, uv + vec2(split, 0.0)).r, texture2D(map, uv).g, texture2D(map, uv - vec2(split, 0.0)).b);
      color = mix(color, color.gbr, wobble * 0.7);
      color *= 1.0 + 0.09 * lines * sin(uv.y * 880.0);
      color *= 1.0 + 0.10 * smoothstep(0.14, 0.0, abs(fract(uv.y + time * 0.11) - 0.5));
      color *= 0.985 + 0.015 * sin(time * 47.0);
      color *= 1.0 - 0.42 * pow(max(abs(p.x), abs(p.y)), 5.0);
      if (abs(p.x) > 1.0 || abs(p.y) > 1.0) color = vec3(0.004);
      float shine = smoothstep(0.25, 0.0, abs(vUv.x * 0.8 + vUv.y - 1.32)) * 0.05;
      color = mix(vec3(0.006, 0.008, 0.012), color, power) + shine;
      gl_FragColor = vec4(color, 1.0);
      #include <colorspace_fragment>
    }`};function TX(J){let Z=n0(b6,m9),$=Z.getContext("2d"),K=s0(Z),Q=new U8({...pq,uniforms:{map:{value:K},time:{value:0},wobble:{value:0},power:{value:1},lines:{value:1}}}),W={x:760,y:560},H="",Y="Throw things. The cat likes the yarn.",X=null,U=null,G=!0,E=!1;function N(){let O=$.createRadialGradient(b6/2,330,40,b6/2,380,720);O.addColorStop(0,"#2f6fe6"),O.addColorStop(0.55,"#1543ad"),O.addColorStop(1,"#071b58"),$.fillStyle=O,$.fillRect(0,0,b6,m9),$.textAlign="left",$.textBaseline="alphabetic",$.shadowColor="#9cc4ff",$.shadowBlur=34,$.fillStyle="#fff",$.font=`800 172px ${j0}`,$.fillText("SDKMods",82,222),$.shadowBlur=10,$.font=`600 45px ${j0}`,gq.forEach((I,B)=>$.fillText(I,90,312+B*60)),$.shadowBlur=0,$.fillStyle="#04103acc",$.beginPath(),$.roundRect(72,490,b6-144,194,14),$.fill(),$.strokeStyle="#7fb0ff",$.lineWidth=4,$.stroke(),$.font=`600 35px ${j0}`,$.fillStyle="#cfe0ff",$.fillText(Y,100,556),$.fillStyle="#8dffa0";let D=`C:\\> ${H}`;if($.fillText(D,100,632),E)$.fillRect(108+$.measureText(D).width,603,19,34);$.save(),$.translate(W.x,W.y),$.fillStyle="#fff",$.strokeStyle="#0a0d14",$.lineWidth=4,$.beginPath(),[[0,0],[0,44],[11,35],[19,54],[28,50],[20,31],[34,30]].forEach(([I,B])=>$.lineTo(I,B)),$.closePath(),$.fill(),$.stroke(),$.restore()}let F=[["bsod",0],["off",5.2],["post",6],["boot",9.4],["done",11.6]];function R(){let{stage:O,time:D,keys:I}=U,B=D-F.find(([k])=>k===O)[1],V=(k,z=700)=>$.font=`${z} ${k}px "Courier New", monospace`;if($.fillStyle=O==="bsod"?"#0000a8":"#000",$.fillRect(0,0,b6,m9),$.textAlign="left",$.textBaseline="alphabetic",O==="bsod")$.fillStyle="#c8c8c8",$.fillRect(392,96,240,48),$.fillStyle="#0000a8",$.textAlign="center",V(36),$.fillText("Meowdows",512,131),$.textAlign="left",$.fillStyle="#fff",V(33),["A fatal exception CAT has occurred at","0028:C0FF33 in PAWS.VXD. The current nap","will be terminated.","","*  There is a cat on the keyboard.","*  Press any key to continue. The cat has","   already pressed all of them.","",`Keys pressed by cat: ${I}`].forEach((k,z)=>$.fillText(k,110,214+z*46)),$.textAlign="center",$.fillText(`Restarting in ${Math.max(1,Math.ceil(5.2-B))}${E?"_":" "}`,512,680);else if(O==="post"){$.fillStyle="#d5d9e0",V(31);let k=Math.min(262144,Math.floor(B/1.1*32)*8192);["PURRTRON BIOS v9.0   (C) 2000 Meow Megatrends","","CPU  : Meowtel Purrtium III 500 MHz",`RAM  : ${k}K${k===262144?" OK":""}`,"","Primary master   : CAT-ROM drive","Primary slave    : None. Cats do not obey.","Keyboard         : Detected, hairy","","Starting Meowdows 98..."].slice(0,4+Math.floor(B*2.2)).forEach((z,q)=>$.fillText(z,70,120+q*54))}else if(O==="boot"){let k=$.createLinearGradient(0,0,0,m9);k.addColorStop(0,"#1d63c9"),k.addColorStop(1,"#cfe6ff"),$.fillStyle=k,$.fillRect(0,0,b6,m9),[["#f2503b",0,0],["#7bc043",1,0],["#2d9bf0",0,1],["#ffc83d",1,1]].forEach(([z,q,L])=>{$.fillStyle=z,$.fillRect(422+q*94,150+L*94,86,86)}),$.fillStyle="#fff";for(let[z,q,L]of[[512,262,34],[466,216,17],[496,196,18],[530,196,18],[560,216,17]])$.beginPath(),$.arc(z,q,L,0,7),$.fill();$.textAlign="center",$.font=`800 120px ${j0}`,$.shadowColor="#0a2a66",$.shadowBlur=16,$.fillText("Meowdows 98",512,500),$.shadowBlur=0,$.fillStyle="#0a2a66",$.fillRect(262,600,500,34),$.fillStyle="#7ee05a";for(let z=0;z<5;z++)$.fillRect(266+(B*420+z*34)%466,604,26,26)}}function M(){let{site:O,progress:D,ready:I}=X,B=J[O.id],V=$.createRadialGradient(b6/2,300,20,b6/2,340,640);V.addColorStop(0,O.light),V.addColorStop(0.45,O.dark),V.addColorStop(1,"#000"),$.fillStyle=V,$.fillRect(0,0,b6,m9);let k=1-(1-Math.min(1,D*4))**3,z=390*k;if($.save(),$.shadowColor=O.light,$.shadowBlur=60,$.drawImage(B,b6/2-z/2,250-z/2,z,z),$.restore(),$.textAlign="center",$.textBaseline="alphabetic",$.fillStyle="#fff",$.font=`800 88px ${j0}`,$.fillText(O.title,b6/2,542),I)return;$.strokeStyle="#fff",$.lineWidth=5,$.strokeRect(192,584,640,48);let q=24,L=624/q;$.fillStyle=O.light;for(let A=0;A<Math.floor(D*q);A++)$.fillRect(200+A*L,592,L-5,32);$.fillStyle="#e6ebf5",$.font=`600 34px ${j0}`,$.fillText(`${O.loading[Math.min(O.loading.length-1,Math.floor(D*O.loading.length))]}...`,b6/2,690)}return{material:Q,cursor:W,set lines(O){Q.uniforms.lines.value=O},say(O){Y=O,G=!0},type(O){if(H.length<26)H+=O;G=!0},erase(){H=H.slice(0,-1),G=!0},enter(){let O=H.trim().toLowerCase();return H="",G=!0,O},find:(O)=>k8.find((D)=>O===D.id||O===D.name||O===D.title.toLowerCase()),moveCursor(O,D){W.x=Math.min(990,Math.max(0,O)),W.y=Math.min(730,Math.max(0,D)),G=!0},splash(O,D,I=!1){X=O&&{site:O,progress:D,ready:I},G=!0},get crashing(){return Boolean(U)},crash(O,D){U={time:0,stage:"bsod",keys:O,onStage:D},H="",G=!0},hurry(){if(U?.stage==="bsod")U.time=Math.max(U.time,5.2)},abort(){U=null,G=!0},degauss(){Q.uniforms.wobble.value=1},toggle(){let{power:O}=Q.uniforms;return O.value=O.value>0.5?0:1,O.value},update(O,D){let{uniforms:I}=Q,B=D%1<0.55;if(I.time.value=D%1000,I.wobble.value*=Math.exp(-O*3.6),B!==E)E=B,G=!0;if(U){U.time+=O;let[V]=F.findLast(([,k])=>U.time>=k);if(G=!0,V!==U.stage){U.stage=V;let{onStage:k}=U;if(V==="done")U=null,Y="Recovered from a serious cat.";k(V)}}if(!G)return;if(G=!1,X)M();else if(U)R();else N();K.needsUpdate=!0}}}var wQ={};aQ(wQ,{slab:()=>u9,paint:()=>k1,mesh:()=>H1,makeYarn:()=>PQ,makeWindow:()=>RQ,makeTrophy:()=>zQ,makeTower:()=>NQ,makeSpeaker:()=>DQ,makePoster:()=>qQ,makeMousePad:()=>_Q,makeMouse:()=>kQ,makeMonitor:()=>EQ,makeLavaLamp:()=>OQ,makeKeyboard:()=>FQ,makeGameBox:()=>BQ,makeFloppy:()=>IQ,makeCord:()=>CQ,makeChips:()=>MQ,makeCase:()=>AQ,makeCan:()=>VQ,crispGeometry:()=>LQ,cable:()=>TQ,box:()=>R0,CASE:()=>hX});var x5=new g;function r6(J,Z,$,K,Q,W){let H=2*Math.PI*Q/4,Y=Math.max(W-2*Q,0),X=Math.PI/4;x5.copy(Z),x5[K]=0,x5.normalize();let U=0.5*H/(H+Y),G=1-x5.angleTo(J)/X;if(Math.sign(x5[$])===1)return G*U;else return Y/(H+Y)+U+U*(1-G)}class DZ extends v6{constructor(J=1,Z=1,$=1,K=2,Q=0.1){let W=K*2+1;Q=Math.min(J/2,Z/2,$/2,Q);super(1,1,1,W,W,W);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Z,depth:$,segments:K,radius:Q},W===1)return;let H=this.toNonIndexed();this.index=null,this.attributes.position=H.attributes.position,this.attributes.normal=H.attributes.normal,this.attributes.uv=H.attributes.uv;let Y=new g,X=new g,U=new g(J,Z,$).divideScalar(2).subScalar(Q),G=this.attributes.position.array,E=this.attributes.normal.array,N=this.attributes.uv.array,F=G.length/6,R=new g,M=0.5/W;for(let O=0,D=0;O<G.length;O+=3,D+=2)switch(Y.fromArray(G,O),X.copy(Y),X.x-=Math.sign(X.x)*M,X.y-=Math.sign(X.y)*M,X.z-=Math.sign(X.z)*M,X.normalize(),G[O+0]=U.x*Math.sign(Y.x)+X.x*Q,G[O+1]=U.y*Math.sign(Y.y)+X.y*Q,G[O+2]=U.z*Math.sign(Y.z)+X.z*Q,E[O+0]=X.x,E[O+1]=X.y,E[O+2]=X.z,Math.floor(O/F)){case 0:R.set(1,0,0),N[D+0]=r6(R,X,"z","y",Q,$),N[D+1]=1-r6(R,X,"y","z",Q,Z);break;case 1:R.set(-1,0,0),N[D+0]=1-r6(R,X,"z","y",Q,$),N[D+1]=1-r6(R,X,"y","z",Q,Z);break;case 2:R.set(0,1,0),N[D+0]=1-r6(R,X,"x","z",Q,J),N[D+1]=r6(R,X,"z","x",Q,$);break;case 3:R.set(0,-1,0),N[D+0]=1-r6(R,X,"x","z",Q,J),N[D+1]=1-r6(R,X,"z","x",Q,$);break;case 4:R.set(0,0,1),N[D+0]=1-r6(R,X,"x","y",Q,J),N[D+1]=1-r6(R,X,"y","x",Q,Z);break;case 5:R.set(0,0,-1),N[D+0]=r6(R,X,"x","y",Q,J),N[D+1]=1-r6(R,X,"y","x",Q,Z);break}}static fromJSON(J){return new DZ(J.width,J.height,J.depth,J.segments,J.radius)}}function fX(J,Z=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),Q=new Set(Object.keys(J[0].morphAttributes)),W={},H={},Y=J[0].morphTargetsRelative,X=new U6;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let E=J[G],N=0,F=0;if($!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let R in E.attributes){if(!K.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+R+'" attribute exists among all geometries, or in none of them.'),null;if(W[R]===void 0)W[R]=[];W[R].push(E.attributes[R]),N++}if(N!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let R in E.morphAttributes){if(!Q.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(E.morphAttributes[R].length!==J[0].morphAttributes[R].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+R+'" morph attribute.'),null;if(H[R]===void 0)H[R]=[];H[R].push(E.morphAttributes[R]),F++}if(F!==Q.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Z){let R;if($)R=E.index.count;else if(E.attributes.position!==void 0)R=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,R,G),U+=R}}if($){let G=0,E=[];for(let N=0;N<J.length;++N){let F=J[N].index;for(let R=0;R<F.count;++R)E.push(F.getX(R)+G);G+=J[N].attributes.position.count}X.setIndex(E)}for(let G in W){let E=wX(W[G]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,E)}for(let G in H){let E=H[G][0].length;if(E===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let N=0;N<E;++N){let F=[];for(let M=0;M<H[G].length;++M)F.push(H[G][M][N]);let R=wX(F);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(R)}}return X}function wX(J){let Z,$,K,Q=-1,W=0;for(let U=0;U<J.length;++U){let G=J[U];if(Z===void 0)Z=G.array.constructor;if(Z!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=G.normalized;if(K!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let E=G.isInterleavedBufferAttribute?n6:G.gpuType;if(Q===-1)Q=E;if(Q!==E)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;W+=G.count*$}let H=new Z(W),Y=new d6(H,$,K),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let E=X/$;for(let N=0,F=G.count;N<F;N++)for(let R=0;R<$;R++){let M=G.getComponent(N,R);Y.setComponent(N+E,R,M)}}else H.set(G.array,X);X+=G.count*$}if(Q!==void 0)Y.gpuType=Q;return Y}var vX=new Float64Array(1),SX=new Int32Array(vX.buffer);function yX(J,Z=0.0001){Z=Math.max(Z,Number.EPSILON);let $=J.getIndex(),K=Object.values(J.attributes),Q=0;for(let z of K)Q+=z.itemSize;let W=K.length>0?K[0].count:0,H=$?$.count:W,Y=Z*0.5,X=Math.pow(10,Math.log10(1/Z)),U=Y*X,G=new Float64Array(W*Q),E=0;for(let z of K){let q=z.itemSize;for(let L=0;L<W;L++)for(let A=0;A<q;A++){let w=Math.trunc(z.getComponent(L,A)*X+U)+0;G[L*Q+E+A]=w===w?w:0.5}E+=q}let N=1;while(N<W*2)N<<=1;let F=N-1,R=new Uint32Array(N).fill(4294967295),M=new Uint32Array(W).fill(4294967295),O=new Uint32Array(W),D=new Uint32Array(H),I=0;for(let z=0;z<H;z++){let q=$?$.getX(z):z,L=M[q];if(L===4294967295){let A=q*Q,w=-2128831035;for(let j=0;j<Q;j++)vX[0]=G[A+j],w^=SX[0]^SX[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let T=w&F;while(!0){let j=R[T];if(j===4294967295){O[I]=q,L=I++,R[T]=q;break}let y=j*Q,x=!0;for(let h=0;h<Q;h++)if(G[y+h]!==G[A+h]){x=!1;break}if(x){L=M[j];break}T=T+1&F}M[q]=L}D[z]=L}let B=O.subarray(0,I),V=new Map,k=J.clone();for(let z in J.attributes)k.setAttribute(z,jX(J.attributes[z],B,V));for(let z in J.morphAttributes)k.morphAttributes[z]=J.morphAttributes[z].map((q)=>jX(q,B,V));return k.setIndex(I>65535?new j9(D.buffer,1):new S9(D,1)),k}function jX(J,Z,$=new Map){let K=J.isInterleavedBufferAttribute,Q=K?J.data:J,W=K?Q.stride:J.itemSize,H=K?$.get(Q):void 0;if(H===void 0){let X=new Q.array.constructor(Z.length*W);for(let U=0;U<Z.length;U++)for(let G=0;G<W;G++)X[U*W+G]=Q.array[Z[U]*W+G];if(H=K?new Q.constructor(X,W,Q.meshPerAttribute):new J.constructor(X,J.itemSize,J.normalized,J.meshPerAttribute),H.setUsage(Q.usage),K)$.set(Q,H)}let Y=K?new J.constructor(H,J.itemSize,J.offset,J.normalized):H;if(Y.name=J.name,!K)Y.gpuType=J.gpuType;return Y}var HQ=new Map,YQ=new Map,XQ=new WeakMap;function k1(J,Z=0.6,$){if($)return new m8({...J&&{color:J},roughness:Z,...$});let K=J+Z;if(!HQ.has(K))HQ.set(K,new m8({color:J,roughness:Z}));return HQ.get(K)}var i8=(J,Z=1.6)=>k1("#111",0.4,{emissive:J,emissiveIntensity:Z});function mq(J){if(!YQ.has(J)){let Z=new g8({color:"#1b1d24",side:X6});Z.onBeforeCompile=($)=>{$.vertexShader=$.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + normal * ${J.toFixed(4)};`)},Z.customProgramCacheKey=()=>`outline${J}`,YQ.set(J,Z)}return YQ.get(J)}function uq(J){if(!XQ.has(J)){let Z=J.clone();for(let K of Object.keys(Z.attributes))if(K!=="position")Z.deleteAttribute(K);let $=yX(Z,0.001);$.computeVertexNormals(),XQ.set(J,$)}return XQ.get(J)}function H1(J,Z,{outline:$=0.02,cast:K=!0,at:Q,turn:W}={}){let H=new c0(J,Z);if(H.castShadow=K,H.receiveShadow=!0,Q)H.position.set(...Q);if(W)H.rotation.set(...W);if($){let Y=new c0(uq(J),mq($));Y.raycast=()=>{},H.add(Y)}return H}var R0=(J,Z,$,K=0.06)=>new DZ(J,Z,$,3,Math.min(K,J/2.01,Z/2.01,$/2.01)),C8=(J,Z,$,K)=>H1(new r0(J,Z),k1(null,0.65,{map:s0($),...K}),{outline:0,cast:!1}),o8=(J,Z=40)=>new z5(J.map(([$,K])=>new U1($,K)),Z),OZ=(...J)=>{let Z=new K0;return Z.add(...J),Z},A0=(J,Z,$)=>{return Object.assign(J.userData,{action:Z,...$}),J},b5="#e9dec2",UQ="#cbbd98",N7="#ece3cb",xX="#2a2d36";function EQ(J){let Z=new K0;Z.add(H1(o8([[0,0],[1.25,0],[1.3,0.05],[1.26,0.14],[0.7,0.24],[0.5,0.34],[0,0.34]]).scale(1,1,0.85),k1(UQ,0.55))),Z.add(H1(new $6(0.42,0.55,0.5,32),k1(UQ,0.55),{at:[0,0.5,0]}));let $=R0(4.3,3.7,2.2,0.16),K=$.attributes.position;for(let z=0;z<K.count;z++){let q=Math.max(0,0.6-K.getZ(z))/1.7;K.setXY(z,K.getX(z)*(1-0.34*q),K.getY(z)*(1-0.36*q)+0.1*q)}$.computeVertexNormals(),Z.add(H1($,k1(UQ,0.55),{at:[0,2.72,-0.75]}));for(let z=0;z<7;z++)Z.add(H1(R0(2.5-z*0.05,0.03,0.07,0.01),k1("#6d6450",0.9),{outline:0,at:[0,4.53-z*0.053,-0.35-z*0.16],turn:[0.32,0,0]}));let Q=new p7,W=2.32,H=1.98,Y=0.2;Q.moveTo(-W+Y,-H).lineTo(W-Y,-H).quadraticCurveTo(W,-H,W,-H+Y).lineTo(W,H-Y).quadraticCurveTo(W,H,W-Y,H).lineTo(-W+Y,H).quadraticCurveTo(-W,H,-W,H-Y).lineTo(-W,-H+Y).quadraticCurveTo(-W,-H,-W+Y,-H);let X=(z,q,L,A,w)=>z.moveTo(-q+w,-L+A).lineTo(q-w,-L+A).quadraticCurveTo(q,-L+A,q,-L+w+A).lineTo(q,L-w+A).quadraticCurveTo(q,L+A,q-w,L+A).lineTo(-q+w,L+A).quadraticCurveTo(-q,L+A,-q,L-w+A).lineTo(-q,-L+w+A).quadraticCurveTo(-q,-L+A,-q+w,-L+A);Q.holes.push(X(new H7,1.9,1.46,0.26,0.12)),Z.add(H1(new m7(Q,{depth:0.34,bevelThickness:0.07,bevelSize:0.06,bevelSegments:4,curveSegments:10}),k1(b5,0.5),{at:[0,2.72,0.3]}));let U=X(new p7,1.97,1.53,0.26,0.12);U.holes.push(X(new H7,1.76,1.32,0.26,0.16)),Z.add(H1(new m7(U,{depth:0.1,bevelThickness:0.05,bevelSize:0.05,bevelSegments:3,curveSegments:10}),k1("#4b4a47",0.5),{outline:0,at:[0,2.72,0.37]}));let G=new r0(3.6,2.7,36,28),E=G.attributes.position;for(let z=0;z<E.count;z++)E.setZ(z,0.15*(1-(E.getX(z)/1.8)**2*0.5-(E.getY(z)/1.35)**2*0.5));let N=A0(H1(G,J,{outline:0,cast:!1,at:[0,2.98,0.37]}),"screen");Z.add(N),Z.add(H1(R0(0.98,0.22,0.04,0.03),k1(N7,0.5),{outline:0.012,at:[-1.55,0.95,0.72]})),Z.add(Object.assign(C8(0.9,0.17,F8("PURRTRON 2000",512,96,{size:60}),{}),{name:"badge"})),Z.getObjectByName("badge").position.set(-1.55,0.95,0.745);let F=[0.35,0.63,0.91,1.19].map((z,q)=>A0(H1(R0(0.2,0.12,0.09,0.03),k1(N7,0.45),{outline:0.012,at:[z,0.95,0.73]}),"monitorButton",{index:q})),R=A0(H1(new $6(0.15,0.15,0.1,28).rotateX(Math.PI/2),k1(N7,0.45),{outline:0.014,at:[1.9,0.95,0.74]}),"monitorPower"),M=H1(new M6(0.04,12,10),i8("#54ff5e",2),{outline:0,at:[1.58,0.95,0.74]});Z.add(...F,R,M);let O=n0(256,256),D=s0(O),I=(z)=>{F8(z,256,256,{background:"#ffe95c",size:62}),O.getContext("2d").drawImage(F8(z,256,256,{background:"#ffe95c",size:62}),0,0),D.needsUpdate=!0},B=new r0(0.85,0.85,1,10),V=B.attributes.position;for(let z=0;z<V.count;z++)V.setZ(z,((0.42-V.getY(z))/0.85)**2*0.16);let k=A0(H1(B,k1(null,0.9,{map:D,side:N6}),{outline:0,at:[2.28,4.62,0.76],turn:[0,0,-0.14]}),"note");return Z.add(k),{root:Z,screen:N,led:M,power:R,buttons:F,note:k,write:I}}function NQ(){let J=new K0,Z=k1(b5,0.5),$=k1(xX,0.5);J.add(A0(H1(R0(2.2,4.2,3.6,0.1),Z,{at:[0,2.2,0]}),"tower")),J.add(A0(H1(R0(2.24,4.1,0.16,0.06),k1(N7,0.5),{at:[0,2.2,1.82],outline:0.014}),"tower"));for(let D of[-0.85,0.85])for(let I of[-1.4,1.4])J.add(H1(new $6(0.14,0.16,0.12,16),$,{at:[D,0.06,I],outline:0}));J.add(H1(R0(1.94,0.42,0.05,0.03),k1("#8f866f",0.8),{at:[0,3.72,1.895],outline:0}));let K=A0(new K0,"tray");K.position.set(0,3.72,1.92),K.add(H1(R0(1.86,0.34,0.08,0.03),k1(b5,0.5),{outline:0.012})),K.add(H1(R0(1.76,0.06,1.8,0.02),k1(xX,0.45),{at:[0,-0.06,-0.93],outline:0.01})),K.add(H1(new $6(0.09,0.09,0.09,20),k1(N7,0.4),{at:[0,0,-0.93],outline:0})),K.add(H1(R0(0.2,0.08,0.05,0.02),k1(N7,0.4),{at:[0.72,-0.07,0.05],outline:0.008}));let Q=C8(0.62,0.11,F8("COMPACT CAT 52x",512,90,{background:"#e9dec2",size:54}));Q.position.set(-0.52,0.08,0.042),K.add(Q);let W=H1(new M6(0.03,10,8),i8("#ffb02e",0),{outline:0,at:[0.42,-0.07,0.045]});K.add(W),J.add(K),J.add(H1(R0(1.86,0.36,0.07,0.03),$,{at:[0,3.26,1.9],outline:0.01}));let H=[-0.66,-0.22,0.22,0.66].map((D)=>{let I=A0(OZ(H1(new $6(0.11,0.12,0.12,24).rotateX(Math.PI/2),k1("#b7bdc9",0.25,{metalness:0.8}),{outline:0.008}),H1(R0(0.025,0.09,0.02,0.005),i8("#38b6ff",2.4),{at:[0,0.045,0.065],outline:0})),"knob");return I.position.set(D,3.26,1.98),I});J.add(...H);let Y=A0(OZ(H1(R0(1.5,0.34,0.06,0.03),Z,{outline:0.01}),H1(R0(1.2,0.06,0.04,0.01),k1("#15161b",0.9),{at:[0,0.05,0.03],outline:0}),H1(R0(0.17,0.08,0.06,0.02),k1(N7,0.4),{at:[0.52,-0.09,0.04],outline:0.006})),"floppyDrive");Y.position.set(0,2.84,1.9),J.add(Y);let X=A0(OZ(H1(new $6(0.24,0.24,0.1,36).rotateX(Math.PI/2),k1(N7,0.35),{outline:0.012}),H1(new X8(0.155,0.02,10,36),i8("#38b6ff",2.4),{outline:0,at:[0,0,0.055]})),"towerPower");X.position.set(0,2.22,1.92),J.add(X);let U=[["#54ff5e",0.5],["#ff4b3e",0.68]].map(([D,I])=>H1(new M6(0.038,10,8),i8(D,2),{outline:0,at:[I,2.22,1.905]}));J.add(...U);for(let D=0;D<9;D++)J.add(H1(R0(1.6,0.05,0.05,0.02),k1("#786f59",0.8),{at:[0,0.42+D*0.12,1.9],outline:0}));let G=C8(0.5,0.5,F8(`meowtel
inside`,256,256,{background:"#1c4fb0",color:"#fff",size:52,border:12}),{roughness:0.3});G.position.set(-0.68,1.78,1.905);let E=C8(0.62,0.32,F8(`LAN
PARTY`,256,132,{background:"#e2433a",color:"#fff",size:54}));E.position.set(0.66,1.76,1.905),E.rotation.z=0.12,J.add(G,E);let N=A0(new K0,"sideWindow"),F=s0(AX()),R=H1(new r0(2.7,2.9),new g8({map:F}),{outline:0,cast:!1,at:[0,0,0.01]}),M=new p7([new U1(-1.5,-1.6),new U1(1.5,-1.6),new U1(1.5,1.6),new U1(-1.5,1.6)]);M.holes.push(new H7([new U1(-1.32,-1.42),new U1(1.32,-1.42),new U1(1.32,1.42),new U1(-1.32,1.42)])),N.add(R,H1(new m7(M,{depth:0.05,bevelSize:0.02,bevelThickness:0.02,bevelSegments:2}),$,{outline:0.01}));let O=new K0;for(let D=0;D<7;D++){let I=H1(new r0(0.28,0.5),k1("#1d54d8",0.3,{emissive:"#2f9dff",emissiveIntensity:1.1,side:N6}),{outline:0,cast:!1,at:[0,0.34,0],turn:[0,0.6,0]}),B=OZ(I);B.rotation.z=D/7*Math.PI*2,O.add(B)}return O.add(H1(new $6(0.15,0.15,0.1,24).rotateX(Math.PI/2),k1("#dff2ff",0.3),{outline:0})),O.position.set(-0.55,0.62,0.09),N.add(O,H1(new X8(0.66,0.035,12,48),i8("#38b6ff",2.6),{outline:0,at:[-0.55,0.62,0.09]})),N.add(H1(new r0(2.64,2.84),new u8({transparent:!0,opacity:0.14,roughness:0.02,color:"#bfe4ff"}),{outline:0,cast:!1,at:[0,0,0.17]})),N.rotation.y=Math.PI/2,N.position.set(1.11,2.25,0),J.add(N),{root:J,tray:K,discLed:W,knobs:H,floppy:Y,power:X,lights:U,fan:O,inside:R}}var GQ=(J)=>[...J].map((Z)=>[`Key${Z}`,Z]),bX=(...J)=>J.map(([Z,$,K,Q,W=1,H=1])=>({code:Z,label:$,x:K,row:Q,w:W,h:H}));function lq(){let J=[],Z=(K,Q,W)=>W.reduce((H,[Y,X,U=1])=>{if(Y)J.push({code:Y,label:X,x:H,row:K,w:U,h:1});return H+U},Q),$=(K)=>dq(K).map((Q)=>[`F${Q}`,`F${Q}`]);return Z(0,0,[["Escape","Esc"],[null,"",1],...$(1),[null,"",0.5],...$(5),[null,"",0.5],...$(9)]),Z(1,0,[["Backquote","~\n`"],..."1!2@3#4$5%6^7&8*9(0)".match(/../g).map(([K,Q])=>[`Digit${K}`,`${Q}
${K}`]),["Minus",`_
-`],["Equal",`+
=`],["Backspace","Back",2]]),Z(2,0,[["Tab","Tab",1.5],...GQ("QWERTYUIOP"),["BracketLeft",`{
[`],["BracketRight",`}
]`],["Backslash",`|
\\`,1.5]]),Z(3,0,[["CapsLock","Caps",1.75],...GQ("ASDFGHJKL"),["Semicolon",`:
;`],["Quote",`"
'`],["Enter","Enter",2.25]]),Z(4,0,[["ShiftLeft","Shift",2.25],...GQ("ZXCVBNM"),["Comma",`<
,`],["Period",`>
.`],["Slash",`?
/`],["ShiftRight","Shift",2.75]]),Z(5,0,[["ControlLeft","Ctrl",1.25],["MetaLeft","Paw",1.25],["AltLeft","Alt",1.25],["Space","",6.25],["AltRight","Alt",1.25],["MetaRight","Paw",1.25],["ContextMenu","Menu",1.25],["ControlRight","Ctrl",1.25]]),Z(0,15.25,[["PrintScreen","Prt"],["ScrollLock","Scr"],["Pause","Brk"]]),Z(1,15.25,[["Insert","Ins"],["Home","Hm"],["PageUp","PU"]]),Z(2,15.25,[["Delete","Del"],["End","End"],["PageDown","PD"]]),J.push(...bX(["ArrowUp","↑",16.25,4],["ArrowLeft","←",15.25,5],["ArrowDown","↓",16.25,5],["ArrowRight","→",17.25,5])),Z(1,18.5,[["NumLock","Num"],["NumpadDivide","/"],["NumpadMultiply","*"],["NumpadSubtract","-"]]),["789","456","123"].forEach((K,Q)=>Z(2+Q,18.5,[...K].map((W)=>[`Numpad${W}`,W]))),Z(5,18.5,[["Numpad0","0",2],["NumpadDecimal","."]]),J.push(...bX(["NumpadAdd","+",21.5,2,1,2],["NumpadEnter","Ent",21.5,4,1,2])),J}var dq=(J)=>[0,1,2,3].map((Z)=>J+Z);function FQ(){let W=lq(),H=n0(2040,2034),Y=H.getContext("2d");Y.textAlign="center",Y.textBaseline="middle";let X=new K0,U=new K0,G=[],E=k1(null,0.5,{map:null});X.add(A0(H1(R0(5.5,0.24,1.98,0.09),k1(b5,0.5),{at:[0,0.14,0]}),"keyboard")),X.add(H1(R0(5.28,0.05,1.7,0.03),k1("#5d5747",0.9),{at:[0,0.255,0.02],outline:0})),W.forEach((F,R)=>{let M=R%12,O=Math.floor(R/12),D=M*170,I=O*226,B=/^(Key[WASD]|Arrow)/.test(F.code),V=F.label.length>1&&!F.label.includes(`
`);if(Y.fillStyle=B?"#ff8f33":F.code==="Escape"?"#e2483d":V?"#bfb28f":"#efe7d1",Y.fillRect(D,I,170,226),Y.fillStyle=F.code==="Escape"?"#fff":"#2a2620",Y.save(),Y.translate(D+85,I+113),Y.scale(1/F.w,1/F.h),F.label.includes(`
`))Y.font=`700 66px ${j0}`,F.label.split(`
`).forEach((T,j)=>Y.fillText(T,0,j?44:-40));else Y.font=`700 ${F.label.length===1?108:60}px ${j0}`,Y.fillText(F.label,0,4);Y.restore();let k=F.w*0.232-0.018,z=F.h*0.232-0.018,q=R0(k,0.17,z,0.032),L=q.attributes.position,A=q.attributes.uv;for(let T=0;T<L.count;T++){let j=(L.getY(T)+0.085)/0.17;if(L.setX(T,L.getX(T)-Math.sign(L.getX(T))*j*0.02),L.setZ(T,L.getZ(T)-Math.sign(L.getZ(T))*j*0.016-j*0.006),j>0.99)L.setY(T,L.getY(T)-0.014*(1-Math.min(1,(L.getX(T)/(k/2))**2)));A.setXY(T,(M+0.06+0.88*(L.getX(T)/k+0.5))/12,1-(O+0.06+0.88*(L.getZ(T)/z+0.5))/9)}q.computeVertexNormals();let w=A0(H1(q,E,{outline:0}),"key",{code:F.code});w.position.set((F.x+F.w/2-11.25)*0.232,0.36,(F.row+(F.row?0.25:0)+F.h/2-3.1)*0.232),U.add(w),G.push({code:F.code,cap:w,rest:w.position.y,down:0,held:!1})}),E.map=s0(H),X.add(U);let N=[0,1,2].map((F)=>H1(new M6(0.025,10,8),i8("#54ff5e",F?0.15:2.2),{outline:0,at:[1.98+F*0.22,0.28,-0.6]}));return X.add(...N),X.rotation.x=0.07,{root:X,keys:G,lamps:N}}function DQ(){let J=A0(new K0,"speaker"),Z=[];J.add(H1(R0(0.92,1.9,0.95,0.09),k1(b5,0.5),{at:[0,0.98,0]})),J.add(H1(R0(0.8,1.74,0.05,0.05),k1("#3b3a3a",0.9),{at:[0,1,0.47],outline:0}));for(let[K,Q]of[[0.72,0.31],[1.44,0.18]]){J.add(H1(new X8(Q,0.035,12,40),k1("#c7ccd6",0.25,{metalness:0.8}),{at:[0,K,0.5],outline:0}));let W=H1(o8([[0,0.05],[Q*0.32,0.04],[Q*0.36,0],[Q*0.9,0.1],[Q,0.09]]).rotateX(Math.PI/2),k1("#1c1d22",0.7,{side:N6}),{at:[0,K,0.49],outline:0});J.add(W),Z.push(W)}let $=H1(new M6(0.03,10,8),i8("#54ff5e",0.2),{at:[0.3,0.2,0.5],outline:0});return J.add($),{root:J,cones:Z,led:$}}function OQ(){let J=A0(new K0,"lava"),Z=k1("#b7bdc9",0.22,{metalness:0.85}),$=k1("#ff4fa0",0.35,{emissive:"#ff2f8e",emissiveIntensity:0.9});J.add(H1(o8([[0,0],[0.46,0],[0.48,0.06],[0.28,0.62],[0.3,0.7],[0,0.7]]),Z)),J.add(H1(o8([[0,2],[0.2,2],[0.17,2.32],[0.12,2.38],[0,2.38]]),Z)),J.add(H1(o8([[0,0.68],[0.29,0.68],[0.36,1],[0.33,1.4],[0.2,2.02],[0,2.02]]),new u8({color:"#8a4dff",emissive:"#5a22d8",emissiveIntensity:0.45,transparent:!0,opacity:0.42,roughness:0.05}),{outline:0.014,cast:!1}));let K=[0.17,0.13,0.1,0.12,0.08].map((Q)=>H1(new M6(Q,20,16),$,{outline:0,cast:!1}));return J.add(...K),{root:J,blobs:K,wax:$}}function RQ(J){let Z=new K0,$=k1("#fbfaf5",0.5),K=A0(H1(new r0(4.1,3.4),new g8({map:J}),{outline:0,cast:!1,at:[0,1.95,0.02]}),"sky");Z.add(K);for(let[Y,X,U,G,E]of[[4.6,0.28,0,3.72,0.34],[0.28,3.6,-2.15,1.95,0.34],[0.28,3.6,2.15,1.95,0.34],[0.14,3.4,0,1.95,0.2],[4.2,0.14,0,2.3,0.2]])Z.add(H1(R0(Y,X,E,0.04),$,{at:[U,G,0.1],outline:0.016}));Z.add(A0(H1(R0(5.1,0.24,1.75,0.06),$,{at:[0,0.1,0.85]}),"sill"));for(let Y of[-1.7,1.7])Z.add(H1(R0(0.2,0.5,0.9,0.05),$,{at:[Y,-0.25,0.45],outline:0.014}));let Q=H1(new $6(0.05,0.05,5.5,14).rotateZ(Math.PI/2),k1("#c79a4a",0.3,{metalness:0.7}),{at:[0,4.05,0.42],outline:0.012});Z.add(Q);let W=[-1,1].map((Y)=>{let X=new r0(0.95,3.75,40,12),U=X.attributes.position;for(let G=0;G<U.count;G++){let E=U.getX(G),N=U.getY(G),F=1-0.42*Math.exp(-(((N+0.7)/0.6)**2));U.setX(G,E*F+Y*(1-F)*0.45),U.setZ(G,Math.sin(E*26)*0.07*(0.6+F*0.4))}return X.computeVertexNormals(),A0(H1(X,k1("#d8504a",0.95,{side:N6}),{outline:0,at:[Y*2.33,2.2,0.42]}),"curtain",{side:Y})});Z.add(...W);let H=A0(new K0,"plant");H.add(H1(o8([[0,0],[0.27,0],[0.35,0.42],[0.41,0.42],[0.41,0.56],[0.33,0.56],[0.31,0.46],[0,0.46]]),k1("#d9683f",0.8)));for(let Y=0;Y<11;Y++){let X=0.7+Y*37%10/14,U=new p8(0.13,X,10,8).translate(0,X/2,0).scale(1,1,0.28),G=U.attributes.position;for(let N=0;N<G.count;N++)G.setZ(N,G.getZ(N)+(G.getY(N)/X)**2*0.26);U.computeVertexNormals();let E=H1(U,k1(Y%2?"#3fa35a":"#5cc06d",0.7),{outline:0.012,at:[0,0.44,0]});E.rotation.set(0.28+Y%3*0.16,Y*2.4,0,"YXZ"),H.add(E)}return H.position.set(-1.6,0.22,0.9),Z.add(H),{root:Z,sky:K,plant:H,curtains:W}}function qQ(J){let Z=A0(new K0,"poster"),$=()=>k1("#fffbe8",0.6,{transparent:!0,opacity:0.8}),K=new r0(2.6,3.72,12,16).translate(1.3,-1.86,0),Q=K.attributes.position;for(let H=0;H<Q.count;H++)Q.setZ(H,0.03+0.09*(-Q.getY(H)/3.72)**6*Math.abs(Q.getX(H)/1.3-1));K.computeVertexNormals(),Z.add(H1(K,k1(null,0.55,{map:s0(J),side:N6}),{outline:0}));let W=H1(new r0(0.62,0.22),$(),{outline:0,cast:!1,at:[2.52,-0.06,0.07],turn:[0,0,-0.7]});return Z.add(H1(new r0(0.62,0.22),$(),{outline:0,cast:!1,at:[0.08,-0.06,0.07],turn:[0,0,0.7]}),W),{root:Z,corner:W}}function MQ(){let $=zX(),K=new r0(2.1,1.55,34,26),Q=K.attributes.position;for(let X=0;X<Q.count;X++){let U=Q.getX(X)/1.05,G=Q.getY(X)/0.775,E=Math.max(0,1-Math.abs(G)**5),N=Math.max(0,1-Math.abs(U)**4),F=Math.sin(U*9+G*4)*0.018+Math.sin(U*23-G*13)*0.01;Q.setZ(X,0.3*Math.sqrt(E*N)+F*Math.sqrt(E*N)+0.012),Q.setX(X,Q.getX(X)*(1-0.06*E*(1-G*G)))}let W=K.clone().scale(1,1,-0.75),H=W.index;for(let X=0;X<H.count;X+=3){let U=H.getX(X);H.setX(X,H.getX(X+1)),H.setX(X+1,U)}let Y=fX([K,W]).rotateX(-Math.PI/2);return Y.computeVertexNormals(),$.then((X)=>A0(H1(Y,k1(null,0.28,{map:s0(X),metalness:0.25}),{outline:0.02}),"chips"))}var LQ=()=>{let J=new $6(0.2,0.2,0.035,3,4),Z=J.attributes.position;for(let $=0;$<Z.count;$++)Z.setY($,Z.getY($)+Z.getX($)**2*0.9);return J.computeVertexNormals(),J};function VQ(J,Z){let $=k1("#d5dae3",0.22,{metalness:0.9}),Q=Z?0.95:1.2,W=new $6(0.33,0.33,Q,40,18,!0),H=o8([[0,-Q/2+0.05],[0.22,-Q/2+0.05],[0.27,-Q/2-0.03],[0.33,-Q/2]]),Y=o8([[0.33,Q/2],[0.29,Q/2+0.06],[0.27,Q/2+0.02],[0,Q/2+0.02]]),X=(G)=>{if(!Z)return G;let E=G.attributes.position;for(let N=0;N<E.count;N++){let F=E.getX(N),R=E.getY(N),M=E.getZ(N),O=Math.atan2(M,F),D=R/Q,I=1-(2*D)**2,B=1-Math.max(0,I)*(0.3+0.16*Math.sin(O*3+D*9)+0.1*Math.sin(O*5-D*14));E.setXYZ(N,F*B+D*0.16,R*0.6+F*0.16,M*B*(1-0.1*I))}return G.computeVertexNormals(),G},U=A0(new K0,"can",{kind:J,crushed:Z});if(U.add(H1(X(W),k1(null,0.25,{map:s0(kX(J)),metalness:0.55,side:N6}),{outline:0.016})),U.add(H1(X(H),$,{outline:0}),H1(X(Y),$,{outline:0.01})),!Z)U.add(H1(new X8(0.075,0.02,8,20).scale(1,1.4,1).rotateX(Math.PI/2),$,{outline:0,at:[0,Q/2+0.05,0.04]}));return{root:U,height:Z?Q*0.72:Q+0.06,radius:0.33}}function IQ(J,Z){let $=A0(new K0,"floppy");$.add(H1(R0(1.05,0.07,1.05,0.03),k1(Z,0.5),{outline:0.014}));let K=C8(1,1,CX(J,Z));return K.rotation.x=-Math.PI/2,K.position.y=0.037,$.add(K),$}function BQ(J,Z,$){let K=A0(new K0,"gameBox"),[Q,W,H]=[0.34,1.12,0.9];K.add(H1(R0(Q,W,H,0.02),k1(Z,0.4),{outline:0.016}));let Y=s0(PX(J,Z,$));for(let U of[-1,1])K.add(H1(new r0(H-0.03,W-0.03),k1(null,0.35,{map:Y}),{outline:0,at:[U*(Q/2+0.003),0,0],turn:[0,U*Math.PI/2,0]}));let X=C8(W-0.04,Q-0.03,F8(J.toUpperCase(),768,220,{background:Z,color:$,size:128-Math.max(0,J.length-8)*6}),{roughness:0.35});return X.position.z=H/2+0.003,X.rotation.z=-Math.PI/2,K.add(X),K}function zQ(){let J=A0(new K0,"trophy"),Z=k1("#ffc43d",0.18,{metalness:0.9});J.add(H1(R0(0.62,0.24,0.5,0.04),k1("#3a2417",0.5),{at:[0,-0.4,0],outline:0.014})),J.add(H1(o8([[0,-0.28],[0.2,-0.28],[0.06,-0.16],[0.06,-0.02],[0.24,0.12],[0.32,0.5],[0.28,0.5],[0.2,0.16],[0,0.08]]),Z,{outline:0.014}));for(let K of[-1,1])J.add(H1(new X8(0.14,0.03,10,24),Z,{at:[K*0.36,0.28,0],outline:0.01}));let $=C8(0.5,0.15,F8("BEST NAPPER",512,150,{background:"#ffd873",size:66}));return $.position.set(0,-0.4,0.255),J.add($),J}function kQ(){let J=A0(new K0,"mouse"),Z=(K,Q)=>{let W=new M6(1,64,44).scale(0.4*K,0.32*K,0.6*K),H=W.attributes.position,Y=[];for(let X=0;X<H.count;X++)if(H.getY(X)<0)H.setY(X,H.getY(X)*0.3);if(W.computeVertexNormals(),Q){for(let X=0;X<W.index.count;X+=3){let U=[0,1,2].map((G)=>W.index.getX(X+G));if(U.every((G)=>Q(H.getX(G),H.getY(G),H.getZ(G))))Y.push(...U)}W.setIndex(Y)}return W};J.add(H1(Z(1),k1("#e4e7ee",0.35),{outline:0.02}));for(let K of[-1,1])J.add(H1(Z(1.035,(Q,W,H)=>Q*K>0.028&&H<-0.1&&W>0.03),k1("#343946",0.35),{outline:0}));J.add(H1(new $6(0.095,0.095,0.075,24).rotateZ(Math.PI/2),i8("#ff3b2f",1.5),{outline:0.01,at:[0,0.27,-0.27]}));let $=C8(0.26,0.26,F8("SDK",128,128,{background:"#e4e7ee",color:"#8a92a3",size:58}));return $.rotation.x=-Math.PI/2+0.24,$.position.set(0,0.318,0.2),J.add($),J}function CQ(){let J=H1(new v6(0.01,0.01,0.01),k1("#2a2d36",0.6),{outline:0});return J.frustumCulled=!1,J.raycast=()=>{},J.userData.stretch=(Z)=>{J.geometry.dispose(),J.geometry=new u7(new g7(Z),30,0.036,7)},J}function _Q(){let J=A0(new K0,"pad"),Z=C8(2.2,1.7,_X(),{roughness:0.95});return J.add(H1(R0(2.24,0.05,1.74,0.02),k1("#14182c",0.95),{at:[0,0.03,0],outline:0.012})),Z.rotation.x=-Math.PI/2,Z.position.y=0.058,J.add(Z),J}function PQ(){let J=n0(1024,512,(K,Q,W)=>{K.fillStyle="#e23a6e",K.fillRect(0,0,Q,W);for(let H=0;H<260;H++){let Y=Math.floor(H/20)*1.1,X=H*397%Q,U=H*211%W;K.save(),K.translate(X,U),K.rotate(Y);for(let G=-5;G<6;G++)K.strokeStyle=G%2?"#ff7fa6":"#b81f50",K.lineWidth=7,K.beginPath(),K.moveTo(-120,G*9),K.quadraticCurveTo(0,G*9-34,120,G*9),K.stroke();K.restore()}}),Z=A0(new K0,"yarn");Z.add(H1(new M6(0.4,40,28),k1(null,0.95,{map:s0(J),bumpMap:s0(J),bumpScale:3}),{outline:0.02}));let $=new g7([[0.3,0.26,0],[0.42,0.1,0.12],[0.45,-0.12,0.05],[0.34,-0.22,-0.12]].map((K)=>new g(...K)));return Z.add(H1(new u7($,20,0.026,8),k1("#ff7fa6",0.95),{outline:0.01})),Z}var hX={w:2.05,h:0.17,d:1.85};function AQ(J,Z,$){let{w:K,h:Q,d:W}=hX,H=A0(new K0,"case",{site:J}),Y=k1("#17191f",0.35);H.add(H1(R0(K,0.08,W,0.025),Y,{at:[0,-Q/2+0.04,0],outline:0.018})),H.add(H1(new $6(0.1,0.1,0.06,24),k1("#3a3f4c",0.4),{at:[0.06,0,0],outline:0}));let X=new K0;X.position.set(-K/2,-Q/2+0.08,0),X.add(H1(R0(K,Q-0.08,W,0.02),new u8({color:"#dfe9f5",transparent:!0,opacity:0.06,roughness:0.12,envMapIntensity:0.4}),{at:[K/2,(Q-0.08)/2,0],outline:0.016})),X.add(H1(R0(0.2,Q-0.078,W+0.002,0.02),Y,{at:[0.1,(Q-0.08)/2,0],outline:0}));let U=H1(new r0(K-0.22,W-0.05),new u8({map:s0(Z),roughness:0.55,clearcoat:0.25,clearcoatRoughness:0.3,envMapIntensity:0.3}),{outline:0,cast:!1,at:[K/2+0.1,Q-0.07,0],turn:[-Math.PI/2,0,0]});X.add(U);let G=C8(W-0.1,0.14,F8(J.title.toUpperCase(),768,64,{background:"#17191f",color:"#fff",size:48}));G.rotation.set(-Math.PI/2,0,Math.PI/2),G.position.set(0.1,Q-0.075,0),X.add(G),H.add(X);let E=new K0,N=s0($);return E.add(H1(new f9(0.8,72).rotateX(-Math.PI/2),new u8({map:N,alphaTest:0.5,roughness:0.18,metalness:0.25,clearcoat:1,iridescence:0.6}),{outline:0,at:[0,0.012,0]})),E.add(H1(new f9(0.8,72).rotateX(Math.PI/2),new u8({alphaMap:N,map:N,alphaTest:0.5,color:"#dfe6ff",roughness:0.08,metalness:0.9,iridescence:1}),{outline:0})),E.position.set(0.06,0.012,0),H.add(E),{root:H,lid:X,disc:E}}var TQ=(J,Z="#3b3a3a",$=0.035)=>H1(new u7(new g7(J.map((K)=>new g(...K))),48,$,8),k1(Z,0.6),{outline:0}),u9=(J,Z,$,K,Q)=>H1(new v6(J,Z,$),K,{at:Q,outline:0});var g5={};aQ(g5,{unlock:()=>e7,tray:()=>J9,thud:()=>F7,spin:()=>h5,setMuted:()=>jQ,purr:()=>hQ,playTune:()=>pQ,paper:()=>d9,muted:()=>D8,meow:()=>cq,key:()=>yQ,grumble:()=>sq,fizz:()=>bQ,degauss:()=>qZ,crunch:()=>RZ,crash:()=>gQ,clink:()=>xQ,click:()=>p6,chirp:()=>nq,chime:()=>Z9,boing:()=>MZ,beep:()=>D7});var o0,l9,SQ,D8=!1;try{D8=localStorage.muted==="1"}catch{}function jQ(J){D8=J;try{localStorage.muted=J?"1":"0"}catch{}if(l9)l9.gain.value=J?0:0.35}function e7(){if(!o0){o0=new AudioContext,l9=o0.createGain(),l9.gain.value=D8?0:0.35,l9.connect(o0.destination),SQ=o0.createBuffer(1,o0.sampleRate,o0.sampleRate);let J=SQ.getChannelData(0);for(let Z=0;Z<J.length;Z++)J[Z]=Math.random()*2-1}if(o0.state==="suspended")o0.resume()}function fQ(J,Z,$,K){let Q=o0.createGain();return Q.gain.setValueAtTime(0.0001,K),Q.gain.exponentialRampToValueAtTime(J,K+Z),Q.gain.exponentialRampToValueAtTime(0.0001,K+$),Q.connect(l9),Q}function h6(J,Z,$,K,Q=0.3,W=0){if(!o0||D8)return;let H=o0.currentTime+W,Y=o0.createOscillator();Y.type=J,Y.frequency.setValueAtTime(Z,H),Y.frequency.exponentialRampToValueAtTime($,H+K),Y.connect(fQ(Q,0.005,K,H)),Y.start(H),Y.stop(H+K)}function g6(J,Z,$,K,Q=0.3,W=0,H=1){if(!o0||D8)return;let Y=o0.currentTime+W,X=o0.createBufferSource(),U=o0.createBiquadFilter();X.buffer=SQ,X.loop=!0,U.type=J,U.Q.value=H,U.frequency.setValueAtTime(Z,Y),U.frequency.exponentialRampToValueAtTime($,Y+K),X.connect(U).connect(fQ(Q,0.004,K,Y)),X.start(Y,Math.random()*0.5),X.stop(Y+K)}function vQ(J,Z,$){if(!o0||D8)return;let K=o0.currentTime,Q=o0.createOscillator(),W=o0.createBiquadFilter();Q.type="sawtooth",W.type="bandpass",W.Q.value=2.5,J.forEach(([H,Y,X],U)=>{let G=U?"exponentialRampToValueAtTime":"setValueAtTime";Q.frequency[G](Y,K+H*Z),W.frequency[G](X,K+H*Z)}),Q.connect(W).connect(fQ($,0.06,Z,K)),Q.start(K),Q.stop(K+Z)}var yQ=()=>{g6("bandpass",2600,1500,0.035,0.5,0,2),h6("square",190,110,0.03,0.08)},p6=()=>g6("bandpass",3600,2400,0.025,0.5,0,3),F7=(J=1)=>{h6("sine",150,60,0.12,Math.min(0.5,0.12*J)),g6("lowpass",900,200,0.08,Math.min(0.4,0.1*J))},xQ=(J=1)=>{h6("triangle",2100,1500,0.12,Math.min(0.25,0.06*J)),h6("sine",3300,2900,0.08,Math.min(0.15,0.04*J))},RZ=()=>{for(let J=0;J<5;J++)g6("highpass",2500,4500,0.05,0.35,J*0.045)},bQ=()=>g6("highpass",7000,3000,0.9,0.25),D7=(J=880)=>h6("square",J,J,0.09,0.09),qZ=()=>{h6("sawtooth",62,50,0.9,0.3),g6("lowpass",300,80,0.7,0.3)},J9=()=>{g6("bandpass",500,800,0.45,0.25,0,4),h6("sawtooth",90,120,0.45,0.06)},h5=()=>{g6("bandpass",300,2400,1.8,0.2,0,3);for(let J=0;J<7;J++)g6("bandpass",1400,900,0.03,0.4,0.5+J*0.17+Math.random()*0.08,5)},d9=()=>g6("bandpass",3000,5200,0.16,0.3,0,0.8),MZ=()=>h6("sine",240,560,0.16,0.2),Z9=()=>[523,659,784,1047].forEach((J,Z)=>h6("triangle",J,J,0.5,0.16,Z*0.09)),cq=()=>vQ([[0,520,700],[0.25,820,1700],[0.6,700,1200],[1,430,600]],0.55,0.8),hQ=()=>{for(let J=0;J<11;J++)g6("lowpass",240,120,0.034,0.75,J*0.042)},gQ=()=>{h6("square",196,196,0.5,0.12),h6("square",277,277,0.5,0.12),g6("lowpass",1200,100,0.3,0.4)},nq=()=>vQ([[0,600,1200],[0.5,950,2000],[1,1150,2200]],0.2,0.6),sq=()=>vQ([[0,300,600],[0.4,380,1000],[1,190,450]],0.65,0.9);function pQ(J){let Z=[0,7,12,7,3,10,15,10,-2,5,10,5,2,9,14,9],$=[0,0,3,3,-2,-2,2,2],K=0,Q=setInterval(()=>{let W=330*2**(Z[K%16]/12);if(h6("square",W,W,0.12,0.06),K%2===0){let H=82.5*2**($[(K>>1)%8]/12);h6("triangle",H,H,0.2,0.22),g6(K%4?"highpass":"lowpass",K%4?6000:200,K%4?5000:60,0.07,0.25),J()}K++},140);return()=>clearInterval(Q)}var gX=[246,148,56],mQ=[202,94,22],pX=[255,241,220],{lerp:H6,clamp:p5,damp:LZ}=Y8;function mX(J){return s0(n0(512,256,(K)=>{let Q=K.createImageData(512,256);for(let W=0,H=0;W<256;W++){let Y=(W+0.5)/256*Math.PI;for(let X=0;X<512;X++,H+=4){let U=(X+0.5)/512*Math.PI*2,G=J(-Math.cos(U)*Math.sin(Y),Math.cos(Y),Math.sin(U)*Math.sin(Y)),E=Math.sin(X*12.9+W*78.2)*43758.5%1*7;Q.data.set([G[0]+E,G[1]+E,G[2]+E,255],H)}}K.putImageData(Q,0,0)}))}var iq=()=>mX((J,Z,$)=>{if(-0.8*Z+0.6*$>0.7+0.05*Math.sin(J*14))return pX;let K=Math.sin($*11+Math.sin(J*5)*0.5);return Z>-0.35&&K>0.62+(0.35-Math.min(0.35,Z+0.35))?mQ:gX}),oq=()=>mX((J,Z,$)=>{if($>0&&(J/0.52)**2+((Z+0.42)/0.4)**2<1)return pX;if($>-0.3&&Z>0.42&&[0,0.24,-0.24].some((K)=>Math.abs(J-K*(1.3-Z*0.3))<0.055*(1.7-Z)))return mQ;if(Math.abs(J)>0.72&&$>-0.2&&$<0.62&&Math.abs(Math.sin(Z*11+0.6))>0.86&&Z<0.3&&Z>-0.5)return mQ;return gX}),aq=()=>s0(n0(256,256,(J)=>{let Z=J.createLinearGradient(0,40,0,220);Z.addColorStop(0,"#1f8a35"),Z.addColorStop(0.45,"#53d04c"),Z.addColorStop(1,"#b8ff7a"),J.fillStyle=Z,J.fillRect(0,0,256,256)}));function uX(){let J=k1("#f69438",0.85),Z=k1("#ca5e16",0.85),$=k1("#fff1dc",0.85),K=k1("#f28f95",0.6),Q=k1("#17181d",0.25),W=(q,L,A,w,T=0.022)=>H1(new M6(1,40,28).scale(q,L,A),w,{outline:T}),H=(q,L,A,w)=>(q.position.set(L,A,w),q),Y=new K0,X=new K0,U=new K0,G=new K0;Y.add(X),X.add(U,G),U.add(W(0.68,0.64,0.9,k1(null,0.9,{map:iq()}))),G.add(W(0.68,0.57,0.58,k1(null,0.9,{map:oq()})));for(let q of[-1,1]){G.add(H(W(0.2,0.15,0.15,$,0),q*0.12,-0.2,0.49));let L=H(new K0,q*0.4,0.4,-0.02);L.add(H(H1(new p8(0.27,0.52,28).scale(1,1,0.55),J,{outline:0.022}),0,0.2,0)),L.add(H(H1(new p8(0.17,0.36,24).scale(1,1,0.4),K,{outline:0}),0,0.17,0.09)),L.name=`ear${q}`,G.add(L);for(let A=0;A<3;A++){let w=H(H1(new $6(0.007,0.003,0.55,5).translate(0,0.27,0),Q,{outline:0,cast:!1}),q*0.27,-0.17-A*0.045,0.52);w.rotation.set(0.35,0,-q*(1.35+A*0.17)),G.add(w)}for(let A=0;A<2;A++){let w=H(H1(new p8(0.09,0.26,12),J,{outline:0.02}),q*0.63,-0.1-A*0.13,0.05);w.rotation.z=-q*(1.75+A*0.3),G.add(w)}}G.add(H(W(0.16,0.1,0.12,$,0),0,-0.34,0.41)),G.add(H(W(0.065,0.045,0.045,K,0.012),0,-0.1,0.62));let E=new K0;for(let q of[-1,1])E.add(H(H1(new X8(0.075,0.011,8,20,Math.PI),Q,{outline:0,cast:!1}),q*0.075,-0.2,0.625));E.children.forEach((q)=>q.rotation.z=Math.PI);let N=H(W(0.13,0.14,0.09,k1("#7a1f2b",0.6),0.014),0,-0.29,0.53);N.add(H(W(0.08,0.05,0.05,K,0),0,-0.07,0.05)),G.add(E,N);let F=aq(),R=[-1,1].map((q)=>{let L=H(new K0,q*0.255,0.07,0.485);L.rotation.set(-0.08,q*0.34,0),L.scale.z=0.62,L.add(H(W(0.218,0.24,0.17,Q,0),0,0,-0.028)),L.add(W(0.195,0.215,0.18,k1(null,0.45,{map:F,envMapIntensity:0.3}),0.03));let A=H(W(0.1,0.135,0.05,Q,0),0,0,0.152),w=H1(new M6(0.222,28,14,0,Math.PI*2,0,Math.PI/2),J,{outline:0});return A.add(H(H1(new M6(0.042,12,10),new g8({color:"#fff"}),{outline:0,cast:!1}),-0.035,0.05,0.05)),L.add(A,w),G.add(L),{eye:L,pupil:A,lid:w,side:q}}),M=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([q,L])=>{let A=new K0;A.add(H(H1(new h7(0.17,0.32,6,18),J,{outline:0.022}),0,-0.2,0)),A.add(H(W(0.2,0.14,0.26,$),0,-0.46,0.06));for(let T of[-0.07,0.07])A.add(H(H1(new h7(0.009,0.08,3,6),Q,{outline:0,cast:!1}),T,-0.45,0.315));let w=L<0?H(W(0.3,0.38,0.42,J),0,-0.02,0):null;if(w)A.add(w);return X.add(A),{pivot:A,side:q,front:L,haunch:w}}),O=new K0,D=[],I=O;for(let q=0;q<9;q++){let L=new K0;L.position.y=q?0.17:0,L.add(H(H1(new h7(0.115-q*0.003,0.15,6,16),q>7?$:q%2?Z:J,{outline:0.022}),0,0.08,0)),I.add(L),D.push(L),I=L}X.add(O);let B=H(new K0,0,-0.56,0.74);G.add(B),Y.traverse((q)=>q.userData.action="cat");let V={sit:1,phase:0,speed:0,excited:0,angry:0,happy:0,yaw:0,pitch:0,blink:0,nextBlink:2,talk:0,squish:0,reach:0},k={sit:1,speed:0,excited:0,angry:0,happy:0},z=new g;return{root:Y,goal:k,mouthPoint:B,pose:V,talk(q="meow"){V.talk=q==="grumble"?0.75:0.6,g5[q]()},squish(){V.squish=1},update(q,L,A,w){for(let C1 of["sit","excited","angry","happy"])V[C1]=LZ(V[C1],k[C1],9,q);V.speed=LZ(V.speed,k.speed,12,q),V.phase+=q*(4+V.speed*3.1)*(V.speed>0.1?1:0),V.talk=Math.max(0,V.talk-q),V.squish=Math.max(0,V.squish-q*2.4);let{sit:T,excited:j,angry:y}=V,x=p5(V.speed/5,0,1),h=w?0:1,o=Math.sin(L*2.1)*0.012*h,f=Math.sin(L*17)*0.07*j*(1-x)*h,l=Math.abs(Math.sin(V.phase))*0.13*x;X.position.y=l,X.rotation.z=f*0.5;let u=Math.sin(V.squish*Math.PI*3)*V.squish*0.12;X.scale.set(1+u,1-u,1+u),U.position.set(f*0.6,H6(0.76,0.82,T)+o,H6(0,-0.12,T)),U.rotation.x=H6(Math.sin(V.phase*2)*0.05*x,-0.92,T),U.scale.set(1+o+T*0.09,1+o,1-T*0.06),G.position.set(0,H6(1.24,1.72,T)+o*1.6+Math.sin(V.phase*2)*0.03*x,H6(0.86,0.36,T)),M.forEach(({pivot:C1,side:y1,front:L1,haunch:J0},i1)=>{let p1=Math.sin(V.phase+(i1===0||i1===3?0:Math.PI))*0.85*x;if(L1>0)C1.position.set(y1*H6(0.31,0.25,T),0.6,H6(0.5,0.42,T)),C1.rotation.x=p1;else C1.position.set(y1*H6(0.33,0.5,T),H6(0.6,0.36,T),H6(-0.46,-0.12,T)),C1.rotation.x=H6(p1,-1.25,T),C1.rotation.y=H6(0,y1*0.42,T),J0.scale.setScalar(H6(0.72,1,T))});let i=(j*7+y*9+1.7)*h;O.position.set(0,H6(0.92,0.24,T),H6(-0.78,-0.72,T)),O.rotation.set(H6(-0.7,-1.45,T),0,H6(0,-0.95,T)),D.forEach((C1,y1)=>{C1.rotation.z=Math.sin(L*i-y1*0.55)*(0.09+j*0.1+y*0.12)*h-T*(y1>1?0.13:0),C1.rotation.x=H6(0.12+j*0.03,y1>3?0.3:0.08,T)}),z.copy(A),X.worldToLocal(z).sub(G.position);let e=Math.atan2(z.x,z.z),G1=Math.atan2(-z.y,Math.hypot(z.x,z.z));if(V.yaw=LZ(V.yaw,p5(e,-0.95,0.95)*0.8,6,q),V.pitch=LZ(V.pitch,p5(G1,-0.5,0.75)*0.7,6,q),G.rotation.set(V.pitch-V.happy*0.16,V.yaw,f*0.6+Math.sin(L*0.9)*0.025*h+Math.sin(L*5.5)*0.13*V.happy*h),L>V.nextBlink)V.blink=1,V.nextBlink=L+2+Math.random()*4;V.blink=Math.max(0,V.blink-q*6);let r=Math.sin(V.blink*Math.PI),Y1=y<0.3?Math.max(V.happy,V.squish>0?1:0):0;for(let{eye:C1,pupil:y1,lid:L1,side:J0}of R){let i1=p5((e-V.yaw)*0.11,-0.065,0.065)-J0*0.02,p1=p5((V.pitch-G1)*0.1,-0.055,0.055);y1.position.set(i1,p1,0.152-(Math.abs(i1)+Math.abs(p1))*0.22),y1.scale.setScalar(1+j*0.28-y*0.32),C1.scale.x=C1.scale.y=1+j*0.09,L1.rotation.x=H6(-0.98+y*1.08,1.42,Math.max(r,Y1*0.9)),L1.rotation.z=J0*y*0.42}for(let C1 of[-1,1]){let y1=G.getObjectByName(`ear${C1}`),L1=Math.max(0,Math.sin(L*0.8+C1)-0.985)*14*h;y1.rotation.z=-C1*(0.33+y*0.75+L1),y1.rotation.x=-0.1-y*0.55+j*0.12}let T1=V.talk>0?Math.sin(Math.min(1,V.talk/0.5)*Math.PI):0;N.visible=T1>0.05,N.scale.set(1,Math.max(0.1,T1),1),E.visible=!N.visible,E.scale.y=1-y*1.7,E.position.y=-y*0.37}}}var{clamp:uQ,damp:rq,lerp:tq}=Y8,lX=7.2,eq=1.05;function dX({cat:J,toy:Z,home:$,area:K,keyboard:Q,body:W,say:H,walkOnKeys:Y,onCrash:X}){let U=$.clone(),G=new g(uQ($.x,-K.x,K.x),0,K.near+0.3),E=new g,N=new g,F=U.clone(),R="home",M=0,O=null,D=!1,I=0,B=0,V=0,k=!1,z=!1,q=0,L=0,A=0,w=0,T=1,j=(f,l,u,i)=>{O={from:U.clone(),to:f.clone(),height:l,seconds:u,time:0,then:i}},y=(f,l,u=12)=>{let i=Y8.euclideanModulo(f-M+Math.PI,Math.PI*2)-Math.PI;M+=i*(1-Math.exp(-u*l))},x=()=>{J.talk("chirp"),j(G,0.9,0.55,()=>{R="chase",V=0})};function h(f,l,u,i=0.12){E.set(uQ(f,-K.x,K.x),0,uQ(l,K.near,K.far));let e=E.x-U.x,G1=E.z-U.z,r=Math.hypot(e,G1);if(r<i)return J.goal.speed=0,!0;let Y1=Math.min(r,lX*T*u*Math.min(1,0.35+r));return U.x+=e/r*Y1,U.z+=G1/r*Y1,y(Math.atan2(e,G1),u),J.goal.speed=lX*T*Math.min(1,0.35+r),!1}function o(){D=!0,z=!1,Z.carry(!0),J.talk("chirp"),H(["Got it!","Mine!","Yoink!"][Math.floor(Math.random()*3)]),R="carry"}return{get holding(){return D},get mode(){return O?"leap":R},position:U,grab(){if(k=!0,z=!0,B=0,D){if(D=!1,Z.carry(!1),I=1.7,J.talk("grumble"),H(["Hey!!","Rude.","Give it back!"][Math.floor(Math.random()*3)]),R==="carry")R="chase"}else J.talk("chirp"),H("!")},release(){k=!1,B=0,V=0},mischief(){if(R!=="home"||O)return!1;return A=w=0,H("Time to work."),J.talk("chirp"),j(G,0.9,0.55,()=>{R="mischief"}),!0},reset(){if(D)Z.carry(!1);if(D=z=k=!1,I=0,R!=="home"||O)O=null,R="return"},update(f){let l=Z.body.position,{goal:u}=J;if(I=Math.max(0,I-f),B+=f,u.angry=I>0.25?1:0,u.excited=z&&!I?1:0,O){O.time+=f;let e=Math.min(1,O.time/O.seconds);if(U.lerpVectors(O.from,O.to,e),U.y=tq(O.from.y,O.to.y,e)+Math.sin(e*Math.PI)*O.height,u.sit=0,u.speed=3,Math.hypot(O.to.x-O.from.x,O.to.z-O.from.z)>0.2)y(Math.atan2(O.to.x-O.from.x,O.to.z-O.from.z),f,16);if(e===1){let{then:G1}=O;O=null,G1()}}else if(R==="home"){if(U.copy($),y(0,f,8),u.speed=0,u.sit=z&&!I?0.45:1,z&&!I&&B>(k?1.5:0.25))x()}else if(R==="mischief"){u.sit=0;let e=[[Q.x+2.7,1],[Q.x-2.1,0.36],[Q.x+0.1,0.36]];if(A<e.length){let[G1,r]=e[A];if(T=r,h(G1,Q.z,f)&&++A===1)H("asdfghjkl;");if(T=1,A===e.length)X(),H("Oops.")}else if(w+=f,u.speed=0,u.sit=1,y(0,f,7),w>3.4)H("I fixed it."),R=z?"chase":D?"carry":"return"}else if(R==="chase")if(u.sit=0,!z)R="return";else if(I)u.speed=0,u.sit=0.8,y(Math.atan2(l.x-U.x,l.z-U.z),f);else if(l.y<-0.6)u.speed=0,u.sit=1;else{let e=Math.hypot(l.x-U.x,l.z-U.z),G1=h(l.x,l.z,f,k?0.9:0.75);if(G1)y(Math.atan2(l.x-U.x,l.z-U.z),f);if(k){if(L-=f,G1&&L<0)L=0.7+Math.random()*0.7,j(U,0.75,0.42,()=>{})}else if(V=G1?V+f:0,e<eq&&l.y<1.3||V>0.9)o()}else if(u.sit=0,h(G.x,G.z,f))j($,1.1,0.6,()=>{R="home",B=0});if(!O&&R!=="home"){let e=Math.abs(U.x-Q.x)<Q.w&&Math.abs(U.z-Q.z)<Q.d;if(U.y=rq(U.y,e?0.42:0,16,f),q-=f,e&&u.speed&&q<0)q=0.11,Y(U)}J.root.position.copy(U),J.root.rotation.y=M;let i=R!=="home"&&U.y<1.2;if(W.velocity.set((U.x-F.x)/f,0,(U.z-F.z)/f),W.position.set(U.x,i?U.y+0.6:-50,U.z),F.copy(U),D)J.mouthPoint.getWorldPosition(N),Z.follow(N,f)}}}var{clamp:c9,damp:O7,lerp:m5}=Y8,t6=document.documentElement,B6=document.querySelector("#room"),$9=document.querySelector("#tip"),lQ=document.querySelector("#bubble"),cX=document.querySelector("#ready"),dQ=document.querySelector("#play"),JM=document.querySelector("#eject"),n9=matchMedia("(prefers-reduced-motion:reduce)").matches,sX=()=>innerWidth/innerHeight<0.95,u5=1,l5=2,nX=4,VZ=8,d5=16,m6=sX(),F6=m6?{desk:[4.45,8.2],monitor:[1.05,-1.95],tower:[-2.35,-1.75,-0.16],poster:[-3.5,9.15],window:[1.75,5.2,0.86],keyboard:[0.1,1.35],sill:1.75,cases:[[-1.15,4.65],[1.15,4.7],[-1.15,6.75],[1.15,6.8]],yarn:[2.55,2.95],items:{chips:[-2.35,-1.6,4.62],volt:[3.3,0.35],cola:[0.35,2.95],frag:[-2.75,5.9],floppies:[2.9,5.7]},mouse:[3.3,1.75],look:[0,3.05,0],pitch:0.44,half:3.95,up:[-2.2,9.6]}:{desk:[9.9,5.2],monitor:[0,-1.95],tower:[-4.75,-1.85,-0.3],poster:[-9,6.95],window:[6.6,2.75,1],keyboard:[0,1],sill:7.3,cases:[[-5,3.45],[-1.75,3.6],[1.6,3.55],[4.9,3.5]],yarn:[7.3,2.1],items:{chips:[-7.4,1],volt:[5.5,-0.75],cola:[-4.2,1.35],frag:[6.1,0.9],floppies:[-7.6,-1.6]},mouse:[4.95,1.2],look:[0,2.55,0],pitch:0.4,half:8.9,up:[-1.6,6.7]};async function ZM(){await NX();let J=await Promise.all(k8.map(FX)),[Z,$,K,...Q]=await Promise.all([Promise.all(k8.map((v,n)=>MX(v,J[n]))),Promise.all(k8.map((v,n)=>LX(v,J[n]))),VX(),...["sunset","night","day"].map(IX)]),W=Object.fromEntries(k8.map((v,n)=>[v.id,J[n]])),H=new bK({canvas:B6,antialias:!0,powerPreference:"high-performance"});H.shadowMap.enabled=!0,H.shadowMap.type=T7,H.toneMapping=D5;let Y=new w9;Y.background=new U0("#8394d4"),Y.environment=new v9(H).fromScene(new hK,0.04).texture,Y.environmentIntensity=0.42;let X=new aJ("#fff1e2","#7d6a9a",0.95),U=new JZ("#fff0dc",2.3);U.position.set(m6?-4:-6,12,10),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.radius=4,U.shadow.bias=-0.0004,U.shadow.normalBias=0.03,Object.assign(U.shadow.camera,{left:-13,right:13,top:12,bottom:-9,near:1,far:36});let G=new s7("#4f8dff",5,7),E=new s7("#2f9dff",9,5);Y.add(X,U,G,E);let N=new V6(30,1,0.1,80),F=new KQ({gravity:new _(0,-26,0)}),R=new r7("item");F.allowSleep=!0,F.solver.iterations=14,F.addContactMaterial(new a7(R,R,{friction:0.42,restitution:0.22}));let M=new r7("yarn");F.addContactMaterial(new a7(M,R,{friction:0.5,restitution:0.62}));let O=(v,n,X1,f1,r1,$0,q1=0)=>{let Y0=new v1({mass:0,material:R,collisionFilterGroup:u5});return Y0.addShape(new x6(new _(v/2,n/2,X1/2))),Y0.position.set(f1,r1,$0),Y0.quaternion.setFromEuler(0,q1,0),F.addBody(Y0),Y0},D=[],I=[],B=new Set,V=[],k=(v,n=0,X1=0,f1=0)=>{return v.position.set(n,X1,f1),Y.add(v),I.push(v),v},z=(v,n,X1=(f1)=>f1*f1*(3-2*f1))=>new Promise((f1)=>B.add({time:0,seconds:v,step:n,ease:X1,done:f1})),q=(v,n=190,X1=9)=>{let f1={value:0,speed:0,target:0,apply:v,stiffness:n,friction:X1};return V.push(f1),f1};function L(v,{shape:n,mass:X1,position:f1,turn:r1=[0,0,0],kind:$0=l5,hits:q1=u5|l5|nX|VZ|d5,voice:Y0="thud",offset:g0}){let G6=new v1({mass:X1,material:$0===d5?M:R,collisionFilterGroup:$0,collisionFilterMask:q1,linearDamping:0.12,angularDamping:$0===d5?0.35:0.3});G6.addShape(n,g0),G6.sleepSpeedLimit=0.25,G6.sleepTimeLimit=0.4;let M7={position:new _(...f1),quaternion:new I6().setFromEuler(new j6(...r1))},L7={object:v,body:G6,home:M7,lost:0};return G6.position.copy(M7.position),G6.quaternion.copy(M7.quaternion),G6.addEventListener("collide",({contact:V7})=>{let D6=Math.abs(V7.getImpactVelocityAlongNormal());if(D6>2.2&&iQ)g5[Y0](D6/5)}),v.traverse((V7)=>V7.userData.item=L7),F.addBody(G6),Y.add(v),D.push(L7),L7}let[A,w]=F6.desk,T=u9(60,34,0.4,k1(null,0.95,{map:WQ()}),[0,6,-4.2]);T.userData.action="wall";let j=new K0,y=s0(BX()),x=u9(A*2,0.5,w+4,k1(null,0.55,{map:y}),[0,-0.25,(w-4)/2]);x.userData.action="desk",j.add(x,H1(R0(A*2,0.62,0.3,0.12),k1("#8f5426",0.5),{at:[0,-0.27,w]})),k(T).position.set(0,6,-4.2);let h=WQ();h.repeat.set(7,5);for(let v of[-1,1]){let n=u9(0.4,34,48,k1(null,0.95,{map:h}),[v*(A+0.2),6,20]);n.castShadow=!1,n.userData.action="wall",k(n,v*(A+0.2),6,20),k(u9(0.09,34,0.09,k1("#6374b8",0.9),[0,0,0]),v*(A-0.03),6,-3.97),O(4,60,60,v*(A+2),10,20)}k(j),O(A*2,6,w+4.1,0,-3,(w-4)/2),O(60,40,4,0,10,-6),O(A*2,0.3,0.2,0,0.1,w-0.1);let o=[-1,1].map((v)=>{let n=new v1({mass:0,material:R,collisionFilterGroup:u5});return n.addShape(new $Q),F.addBody(n),{side:v,body:n}}),f=TX(W),l=EQ(f.material),[u,i]=F6.monitor;k(l.root,u,0,i),O(4.7,4.7,2.4,u,2.45,i-0.4),G.position.set(u,2.9,i+2.2);let e=[`feed
cat!!`,`already
fed him`,`he is
lying`,`feed cat
AGAIN`],G1=0;l.write(e[0]);let r=NQ(),[Y1,T1,C1]=F6.tower;k(r.root,Y1,0,T1).rotation.y=C1;let y1=O(2.25,4.3,3.7,Y1,2.15,T1,C1);E.position.set(Y1+1.9,2.1,T1+0.6);let L1=FQ(),[J0,i1]=F6.keyboard;k(L1.root,J0,0.02,i1),O(5.5,0.42,1.95,J0,0.2,i1);let p1=Object.fromEntries(L1.keys.map((v)=>[v.code,v]));k(TQ([[J0+0.4,0.12,i1-0.9],[J0+0.7,0.05,i1-1.35],[J0-1.7,0.05,i1-1.5],[J0-2.5,0.05,i1-3]],"#cbbd98",0.045));let O0=[],K1;if(!m6){for(let v of[-2.95,2.95]){let n=DQ();k(n.root,v,0,-1.9).rotation.y=-v*0.05,O(0.95,1.95,1,v,0.97,-1.9),O0.push(n)}K1=OQ(),k(K1.root,4.25,0,-2.6),O(0.9,2.4,0.9,4.25,1.2,-2.6),k(_Q(),4.3,0,1.1).rotation.y=-0.06}let D1=Q.map(s0),R1=RQ(D1[0]),[j1,x1,m1]=F6.window;k(R1.root,j1,x1,-3.98).scale.setScalar(m1),O(5.1*m1,0.24*m1,1.75*m1,j1,x1+0.1*m1,-3.98+0.85*m1);let l1=qQ(K);k(l1.root,F6.poster[0],F6.poster[1],-3.97).scale.setScalar(0.94);let{items:Z0}=F6,E0=[Z0.chips[0],Z0.chips[2]??0.32,Z0.chips[1]],B0=L(await MQ(),{shape:new x6(new _(1,0.24,0.74)),mass:0.5,position:E0,turn:[0,0.25,0],voice:"crunch"});for(let[v,n,X1,f1]of[["volt",!1,Z0.volt,[0,0.4,0]],["cola",!0,Z0.cola,[0,0.7,0]],["frag",!0,Z0.frag,[0,2.6,0]]]){let r1=VQ(v,n),$0=n?new x6(new _(0.29,r1.height/2,0.27)):new ZQ(r1.radius,r1.radius,r1.height,14);L(r1.root,{shape:$0,mass:n?0.18:0.6,position:[X1[0],r1.height/2+0.03,X1[1]],turn:f1,voice:"clink"})}[["MAPS","#26282f"],[`cat
pics`,"#2f6fe8"],[`DO NOT
EAT`,"#e2433a"]].forEach(([v,n],X1)=>L(IQ(v,n),{shape:new x6(new _(0.53,0.05,0.53)),mass:0.2,position:[Z0.floppies[0]+(X1-1)*0.06,0.06+X1*0.11,Z0.floppies[1]],turn:[0,0.3-X1*0.34,0],voice:"click"}));let[m,u0]=F6.mouse,W0=m6?0:0.06,b0=CQ(),z1=new g(m6?3.6:3.75,0.05,-2.6),V0=new g,o1=new g,s1=L(kQ(),{shape:new x6(new _(0.36,0.18,0.55)),mass:0.35,position:[m,0.11+W0,u0],turn:[0,0.14,0],voice:"click",offset:new _(0,0.08,0)});Y.add(b0);function i0(){V0.set(0,0.06,-0.58).applyQuaternion(s1.object.quaternion).add(s1.object.position),o1.set(0,0,-0.75).applyQuaternion(s1.object.quaternion).add(V0),o1.y=Math.max(0.05,o1.y-0.2);let v=V0.clone().lerp(z1,0.6);v.x+=0.35,v.y=Math.max(0.05,v.y*0.45),b0.userData.stretch([V0.clone(),o1.clone(),v,z1])}if(!m6)k(new K0,0,5.62,-3.3).add(H1(R0(5.4,0.16,1.25,0.05),k1("#a8683a",0.5)),...[-2.1,2.1].map((v)=>H1(R0(0.12,0.5,0.8,0.04),k1("#8f5426",0.5),{at:[v,-0.3,-0.2],outline:0.014}))),O(5.4,0.16,1.25,0,5.62,-3.3),[["Half Nap","#d9581f","#ffe1b0"],["Meow of Duty","#3d5230","#e8f0c8"],["The Purrs","#1f8a5a","#c9ffd8"],["Cat Strike","#23407c","#ffcf4a"],["Tomb Napper","#7c5a1f","#ffeab8"],["Need for Feed","#a3182f","#ffffff"]].forEach(([v,n,X1],f1)=>L(BQ(v,n,X1),{shape:new x6(new _(0.17,0.56,0.45)),mass:0.4,position:[-2.1+f1*0.4,6.27,-3.3],voice:"thud"})),L(zQ(),{shape:new x6(new _(0.31,0.51,0.25)),mass:0.8,position:[1.55,6.23,-3.25],turn:[0,-0.2,0],voice:"clink"});let S=[],C=LQ(),d=k1("#ffb03a",0.85),Q1=L(PQ(),{shape:new FZ(0.4),mass:0.28,position:[F6.yarn[0],0.42,F6.yarn[1]],kind:d5,hits:u5|l5|VZ,voice:"boing"});Q1.carry=(v)=>{Q1.body.type=v?v1.KINEMATIC:v1.DYNAMIC,Q1.body.collisionResponse=!v,Q1.body.velocity.setZero(),Q1.body.wakeUp()},Q1.follow=(v,n)=>{let{position:X1}=Q1.body,f1=1-Math.exp(-22*n);X1.set(m5(X1.x,v.x,f1),m5(X1.y,v.y,f1),m5(X1.z,v.z,f1))};let{CASE:$1}=wQ,O1=k8.map((v,n)=>{let X1=AQ(v,Z[n],$[n]),[f1,r1]=F6.cases[n],$0=L(X1.root,{shape:new x6(new _($1.w/2,$1.h/2,$1.d/2)),mass:0.45,position:[f1,$1.h/2+0.01,r1],turn:[0,[0.13,-0.09,0.07,-0.14][n],0],kind:VZ,hits:u5|l5|VZ|d5,voice:"click"}),q1=H1(R0($1.w,$1.h,$1.d),k1("#fff"),{outline:0});return q1.visible=!1,Object.assign(q1.userData,{action:"case",site:v,item:$0}),Y.add(q1),I.push(q1),Object.assign($0,X1,{site:v,stand:q1,lift:0,thrown:!1}),$0.body.addEventListener("collide",({body:Y0})=>{if(Y0===y1&&$0.thrown)_6(v)}),$0});for(let v of D)I.push(v.object);let F1=uX(),t=new g(F6.sill,x1+0.23*m1,-3.98+0.95*m1),Z1=new v1({mass:0,type:v1.KINEMATIC,material:R,collisionFilterGroup:nX,collisionFilterMask:l5});Z1.addShape(new FZ(0.62)),F.addBody(Z1),k(F1.root),F1.root.scale.setScalar(m6?0.86:0.98);let M1=0,c1=(v)=>{lQ.textContent=v,M1=1.3},b=dX({cat:F1,toy:Q1,home:t,area:{x:A-1.2,near:m6?0.7:0.55,far:w-0.7},keyboard:{x:J0,z:i1,w:2.9,d:1.15},body:Z1,say:c1,walkOnKeys(v){let n,X1=1/0;for(let f1 of L1.keys){let r1=Math.hypot(f1.cap.position.x+J0-v.x,f1.cap.position.z+i1-v.z)+Math.random()*0.5;if(r1<X1)X1=r1,n=f1}y0(n),J1++},onCrash:()=>X0()}),J1=0,W1=0,N1=0,P1=0,_1=0;function b1(v){if(C0||b.mode!=="home"||f.crashing)return;W1+=v,N1=0.7;let n=Math.floor(W1/2);if(n>_1){if(_1=n,n===1)c1("Purrr...");if(n===2)c1("Prrrrrrr"),f.say("Warning: do not over-pet the cat.")}if(W1>7)W1=_1=N1=0,b.mischief()}function V1(){if(n9)return;let v=document.createElement("i");v.className="heart",v.textContent="♥",document.body.append(v),_Z(v,Z7.copy(b.position).add(J7.set((Math.random()-0.5)*1.4,2.1,0.5))),v.addEventListener("animationend",()=>v.remove())}function X0(){if(C0)return;if(f.material.uniforms.power.value<0.5)t8.monitorPower();gQ(),f.degauss(),f.crash(J1,(v)=>{if(v==="off")J8=!1,p6();if(v==="post")J8=!0,C6=40,D7(980),h5();if(v==="done")Z9(),J1=0})}let d1=Object.fromEntries("`~1!2@3#4$5%6^7&8*9(0)-_=+[{]}\\|;:'\",<.>/?".match(/../g).map(([v,n])=>[v,n])),A1={Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Space:" ",NumpadDivide:"/",NumpadMultiply:"*",NumpadSubtract:"-",NumpadAdd:"+",NumpadDecimal:"."},H0=!1;function y0(v,n=!1){if(v.down=1,yQ(),f.crashing)return;let{code:X1}=v,f1=/^Key(.)$/.exec(X1)?.[1],r1=/(?:Digit|Numpad)(\d)$/.exec(X1)?.[1];if(f1)f.type(n!==H0?f1:f1.toLowerCase());else if(r1??A1[X1]){let $0=r1??A1[X1];f.type(n&&!X1.startsWith("Numpad")?d1[$0]??$0:$0)}else if(X1==="Backspace"||X1==="Delete")f.erase();else if(X1==="CapsLock")H0=!H0,L1.lamps[1].material.emissiveIntensity=H0?2.2:0.15;else if(X1==="Enter"||X1==="NumpadEnter")z6(f.enter());else if(X1==="Escape")f.degauss();else if(/^F\d/.test(X1))D7(300+Number(X1.slice(1))*70),f.degauss()}function z6(v){if(!v)return;let n=f.find(v);if(n)return _6(n);if(v==="help")f.say("dir, meow, tidy, day, night, or a site name");else if(v==="dir")f.say(k8.map((X1)=>X1.id).join("   "));else if(v==="meow")i5(),f.say("meow.");else if(v==="tidy")g1();else if(v==="day"||v==="night"||v==="sunset")i9(["sunset","night","day"].indexOf(v)),f.say(`It is ${v} now.`);else D7(220),f.say(`"${v}" not found. Try help.`)}let s9=[["#fff1e2","#7d6a9a",0.95,"#fff0dc",2.3],["#8fa2ff","#2c2a55",0.62,"#aebcff",1.15],["#ffffff","#a99a8a",1.15,"#fffaf0",2.7]],c5=0;function i9(v){c5=v,R1.sky.material.map=D1[v];let[n,X1,f1,r1,$0]=s9[v];X.color.set(n),X.groundColor.set(X1),X.intensity=f1,U.color.set(r1),U.intensity=$0,Y.environmentIntensity=[0.42,0.24,0.5][v]}let R7=q((v)=>l1.root.rotation.z=v,60,2.6),_8=q((v)=>r.root.rotation.z=v*0.05,420,14),o9=q((v)=>R1.plant.rotation.z=v,130,4),n5=O0.map((v)=>q((n)=>{v.root.scale.setScalar(1+n*0.06),v.cones.forEach((X1)=>X1.position.z=0.49+n*0.07)},300,13)),s5=R1.curtains.map((v)=>q((n)=>v.rotation.y=n,60,3)),K9=q((v)=>r.floppy.position.z=1.9-Math.max(0,v)*0.05,300,16),Q9=0,e6=0,C6=9,J8=!0,a8=null,q7=1,i5=()=>{F1.squish(),F1.talk("meow"),c1("Meow!"),V1(),b1(1)},r8=(v,n=5)=>{v.body.wakeUp(),v.body.velocity.y+=n,v.body.angularVelocity.set((Math.random()-0.5)*9,(Math.random()-0.5)*6,(Math.random()-0.5)*9)};function IZ(){RZ();for(let v=0;v<4;v++){let n=S.length>=16?S.shift():null;if(!n)n=L(H1(C,d,{outline:0.012}),{shape:new x6(new _(0.16,0.04,0.16)),mass:0.05,position:[0,-40,0],voice:"click"}),n.object.userData.action="crisp",n.crisp=!0,I.push(n.object);S.push(n);let{position:X1}=B0.body;n.body.wakeUp(),n.body.position.set(X1.x+0.9,X1.y+0.35,X1.z+(Math.random()-0.5)*0.6),n.body.velocity.set(1.5+Math.random()*3,3.5+Math.random()*3,(Math.random()-0.3)*4),n.body.angularVelocity.set(Math.random()*12,Math.random()*12,Math.random()*12),n.lost=0}}let t8={cat:i5,yarn:({item:v})=>{if(b.holding)F1.talk("grumble"),c1("Mine.");else r8(v,8),b.grab(),b.release()},key:(v)=>y0(p1[v.code]),keyboard:()=>F7(1),screen:()=>{f.degauss(),qZ()},monitorPower:()=>{let v=f.toggle();if(l.led.material.emissiveIntensity=v?2:0,G.intensity=v?5:0,p6(),v)f.degauss(),qZ()},monitorButton:({index:v})=>{f.lines=[0,1,2.4,4][v],D7(500+v*120),f.degauss()},note:()=>{G1=(G1+1)%e.length,l.write(e[G1]),d9()},tower:()=>{_8.speed=9,F7(3)},sideWindow:()=>{C6=46,h5()},towerPower:()=>{J8=!J8,D7(J8?880:330)},tray:()=>{e6=e6?0:1,J9()},knob:(v,n)=>{n.rotation.z-=0.7,C6=26,p6()},floppyDrive:()=>{K9.speed=30,p6(),D7(180)},speaker:()=>{if(a8)a8(),a8=null,p6();else a8=pQ(()=>n5.forEach((v)=>v.speed=7));O0.forEach(({led:v})=>v.material.emissiveIntensity=a8?2.2:0.2)},lava:()=>{let v=Math.random();K1.wax.color.setHSL(v,0.9,0.62),K1.wax.emissive.setHSL(v,0.9,0.5),q7=6,MZ()},sky:()=>{i9((c5+1)%3),Z9()},sill:()=>F7(1),curtain:({side:v})=>{s5[v<0?0:1].speed=6,d9()},plant:()=>{o9.speed=4,d9()},poster:()=>{let v=R7.target===0;R7.target=v?-0.42:0,l1.corner.visible=!v,R7.speed=v?-1.5:3,d9()},chips:({item:v})=>{r8(v,2.4),IZ()},crisp:({item:v})=>{RZ(),v.body.position.set(0,-40,0)},can:({item:v,kind:n})=>{r8(v,6),n==="volt"?bQ():xQ(3)},floppy:({item:v})=>{r8(v,5),p6()},gameBox:({item:v})=>r8(v,4),trophy:({item:v})=>{r8(v,4),Z9()},mouse:()=>{p6(),setTimeout(p6,90),f.degauss()},pad:()=>F7(0.6),case:({site:v})=>_6(v),desk:(v,n,X1)=>{F7(4);for(let f1 of D){let r1=f1.body.position.distanceTo(new _(X1.x,X1.y,X1.z));if(r1<4&&!(f1===Q1&&b.holding))f1.body.wakeUp(),f1.body.velocity.y+=(4-r1)*1.3,f1.body.angularVelocity.x+=(Math.random()-0.5)*3}},wall:()=>F7(2)},P=new U1(0,0.1),p=new ZZ,a=new S6(new g(0,1,0),-1.25),c=new S6(new g(0,0,1),0.2),s=new g(0,2,8),I1=new g,B1=null,E1=null,w1=null,n1=null,a1=!1,F0={x:0,y:0};function u1(v){let{left:n,top:X1,width:f1,height:r1}=B6.getBoundingClientRect();P.set((v.clientX-n)/f1*2-1,1-(v.clientY-X1)/r1*2),F0={x:P.x,y:P.y},p.setFromCamera(P,N)}function G0(){for(let v of p.intersectObjects(I,!0)){let n=v.object;if(n.material?.visible===!1)continue;while(n&&!n.userData.action)n=n.parent;if(n)return{object:n,data:{...n.userData,item:v.object.userData.item??n.userData.item},point:v.point}}}function h0(){if(p.ray.intersectPlane(a,I1)&&I1.z>-0.2)return I1;return p.ray.intersectPlane(c,I1),I1}function T0(){let{item:v}=B1.hit.data;if(E1=v,B1=null,v===Q1)b.grab();v.body.type=v1.DYNAMIC,v.body.wakeUp(),v.thrown=!1,t6.classList.add("grabbing"),MZ()}function z0(){if(!E1)return;let{velocity:v}=E1.body,n=v.length();if(n>21)v.scale(21/n,v);if(n>4)E1.body.angularVelocity.set(v.z*0.5,(Math.random()-0.5)*5,-v.x*0.5);if(E1===Q1)b.release();if(E1.site){if(E1.thrown=!0,Math.hypot(E1.body.position.x-Y1,E1.body.position.z-(T1+2.2))<2.1)_6(E1.site)}E1=null,t6.classList.remove("grabbing")}B6.addEventListener("pointerdown",(v)=>{if(v.button)return;if(e7(),C0)return q0();u1(v);let n=G0();if(!n)return;if(B6.setPointerCapture(v.pointerId),B1={hit:n,x:v.clientX,y:v.clientY,time:performance.now()},n.data.action==="key")p1[n.data.code].held=!0,f.hurry(),y0(p1[n.data.code]),B1.done=!0}),B6.addEventListener("pointermove",(v)=>{if(a1=v.pointerType==="mouse",u1(v),B1?.hit.data.action==="cat"){let n=Math.hypot(v.clientX-B1.x,v.clientY-B1.y);if(n>4&&G0()?.data.action==="cat")B1.done=!0,B1.x=v.clientX,B1.y=v.clientY,b1(n/130);return}if(B1?.hit.data.item&&Math.hypot(v.clientX-B1.x,v.clientY-B1.y)>6)T0()});let Y6=()=>{for(let v of L1.keys)v.held=!1;if(E1)z0();else if(B1&&!B1.done)t8[B1.hit.data.action]?.(B1.hit.data,B1.hit.object,B1.hit.point);B1=null};B6.addEventListener("pointerup",Y6),B6.addEventListener("pointercancel",()=>{B1=null,z0()}),B6.addEventListener("pointerleave",()=>a1=!1),addEventListener("keydown",(v)=>{if(v.ctrlKey||v.metaKey||v.altKey||C0)return;let n=p1[v.code],X1=document.activeElement===document.body;if(!n||v.code==="Tab"||!X1&&/Enter|Space/.test(v.code))return;if(e7(),X1&&/Space|Arrow|Slash|Quote|Backspace/.test(v.code))v.preventDefault();n.held=!0,f.hurry(),y0(n,v.shiftKey)}),addEventListener("keyup",(v)=>{if(p1[v.code])p1[v.code].held=!1}),addEventListener("blur",()=>L1.keys.forEach((v)=>v.held=!1)),document.querySelectorAll("#sites a").forEach((v,n)=>{v.addEventListener("click",(r1)=>{if(r1.ctrlKey||r1.metaKey||r1.shiftKey||r1.altKey)return;r1.preventDefault(),e7(),_6(k8[n])});let X1=()=>n1=O1[n],f1=()=>n1=n1===O1[n]?null:n1;v.addEventListener("pointerenter",X1),v.addEventListener("focus",X1),v.addEventListener("pointerleave",f1),v.addEventListener("blur",f1)});function g1(){b.reset();for(let v of D){if(v.crisp){v.body.position.set(0,-40,0);continue}v.body.velocity.setZero(),v.body.angularVelocity.setZero(),v.body.position.copy(v.home.position),v.body.position.y+=0.5,v.body.quaternion.copy(v.home.quaternion),v.body.wakeUp(),v.lost=0,v.thrown=!1}if(R7.target)t8.poster();if(f.material.uniforms.power.value<0.5)t8.monitorPower();J8=!0,e6=0,f.say("All tidy. For now."),Z9()}document.querySelector("#tidy").addEventListener("click",(v)=>{e7(),g1(),v.currentTarget.blur()});let J6=document.querySelector("#mute"),I0=()=>{J6.setAttribute("aria-pressed",D8),J6.textContent=D8?"Sound off":"Sound on"};J6.addEventListener("click",(v)=>{e7(),jQ(!D8),I0(),v.currentTarget.blur()}),I0();let P8=document.querySelector("#clock"),Z6=()=>P8.textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});Z6(),setInterval(Z6,1e4);let C0=null;addEventListener("pageshow",(v)=>{if(v.persisted)location.reload()});let Z8=(v)=>new g(m6?-0.6:m5(v.x,Y1,0.45),m6?3.4:3.1,m6?4.2:3.2);async function _6(v){if(C0)return q0();let n=O1.find((p0)=>p0.site===v),{object:X1,disc:f1,lid:r1,body:$0}=n;if(C0={site:v,item:n,zoom:0,stage:"loading",rush:n9?1000:1},z0(),B1=null,f.abort(),n.busy=!0,$0.type=v1.KINEMATIC,$0.velocity.setZero(),$0.angularVelocity.setZero(),$0.position.y>0.3)$0.position.copy(n.home.position),$0.quaternion.copy(n.home.quaternion);if(t6.classList.add("launching"),f.say(`Loading ${v.name}...`),f.material.uniforms.power.value<0.5)t8.monitorPower();J8=!0,C6=40;let q1=X1.position.clone(),Y0=X1.quaternion.clone(),g0=Z8(q1),G6=kZ(g0,0.62),M7=f1.position.x;e6=1,J9(),await z(0.42,(p0)=>{X1.position.lerpVectors(q1,g0,p0),X1.quaternion.slerpQuaternions(Y0,G6,p0),f1.position.x=m5(M7,0.06,p0)}),p6(),await z(0.34,(p0)=>r1.rotation.z=p0*2.3),Y.attach(f1);let L7=f1.position.clone(),V7=f1.quaternion.clone(),D6=r.root.quaternion.clone(),oX=r.root.localToWorld(new g(0,3.74,2.7399999999999998));z(0.7,(p0)=>{X1.position.lerpVectors(g0,$0.position,p0),X1.quaternion.slerpQuaternions(G6,$0.quaternion,p0),r1.rotation.z=2.3*(1-Math.min(1,p0*1.6))}),await z(0.72,(p0)=>d0(f1,L7,oX,V7,D6,p0)),r.tray.attach(f1),p6(),e6=0,J9(),await z(0.42,()=>{}),h5(),f.degauss(),f.splash(v,0),z(1.1,(p0)=>C0.zoom=p0),await z(2.5,(p0)=>{f.splash(v,Math.min(1,p0*1.02)),r.discLed.material.emissiveIntensity=Math.random()>0.4?2.5:0.2},(p0)=>p0<0.35?p0*1.3:p0<0.6?0.455+(p0-0.35)*0.5:0.58+(p0-0.6)*1.05),r.discLed.material.emissiveIntensity=2.5,C0.zoom=1,C0.stage="ready",C0.rush=n9?1000:1,f.splash(v,1,!0),Z9(),dQ.textContent=v.play,dQ.href=v.url,cX.style.setProperty("--accent",v.light),t6.classList.add("playable"),dQ.focus({preventScroll:!0})}function q0(){if(C0?.stage==="loading")C0.rush=Math.max(C0.rush,7)}let l0=new g,P6=new I6,w0=new g(0,1,0);function d0(v,n,X1,f1,r1,$0){l0.lerpVectors(n,X1,$0),l0.y+=Math.sin($0*Math.PI)*0.9,v.position.copy(l0),v.quaternion.slerpQuaternions(f1,r1,Math.min(1,$0*1.25)).multiply(P6.setFromAxisAngle(w0,$0*Math.PI*4))}async function A6(){if(C0?.stage!=="ready")return;C0.stage="ejecting";let{site:v,item:n}=C0,{object:X1,disc:f1,lid:r1,body:$0}=n;t6.classList.remove("playable"),f.splash(null),f.say(`Ejected ${v.name}.`),f.degauss(),e6=1,J9();let q1=Z8(X1.position),Y0=kZ(q1,0.62),g0=X1.position.clone(),G6=X1.quaternion.clone();z(0.8,(D6)=>C0.zoom=1-D6),await z(0.75,(D6)=>{X1.position.lerpVectors(g0,q1,D6),X1.quaternion.slerpQuaternions(G6,Y0,D6),r1.rotation.z=Math.max(0,D6*2-1)*2.3}),r.discLed.material.emissiveIntensity=0,Y.attach(f1);let M7=f1.position.clone(),L7=f1.quaternion.clone(),V7=X1.localToWorld(new g(0.06,0.012,0));await z(0.62,(D6)=>d0(f1,M7,V7,L7,Y0,D6)),X1.attach(f1),f1.position.set(0.06,0.012,0),f1.quaternion.identity(),p6(),e6=0,J9(),await z(0.5,(D6)=>{r1.rotation.z=2.3*(1-Math.min(1,D6*1.6)),X1.position.lerpVectors(q1,$0.position,D6),X1.quaternion.slerpQuaternions(Y0,$0.quaternion,D6)}),n.busy=!1,n.lift=0,$0.type=v1.DYNAMIC,$0.wakeUp(),C0=null,t6.classList.remove("launching")}JM.addEventListener("click",A6),addEventListener("keydown",(v)=>{if(v.key==="Escape")A6()});let e8=new g,BZ=new g(...F6.look),W9=new g,zZ=new g,H9={x:0,y:0};function kZ(v,n=1){let X1=e8.clone().sub(v).normalize(),f1=Math.asin(c9(X1.z,-1,1))*n+(1-n)*0.9;return new I6().setFromEuler(new j6(Math.min(1.25,f1),0,-X1.x*0.35))}let cQ=Math.min(devicePixelRatio,2);function CZ(){if(sX()!==m6)return location.reload();let{clientWidth:v,clientHeight:n}=B6;if(!v||!n)return;H.setPixelRatio(cQ),H.setSize(v,n,!1),N.aspect=v/n;let X1=Math.tan(Y8.degToRad(N.fov/2)),f1=Math.max(F6.half/(X1*N.aspect),(m6?7.5:5.15)/X1);e8.set(0,Math.sin(F6.pitch)*f1,Math.cos(F6.pitch)*f1).add(BZ),N.updateProjectionMatrix(),N.position.copy(e8),N.lookAt(BZ);let r1=Math.atan(X1*N.aspect);for(let{side:$0,body:q1}of o){let Y0=new g(-$0*Math.cos(r1),0,-Math.sin(r1)).applyQuaternion(N.quaternion);q1.position.copy(e8),q1.quaternion.copy(new I6().setFromUnitVectors(new g(0,0,1),Y0)),q1.aabbNeedsUpdate=!0}}CZ(),new ResizeObserver(CZ).observe(B6);let nQ=0,J7=new g,Z7=new g,sQ=new I6,Y9=new g,_Z=(v,n)=>{Y9.copy(n).project(N);let X1=B6.clientWidth,f1=v.offsetWidth/2+8;v.style.translate=`${c9((Y9.x*0.5+0.5)*X1,f1,X1-f1)}px ${Math.max(v.offsetHeight+8,(0.5-Y9.y*0.5)*B6.clientHeight)}px`},iQ=!1,a9=0,oQ=0,PZ=0;setTimeout(()=>iQ=!0,900);function iX(v){let n=c9((v-nQ)/1000,0.001,0.05);if(nQ=v,a9+=n,PZ<150&&++PZ>30){if(oQ+=n,PZ===150&&oQ/120>0.03)cQ=1,U.shadow.mapSize.set(1024,1024),U.shadow.map?.dispose(),U.shadow.map=null,CZ()}for(let q1 of B){q1.time+=n*(C0?.rush??1);let Y0=Math.min(1,q1.time/q1.seconds);if(q1.step(q1.ease(Y0)),Y0===1)B.delete(q1),q1.done()}for(let q1 of V)q1.speed+=((q1.target-q1.value)*q1.stiffness-q1.speed*q1.friction)*n,q1.value+=q1.speed*n,q1.apply(q1.value);if(H9.x=O7(H9.x,n9?0:F0.x,3,n),H9.y=O7(H9.y,n9?0:F0.y,3,n),W9.copy(e8),W9.x+=H9.x*1.1,W9.y+=H9.y*0.5,zZ.copy(BZ),C0?.zoom){let q1=C0.zoom,Y0=1.62/Math.tan(Y8.degToRad(N.fov/2))/Math.min(1,N.aspect*0.76);W9.lerp(Z7.set(u,2.98,i+0.5+Y0),q1),zZ.lerp(Z7.set(u,2.98,i),q1)}if(N.position.copy(W9),N.lookAt(zZ),p.setFromCamera(P,N),E1){let q1=h0(),{body:Y0}=E1;Y0.wakeUp(),Y0.velocity.set((c9(q1.x,-A+0.4,A-0.4)-Y0.position.x)*13,(c9(q1.y,0.3,9)-Y0.position.y)*13,(c9(q1.z,-1,w+1)-Y0.position.z)*13),Y0.angularVelocity.scale(0.86,Y0.angularVelocity)}F.step(0.008333333333333333,n,7);for(let q1 of D){let{object:Y0,body:g0}=q1;if(q1.busy)continue;if(g0.position.y<-7&&!q1.crisp){if(q1.lost+=n,q1.lost>0.6)q1.lost=0,g0.velocity.setZero(),g0.angularVelocity.set(1,1,0),g0.position.set(q1.home.position.x,7,Math.max(q1.home.position.z,0.9)),q1.thrown=!1}Y0.position.copy(g0.position),Y0.quaternion.copy(g0.quaternion)}let X1=null;if(!E1&&!C0&&(a1||B1))X1=G0();w1=X1?.data.action==="case"?X1.data.item:null;let f1=w1??(C0||E1?null:n1);for(let q1 of O1){if(q1.stand.position.copy(q1.body.position),q1.stand.quaternion.copy(q1.body.quaternion),q1.busy)continue;if(q1.disc.position.x=0.06+q1.lift*0.8,q1.lift=O7(q1.lift,q1===f1&&q1.body.position.y<1.6?1:0,11,n),q1.lift<0.002){q1.lift=0;continue}let{position:Y0}=q1.object;Z7.copy(Y0).add(J7.set(-Y0.x*0.06,1.35,0.55)),sQ.copy(kZ(Z7,0.9)),Y0.lerp(Z7,q1.lift),q1.object.quaternion.slerp(sQ,q1.lift)}t6.classList.toggle("grab",Boolean(X1?.data.item)),t6.classList.toggle("point",Boolean(X1&&!X1.data.item&&!/^(wall|sill|desk|pad)$/.test(X1.data.action)));let r1=f1;if($9.classList.toggle("on",Boolean(r1)),r1){if($9.dataset.site!==r1.site.id)$9.dataset.site=r1.site.id,$9.querySelector("b").textContent=r1.site.name,$9.querySelector("span").textContent=r1.site.text,$9.style.setProperty("--accent",r1.site.light);_Z($9,Z7.copy(r1.object.position).add(J7.set(0,1.15,0.2)))}if(C0?.stage==="ready")Y9.set(u,2.1,i+0.5).project(N),cX.style.translate=`${(Y9.x*0.5+0.5)*B6.clientWidth}px ${(0.5-Y9.y*0.5)*B6.clientHeight}px`;Q9=O7(Q9,e6,9,n),r.tray.position.z=1.92+Q9*1.75,C6=O7(C6,J8?9:0,1.1,n),r.fan.rotation.z-=C6*n;let $0=J8?1:0;if(r.lights[0].material.emissiveIntensity=$0*2,r.lights[1].material.emissiveIntensity=$0*(Math.sin(a9*9)*Math.sin(a9*3.1)>0.1?2.4:0.15),r.inside.material.color.setScalar(O7(r.inside.material.color.r,$0?1:0.16,6,n)),E.intensity=O7(E.intensity,$0*9,6,n),K1)q7=O7(q7,1,0.7,n),K1.flow=(K1.flow??0)+n*q7,K1.blobs.forEach((q1,Y0)=>{let g0=K1.flow*(0.28+Y0*0.05)+Y0*1.9,G6=0.5-0.5*Math.cos(g0);q1.position.set(Math.sin(g0*1.7+Y0)*0.07,0.86+G6*0.92,Math.cos(g0*1.3)*0.05),q1.scale.set(1-G6*0.25,1+Math.abs(Math.sin(g0))*0.4,1-G6*0.25)});for(let q1 of L1.keys)q1.down=q1.held?1:Math.max(0,q1.down-n*7),q1.cap.position.y=q1.rest-Math.min(1,q1.down*1.6)*0.085;{let{x:q1,y:Y0,z:g0}=s1.body.position;if(Math.abs(q1-s1.lastX)+Math.abs(g0-s1.lastZ)>0.002)f.moveCursor(760+(q1-m)*420,560+(g0-u0)*420);if(Math.abs(q1-s1.lastX)+Math.abs(Y0-s1.lastY)+Math.abs(g0-s1.lastZ)!==0)i0();s1.lastX=q1,s1.lastY=Y0,s1.lastZ=g0}if(f.update(n,a9),N1=Math.max(0,N1-n),!N1)W1=Math.max(0,W1-n*0.6),_1=Math.min(_1,Math.floor(W1/2));if(F1.goal.happy=N1?1:0,P1-=n,N1&&W1>1&&P1<0)P1=0.46,hQ(),V1();if(b.update(n),!b.holding&&(F1.goal.excited||b.mode==="chase"))J7.copy(Q1.body.position);else if(F1.goal.speed>1)J7.copy(b.position).add(s.set(Math.sin(F1.root.rotation.y)*5,1,Math.cos(F1.root.rotation.y)*5));else p.ray.at(W9.distanceTo(F1.root.position)*0.62,J7);if(F1.update(n,a9,J7,n9),M1-=n,lQ.classList.toggle("on",M1>0),M1>0)_Z(lQ,Z7.copy(b.position).add(J7.set(0.2,2.55,0.3)));H.render(Y,N)}H.compile(Y,N),H.setAnimationLoop(iX),B6.addEventListener("webglcontextlost",()=>{H.setAnimationLoop(null),t6.classList.remove("three")}),t6.classList.add("ready")}if(t6.classList.contains("three"))ZM().catch((J)=>{console.error(J),t6.classList.remove("three")});
