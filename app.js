var RX=Object.defineProperty;var qX=(J)=>J;function MX(J,Z){this[J]=qX.bind(null,Z)}var VQ=(J,Z)=>{for(var $ in Z)RX(J,$,{get:Z[$],enumerable:!0,configurable:!0,set:MX.bind(Z,$)})};var QW="188";var WW=0,bZ=1,HW=2;var D7=1,YW=2,Q9=3,W9=0,K6=1,X6=2,O7=0,s9=1,hZ=2,gZ=3,pZ=4,XW=5;var H9=100,UW=101,GW=102,EW=103,FW=104,NW=200,DW=201,OW=202,RW=203,qW=204,MW=205,LW=206,VW=207,zW=208,IW=209,BW=210,kW=211,CW=212,_W=213,PW=214,AW=0,TW=1,wW=2,mZ=3,SW=4,jW=5,fW=6,vW=7,yW=0,xW=1,bW=2,H8=0,lZ=1,uZ=2,dZ=3,cZ=4,nZ=5,sZ=6,i9=7;var R7=301,a8=302,o9=303,a9=304,QJ=1000,WJ=1001,hW=1002,k6=1003,HJ=1004;var iZ=1005;var j6=1006,gW=1007;var Y9=1008;var n6=1009,pW=1010,mW=1011,r9=1012,oZ=1013,r8=1014,f6=1015,Y8=1016,aZ=1017,rZ=1018,q7=1020,lW=35902,uW=35899,dW=1021,cW=1022,_8=1023,M7=1026,P8=1027,nW=1028,tZ=1029,L7=1030,eZ=1031;var J$=1033,YJ=33776,XJ=33777,UJ=33778,GJ=33779,Z$=35840,$$=35841,K$=35842,Q$=35843,W$=36196,H$=37492,Y$=37496,X$=37488,U$=37489,EJ=37490,G$=37491,E$=37808,F$=37809,N$=37810,D$=37811,O$=37812,R$=37813,q$=37814,M$=37815,L$=37816,V$=37817,z$=37818,I$=37819,B$=37820,k$=37821,C$=36492,_$=36494,P$=36495,A$=36283,T$=36284,FJ=36285,w$=36286;var S$=0,sW=1,V7="",NJ="srgb",j$="srgb-linear",f$="linear",T0="srgb";var iW=512,oW=513,aW=514,v$=515,rW=516,tW=517,y$=518,x$=519;var b$="300 es",h$=2000;function LX(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}var VX={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")VX.Float16Array=Float16Array;function zX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function l9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function eW(){let J=l9("canvas");return J.style.display="block",J}var zQ={},Z9=null;function g$(...J){let Z="THREE."+J.shift();if(Z9)Z9("log",Z,...J);else console.log(Z,...J)}function JH(J){let Z=J[0];if(typeof Z==="string"&&Z.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function J0(...J){J=JH(J);let Z="THREE."+J.shift();if(Z9)Z9("warn",Z,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Z));else console.warn(Z,...J)}}function t1(...J){J=JH(J);let Z="THREE."+J.shift();if(Z9)Z9("error",Z,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Z));else console.error(Z,...J)}}function w6(...J){let Z=J.join(" ");if(Z in zQ)return;zQ[Z]=!0,J0(...J)}function ZH(J,Z,$){return new Promise(function(K,Q){function W(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Q();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:K()}}setTimeout(W,$)})}var $H={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class A8{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Z)===-1)$[J].push(Z)}hasEventListener(J,Z){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Z)!==-1}removeEventListener(J,Z){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Q=K.indexOf(Z);if(Q!==-1)K.splice(Q,1)}}dispatchEvent(J){let Z=this._listeners;if(Z===void 0)return;let $=Z[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Q=0,W=K.length;Q<W;Q++)K[Q].call(this,J);J.target=null}}}var G6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],IQ=1234567,h9=Math.PI/180,$9=180/Math.PI;function z7(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(G6[J&255]+G6[J>>8&255]+G6[J>>16&255]+G6[J>>24&255]+"-"+G6[Z&255]+G6[Z>>8&255]+"-"+G6[Z>>16&15|64]+G6[Z>>24&255]+"-"+G6[$&63|128]+G6[$>>8&255]+"-"+G6[$>>16&255]+G6[$>>24&255]+G6[K&255]+G6[K>>8&255]+G6[K>>16&255]+G6[K>>24&255]).toLowerCase()}function E0(J,Z,$){return Math.max(Z,Math.min($,J))}function p$(J,Z){return(J%Z+Z)%Z}function IX(J,Z,$,K,Q){return K+(J-Z)*(Q-K)/($-Z)}function BX(J,Z,$){if(J!==Z)return($-J)/(Z-J);else return 0}function g9(J,Z,$){return(1-$)*J+$*Z}function kX(J,Z,$,K){return g9(J,Z,1-Math.exp(-$*K))}function CX(J,Z=1){return Z-Math.abs(p$(J,Z*2)-Z)}function _X(J,Z,$){if(J<=Z)return 0;if(J>=$)return 1;return J=(J-Z)/($-Z),J*J*(3-2*J)}function PX(J,Z,$){if(J<=Z)return 0;if(J>=$)return 1;return J=(J-Z)/($-Z),J*J*J*(J*(J*6-15)+10)}function AX(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function TX(J,Z){return J+Math.random()*(Z-J)}function wX(J){return J*(0.5-Math.random())}function SX(J){if(J!==void 0)IQ=J;let Z=IQ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function jX(J){return J*h9}function fX(J){return J*$9}function vX(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function yX(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function t9(J){return Math.pow(2,Math.floor(Math.log2(J)))}function xX(J,Z,$,K,Q){let{cos:W,sin:H}=Math,Y=W($/2),X=H($/2),U=W((Z+K)/2),G=H((Z+K)/2),E=W((Z-K)/2),F=H((Z-K)/2),N=W((K-Z)/2),O=H((K-Z)/2);switch(Q){case"XYX":J.set(Y*G,X*E,X*F,Y*U);break;case"YZY":J.set(X*F,Y*G,X*E,Y*U);break;case"ZXZ":J.set(X*E,X*F,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*O,X*N,Y*U);break;case"YXY":J.set(X*N,Y*G,X*O,Y*U);break;case"ZYZ":J.set(X*O,X*N,Y*G,Y*U);break;default:J0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Q)}}function m$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function KH(J,Z){if(Z.constructor===Float32Array||typeof Float16Array<"u"&&Z.constructor===Float16Array)return J;let $=m$(Z);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function QH(J,Z){if(Z.constructor===Float32Array||typeof Float16Array<"u"&&Z.constructor===Float16Array)return J;let $=m$(Z);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var s6={DEG2RAD:h9,RAD2DEG:$9,generateUUID:z7,clamp:E0,euclideanModulo:p$,mapLinear:IX,inverseLerp:BX,lerp:g9,damp:kX,pingpong:CX,smoothstep:_X,smootherstep:PX,randInt:AX,randFloat:TX,randFloatSpread:wX,seededRandom:SX,degToRad:jX,radToDeg:fX,isPowerOfTwo:vX,ceilPowerOfTwo:yX,floorPowerOfTwo:t9,setQuaternionFromProperEuler:xX,normalize:QH,denormalize:KH};class U1{static{this.prototype.isVector2=!0}constructor(J=0,Z=0){this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,$=this.y,K=J.elements;return this.x=K[0]*Z+K[3]*$+K[6],this.y=K[1]*Z+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=E0(this.x,J.x,Z.x),this.y=E0(this.y,J.y,Z.y),this}clampScalar(J,Z){return this.x=E0(this.x,J,Z),this.y=E0(this.y,J,Z),this}clampLength(J,Z){let $=this.length();return this.divideScalar($||1).multiplyScalar(E0($,J,Z))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let $=this.dot(J)/Z;return Math.acos(E0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,$=this.y-J.y;return Z*Z+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,$){return this.x=J.x+(Z.x-J.x)*$,this.y=J.y+(Z.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let $=Math.cos(Z),K=Math.sin(Z),Q=this.x-J.x,W=this.y-J.y;return this.x=Q*$-W*K+J.x,this.y=Q*K+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class M6{constructor(J=0,Z=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=$,this._w=K}static slerpFlat(J,Z,$,K,Q,W,H){let Y=$[K+0],X=$[K+1],U=$[K+2],G=$[K+3],E=Q[W+0],F=Q[W+1],N=Q[W+2],O=Q[W+3];if(G!==O||Y!==E||X!==F||U!==N){let M=Y*E+X*F+U*N+G*O;if(M<0)E=-E,F=-F,N=-N,O=-O,M=-M;let R=1-H;if(M<0.9995){let D=Math.acos(M),z=Math.sin(D);R=Math.sin(R*D)/z,H=Math.sin(H*D)/z,Y=Y*R+E*H,X=X*R+F*H,U=U*R+N*H,G=G*R+O*H}else{Y=Y*R+E*H,X=X*R+F*H,U=U*R+N*H,G=G*R+O*H;let D=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=D,X*=D,U*=D,G*=D}}J[Z]=Y,J[Z+1]=X,J[Z+2]=U,J[Z+3]=G}static multiplyQuaternionsFlat(J,Z,$,K,Q,W){let H=$[K],Y=$[K+1],X=$[K+2],U=$[K+3],G=Q[W],E=Q[W+1],F=Q[W+2],N=Q[W+3];return J[Z]=H*N+U*G+Y*F-X*E,J[Z+1]=Y*N+U*E+X*G-H*F,J[Z+2]=X*N+U*F+H*E-Y*G,J[Z+3]=U*N-H*G-Y*E-X*F,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,$,K){return this._x=J,this._y=Z,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:$,_y:K,_z:Q,_order:W}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(K/2),G=H(Q/2),E=Y($/2),F=Y(K/2),N=Y(Q/2);switch(W){case"XYZ":this._x=E*U*G+X*F*N,this._y=X*F*G-E*U*N,this._z=X*U*N+E*F*G,this._w=X*U*G-E*F*N;break;case"YXZ":this._x=E*U*G+X*F*N,this._y=X*F*G-E*U*N,this._z=X*U*N-E*F*G,this._w=X*U*G+E*F*N;break;case"ZXY":this._x=E*U*G-X*F*N,this._y=X*F*G+E*U*N,this._z=X*U*N+E*F*G,this._w=X*U*G-E*F*N;break;case"ZYX":this._x=E*U*G-X*F*N,this._y=X*F*G+E*U*N,this._z=X*U*N-E*F*G,this._w=X*U*G+E*F*N;break;case"YZX":this._x=E*U*G+X*F*N,this._y=X*F*G+E*U*N,this._z=X*U*N-E*F*G,this._w=X*U*G-E*F*N;break;case"XZY":this._x=E*U*G-X*F*N,this._y=X*F*G-E*U*N,this._z=X*U*N+E*F*G,this._w=X*U*G+E*F*N;break;default:J0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let $=Z/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,$=Z[0],K=Z[4],Q=Z[8],W=Z[1],H=Z[5],Y=Z[9],X=Z[2],U=Z[6],G=Z[10],E=$+H+G;if(E>0){let F=0.5/Math.sqrt(E+1);this._w=0.25/F,this._x=(U-Y)*F,this._y=(Q-X)*F,this._z=(W-K)*F}else if($>H&&$>G){let F=2*Math.sqrt(1+$-H-G);this._w=(U-Y)/F,this._x=0.25*F,this._y=(K+W)/F,this._z=(Q+X)/F}else if(H>G){let F=2*Math.sqrt(1+H-$-G);this._w=(Q-X)/F,this._x=(K+W)/F,this._y=0.25*F,this._z=(Y+U)/F}else{let F=2*Math.sqrt(1+G-$-H);this._w=(W-K)/F,this._x=(Q+X)/F,this._y=(Y+U)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let $=J.dot(Z)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(E0(this.dot(J),-1,1)))}rotateTowards(J,Z){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Z/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:$,_y:K,_z:Q,_w:W}=J,H=Z._x,Y=Z._y,X=Z._z,U=Z._w;return this._x=$*U+W*H+K*X-Q*Y,this._y=K*U+W*Y+Q*H-$*X,this._z=Q*U+W*X+$*Y-K*H,this._w=W*U-$*H-K*Y-Q*X,this._onChangeCallback(),this}slerp(J,Z){let{_x:$,_y:K,_z:Q,_w:W}=J,H=this.dot(J);if(H<0)$=-$,K=-K,Q=-Q,W=-W,H=-H;let Y=1-Z;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Z=Math.sin(Z*X)/U,this._x=this._x*Y+$*Z,this._y=this._y*Y+K*Z,this._z=this._z*Y+Q*Z,this._w=this._w*Y+W*Z,this._onChangeCallback()}else this._x=this._x*Y+$*Z,this._y=this._y*Y+K*Z,this._z=this._z*Y+Q*Z,this._w=this._w*Y+W*Z,this.normalize();return this}slerpQuaternions(J,Z,$){return this.copy(J).slerp(Z,$)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Q=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Q*Math.sin(Z),Q*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class g{static{this.prototype.isVector3=!0}constructor(J=0,Z=0,$=0){this.x=J,this.y=Z,this.z=$}set(J,Z,$){if($===void 0)$=this.z;return this.x=J,this.y=Z,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(BQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(BQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,$=this.y,K=this.z,Q=J.elements;return this.x=Q[0]*Z+Q[3]*$+Q[6]*K,this.y=Q[1]*Z+Q[4]*$+Q[7]*K,this.z=Q[2]*Z+Q[5]*$+Q[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,$=this.y,K=this.z,Q=J.elements,W=1/(Q[3]*Z+Q[7]*$+Q[11]*K+Q[15]);return this.x=(Q[0]*Z+Q[4]*$+Q[8]*K+Q[12])*W,this.y=(Q[1]*Z+Q[5]*$+Q[9]*K+Q[13])*W,this.z=(Q[2]*Z+Q[6]*$+Q[10]*K+Q[14])*W,this}applyQuaternion(J){let Z=this.x,$=this.y,K=this.z,Q=J.x,W=J.y,H=J.z,Y=J.w,X=2*(W*K-H*$),U=2*(H*Z-Q*K),G=2*(Q*$-W*Z);return this.x=Z+Y*X+W*G-H*U,this.y=$+Y*U+H*X-Q*G,this.z=K+Y*G+Q*U-W*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,$=this.y,K=this.z,Q=J.elements;return this.x=Q[0]*Z+Q[4]*$+Q[8]*K,this.y=Q[1]*Z+Q[5]*$+Q[9]*K,this.z=Q[2]*Z+Q[6]*$+Q[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=E0(this.x,J.x,Z.x),this.y=E0(this.y,J.y,Z.y),this.z=E0(this.z,J.z,Z.z),this}clampScalar(J,Z){return this.x=E0(this.x,J,Z),this.y=E0(this.y,J,Z),this.z=E0(this.z,J,Z),this}clampLength(J,Z){let $=this.length();return this.divideScalar($||1).multiplyScalar(E0($,J,Z))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,$){return this.x=J.x+(Z.x-J.x)*$,this.y=J.y+(Z.y-J.y)*$,this.z=J.z+(Z.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:$,y:K,z:Q}=J,W=Z.x,H=Z.y,Y=Z.z;return this.x=K*Y-Q*H,this.y=Q*W-$*Y,this.z=$*H-K*W,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let $=J.dot(this)/Z;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return UZ.copy(this).projectOnVector(J),this.sub(UZ)}reflect(J){return this.sub(UZ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let $=this.dot(J)/Z;return Math.acos(E0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Z*Z+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,$){let K=Math.sin(Z)*J;return this.x=K*Math.sin($),this.y=Math.cos(Z)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,$){return this.x=J*Math.sin(Z),this.y=$,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=$,this.z=K,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,$=Math.sqrt(1-Z*Z);return this.x=$*Math.cos(J),this.y=Z,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var UZ=new g,BQ=new M6;class W0{static{this.prototype.isMatrix3=!0}constructor(J,Z,$,K,Q,W,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,$,K,Q,W,H,Y,X)}set(J,Z,$,K,Q,W,H,Y,X){let U=this.elements;return U[0]=J,U[1]=K,U[2]=H,U[3]=Z,U[4]=Q,U[5]=Y,U[6]=$,U[7]=W,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,$=J.elements;return Z[0]=$[0],Z[1]=$[1],Z[2]=$[2],Z[3]=$[3],Z[4]=$[4],Z[5]=$[5],Z[6]=$[6],Z[7]=$[7],Z[8]=$[8],this}extractBasis(J,Z,$){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let $=J.elements,K=Z.elements,Q=this.elements,W=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],G=$[7],E=$[2],F=$[5],N=$[8],O=K[0],M=K[3],R=K[6],D=K[1],z=K[4],I=K[7],L=K[2],k=K[5],B=K[8];return Q[0]=W*O+H*D+Y*L,Q[3]=W*M+H*z+Y*k,Q[6]=W*R+H*I+Y*B,Q[1]=X*O+U*D+G*L,Q[4]=X*M+U*z+G*k,Q[7]=X*R+U*I+G*B,Q[2]=E*O+F*D+N*L,Q[5]=E*M+F*z+N*k,Q[8]=E*R+F*I+N*B,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],$=J[1],K=J[2],Q=J[3],W=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Z*W*U-Z*H*X-$*Q*U+$*H*Y+K*Q*X-K*W*Y}invert(){let J=this.elements,Z=J[0],$=J[1],K=J[2],Q=J[3],W=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=U*W-H*X,E=H*Y-U*Q,F=X*Q-W*Y,N=Z*G+$*E+K*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/N;return J[0]=G*O,J[1]=(K*X-U*$)*O,J[2]=(H*$-K*W)*O,J[3]=E*O,J[4]=(U*Z-K*Y)*O,J[5]=(K*Q-H*Z)*O,J[6]=F*O,J[7]=($*Y-X*Z)*O,J[8]=(W*Z-$*Q)*O,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,$,K,Q,W,H){let Y=Math.cos(Q),X=Math.sin(Q);return this.set($*Y,$*X,-$*(Y*W+X*H)+W+J,-K*X,K*Y,-K*(-X*W+Y*H)+H+Z,0,0,1),this}scale(J,Z){return w6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(GZ.makeScale(J,Z)),this}rotate(J){return w6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(GZ.makeRotation(-J)),this}translate(J,Z){return w6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(GZ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(Z,-$,0,$,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Z[K]!==$[K])return!1;return!0}fromArray(J,Z=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Z];return this}toArray(J=[],Z=0){let $=this.elements;return J[Z]=$[0],J[Z+1]=$[1],J[Z+2]=$[2],J[Z+3]=$[3],J[Z+4]=$[4],J[Z+5]=$[5],J[Z+6]=$[6],J[Z+7]=$[7],J[Z+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var GZ=new W0,kQ=new W0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),CQ=new W0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function bX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Q,W,H){if(this.enabled===!1||W===H||!W||!H)return Q;if(this.spaces[W].transfer==="srgb")Q.r=C8(Q.r),Q.g=C8(Q.g),Q.b=C8(Q.b);if(this.spaces[W].primaries!==this.spaces[H].primaries)Q.applyMatrix3(this.spaces[W].toXYZ),Q.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Q.r=J9(Q.r),Q.g=J9(Q.g),Q.b=J9(Q.b);return Q},workingToColorSpace:function(Q,W){return this.convert(Q,this.workingColorSpace,W)},colorSpaceToWorking:function(Q,W){return this.convert(Q,W,this.workingColorSpace)},getPrimaries:function(Q){return this.spaces[Q].primaries},getTransfer:function(Q){if(Q==="")return"linear";return this.spaces[Q].transfer},getToneMappingMode:function(Q){return this.spaces[Q].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Q,W=this.workingColorSpace){return Q.fromArray(this.spaces[W].luminanceCoefficients)},define:function(Q){Object.assign(this.spaces,Q)},_getMatrix:function(Q,W,H){return Q.copy(this.spaces[H].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(Q){return this.spaces[Q].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Q=this.workingColorSpace){return this.spaces[Q].workingColorSpaceConfig.unpackColorSpace}},Z=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Z,whitePoint:K,transfer:"linear",toXYZ:kQ,fromXYZ:CQ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Z,whitePoint:K,transfer:"srgb",toXYZ:kQ,fromXYZ:CQ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var q0=bX();function C8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function J9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var p7;class l${static getDataURL(J,Z="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(p7===void 0)p7=l9("canvas");p7.width=J.width,p7.height=J.height;let K=p7.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=p7}return $.toDataURL(Z)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=l9("canvas");Z.width=J.width,Z.height=J.height;let $=Z.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Q=K.data;for(let W=0;W<Q.length;W++)Q[W]=C8(Q[W]/255)*255;return $.putImageData(K,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let $=0;$<Z.length;$++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[$]=Math.floor(C8(Z[$]/255)*255);else Z[$]=C8(Z[$]);return{data:Z,width:J.width,height:J.height}}else return J0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var hX=0;class e9{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hX++}),this.uuid=z7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Z=this.data;if(typeof HTMLVideoElement<"u"&&Z instanceof HTMLVideoElement)J.set(Z.videoWidth,Z.videoHeight,0);else if(typeof VideoFrame<"u"&&Z instanceof VideoFrame)J.set(Z.displayWidth,Z.displayHeight,0);else if(Z!==null)J.set(Z.width||0,Z.height||0,Z.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Q;if(Array.isArray(K)){Q=[];for(let W=0,H=K.length;W<H;W++)if(K[W].isDataTexture)Q.push(EZ(K[W].image));else Q.push(EZ(K[W]))}else Q=EZ(K);$.url=Q}if(!Z)J.images[this.uuid]=$;return $}}function EZ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return l$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return J0("Texture: Unable to serialize Texture."),{}}var gX=0,FZ=new g;class Y6 extends A8{constructor(J=Y6.DEFAULT_IMAGE,Z=Y6.DEFAULT_MAPPING,$=1001,K=1001,Q=1006,W=1008,H=1023,Y=1009,X=Y6.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:gX++}),this.uuid=z7(),this.name="",this.source=new e9(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Q,this.minFilter=W,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new U1(0,0),this.repeat=new U1(1,1),this.center=new U1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(FZ).x}get height(){return this.source.getSize(FZ).y}get depth(){return this.source.getSize(FZ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Z in J){let $=J[Z];if($===void 0){J0(`Texture.setValues(): parameter '${Z}' has value of undefined.`);continue}let K=this[Z];if(K===void 0){J0(`Texture.setValues(): property '${Z}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Z]=$}}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Z)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}Y6.DEFAULT_IMAGE=null;Y6.DEFAULT_MAPPING=300;Y6.DEFAULT_ANISOTROPY=1;class j0{static{this.prototype.isVector4=!0}constructor(J=0,Z=0,$=0,K=1){this.x=J,this.y=Z,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,$,K){return this.x=J,this.y=Z,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,$=this.y,K=this.z,Q=this.w,W=J.elements;return this.x=W[0]*Z+W[4]*$+W[8]*K+W[12]*Q,this.y=W[1]*Z+W[5]*$+W[9]*K+W[13]*Q,this.z=W[2]*Z+W[6]*$+W[10]*K+W[14]*Q,this.w=W[3]*Z+W[7]*$+W[11]*K+W[15]*Q,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Z=E0(J.w,-1,1);this.w=2*Math.acos(Z);let $=Math.sqrt(1-Z*Z);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Z,$,K,Q,W=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],E=Y[1],F=Y[5],N=Y[9],O=Y[2],M=Y[6],R=Y[10];if(Math.abs(U-E)<0.01&&Math.abs(G-O)<0.01&&Math.abs(N-M)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+O)<0.1&&Math.abs(N+M)<0.1&&Math.abs(X+F+R-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let z=(X+1)/2,I=(F+1)/2,L=(R+1)/2,k=(U+E)/4,B=(G+O)/4,q=(N+M)/4;if(z>I&&z>L)if(z<0.01)$=0,K=0.707106781,Q=0.707106781;else $=Math.sqrt(z),K=k/$,Q=B/$;else if(I>L)if(I<0.01)$=0.707106781,K=0,Q=0.707106781;else K=Math.sqrt(I),$=k/K,Q=q/K;else if(L<0.01)$=0.707106781,K=0.707106781,Q=0;else Q=Math.sqrt(L),$=B/Q,K=q/Q;return this.set($,K,Q,Z),this}let D=Math.sqrt((M-N)*(M-N)+(G-O)*(G-O)+(E-U)*(E-U));if(Math.abs(D)<0.001)D=1;return this.x=(M-N)/D,this.y=(G-O)/D,this.z=(E-U)/D,this.w=Math.acos((X+F+R-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=E0(this.x,J.x,Z.x),this.y=E0(this.y,J.y,Z.y),this.z=E0(this.z,J.z,Z.z),this.w=E0(this.w,J.w,Z.w),this}clampScalar(J,Z){return this.x=E0(this.x,J,Z),this.y=E0(this.y,J,Z),this.z=E0(this.z,J,Z),this.w=E0(this.w,J,Z),this}clampLength(J,Z){let $=this.length();return this.divideScalar($||1).multiplyScalar(E0($,J,Z))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,$){return this.x=J.x+(Z.x-J.x)*$,this.y=J.y+(Z.y-J.y)*$,this.z=J.z+(Z.z-J.z)*$,this.w=J.w+(Z.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u$ extends A8{constructor(J=1,Z=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=$.depth,this.scissor=new j0(0,0,J,Z),this.scissorTest=!1,this.viewport=new j0(0,0,J,Z),this.textures=[];let K=$.count;for(let Q=0;Q<K;Q++)this.textures[Q]=new Y6({width:J,height:Z,depth:$.depth}),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Z={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Z.mapping=J.mapping;if(J.wrapS!==void 0)Z.wrapS=J.wrapS;if(J.wrapT!==void 0)Z.wrapT=J.wrapT;if(J.wrapR!==void 0)Z.wrapR=J.wrapR;if(J.magFilter!==void 0)Z.magFilter=J.magFilter;if(J.minFilter!==void 0)Z.minFilter=J.minFilter;if(J.format!==void 0)Z.format=J.format;if(J.type!==void 0)Z.type=J.type;if(J.anisotropy!==void 0)Z.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Z.colorSpace=J.colorSpace;if(J.flipY!==void 0)Z.flipY=J.flipY;if(J.generateMipmaps!==void 0)Z.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Z.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Z.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Z)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Z,$=1){if(this.width!==J||this.height!==Z||this.depth!==$){this.width=J,this.height=Z,this.depth=$;for(let Q=0,W=this.textures.length;Q<W;Q++){let H=this.textures[Q],Y=H.images?H.images[0]:H.image;if(Y.width=J,Y.height=Z,Y.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=Y.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Z,K.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Z=0,$=J.textures.length;Z<$;Z++){this.textures[Z]=J.textures[Z].clone(),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;let K=Object.assign({},J.textures[Z].image);this.textures[Z].source=new e9(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Z=J.depthTexture.clone();Z.renderTarget=null,this.depthTexture=Z}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class v6 extends u${constructor(J=1,Z=1,$={}){super(J,Z,$);this.isWebGLRenderTarget=!0}}class DJ extends Y6{constructor(J=null,Z=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class d$ extends Y6{constructor(J=null,Z=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class P0{static{this.prototype.isMatrix4=!0}constructor(J,Z,$,K,Q,W,H,Y,X,U,G,E,F,N,O,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,$,K,Q,W,H,Y,X,U,G,E,F,N,O,M)}set(J,Z,$,K,Q,W,H,Y,X,U,G,E,F,N,O,M){let R=this.elements;return R[0]=J,R[4]=Z,R[8]=$,R[12]=K,R[1]=Q,R[5]=W,R[9]=H,R[13]=Y,R[2]=X,R[6]=U,R[10]=G,R[14]=E,R[3]=F,R[7]=N,R[11]=O,R[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new P0().fromArray(this.elements)}copy(J){let Z=this.elements,$=J.elements;return Z[0]=$[0],Z[1]=$[1],Z[2]=$[2],Z[3]=$[3],Z[4]=$[4],Z[5]=$[5],Z[6]=$[6],Z[7]=$[7],Z[8]=$[8],Z[9]=$[9],Z[10]=$[10],Z[11]=$[11],Z[12]=$[12],Z[13]=$[13],Z[14]=$[14],Z[15]=$[15],this}copyPosition(J){let Z=this.elements,$=J.elements;return Z[12]=$[12],Z[13]=$[13],Z[14]=$[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,$){if(this.determinantAffine()===0)return J.set(1,0,0),Z.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Z,$){return this.set(J.x,Z.x,$.x,0,J.y,Z.y,$.y,0,J.z,Z.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Z=this.elements,$=J.elements,K=1/m7.setFromMatrixColumn(J,0).length(),Q=1/m7.setFromMatrixColumn(J,1).length(),W=1/m7.setFromMatrixColumn(J,2).length();return Z[0]=$[0]*K,Z[1]=$[1]*K,Z[2]=$[2]*K,Z[3]=0,Z[4]=$[4]*Q,Z[5]=$[5]*Q,Z[6]=$[6]*Q,Z[7]=0,Z[8]=$[8]*W,Z[9]=$[9]*W,Z[10]=$[10]*W,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,$=J.x,K=J.y,Q=J.z,W=Math.cos($),H=Math.sin($),Y=Math.cos(K),X=Math.sin(K),U=Math.cos(Q),G=Math.sin(Q);if(J.order==="XYZ"){let E=W*U,F=W*G,N=H*U,O=H*G;Z[0]=Y*U,Z[4]=-Y*G,Z[8]=X,Z[1]=F+N*X,Z[5]=E-O*X,Z[9]=-H*Y,Z[2]=O-E*X,Z[6]=N+F*X,Z[10]=W*Y}else if(J.order==="YXZ"){let E=Y*U,F=Y*G,N=X*U,O=X*G;Z[0]=E+O*H,Z[4]=N*H-F,Z[8]=W*X,Z[1]=W*G,Z[5]=W*U,Z[9]=-H,Z[2]=F*H-N,Z[6]=O+E*H,Z[10]=W*Y}else if(J.order==="ZXY"){let E=Y*U,F=Y*G,N=X*U,O=X*G;Z[0]=E-O*H,Z[4]=-W*G,Z[8]=N+F*H,Z[1]=F+N*H,Z[5]=W*U,Z[9]=O-E*H,Z[2]=-W*X,Z[6]=H,Z[10]=W*Y}else if(J.order==="ZYX"){let E=W*U,F=W*G,N=H*U,O=H*G;Z[0]=Y*U,Z[4]=N*X-F,Z[8]=E*X+O,Z[1]=Y*G,Z[5]=O*X+E,Z[9]=F*X-N,Z[2]=-X,Z[6]=H*Y,Z[10]=W*Y}else if(J.order==="YZX"){let E=W*Y,F=W*X,N=H*Y,O=H*X;Z[0]=Y*U,Z[4]=O-E*G,Z[8]=N*G+F,Z[1]=G,Z[5]=W*U,Z[9]=-H*U,Z[2]=-X*U,Z[6]=F*G+N,Z[10]=E-O*G}else if(J.order==="XZY"){let E=W*Y,F=W*X,N=H*Y,O=H*X;Z[0]=Y*U,Z[4]=-G,Z[8]=X*U,Z[1]=E*G+O,Z[5]=W*U,Z[9]=F*G-N,Z[2]=N*G-F,Z[6]=H*U,Z[10]=O*G+E}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(pX,J,mX)}lookAt(J,Z,$){let K=this.elements;if(V6.subVectors(J,Z),V6.lengthSq()===0)V6.z=1;if(V6.normalize(),c8.crossVectors($,V6),c8.lengthSq()===0){if(Math.abs($.z)===1)V6.x+=0.0001;else V6.z+=0.0001;V6.normalize(),c8.crossVectors($,V6)}return c8.normalize(),T5.crossVectors(V6,c8),K[0]=c8.x,K[4]=T5.x,K[8]=V6.x,K[1]=c8.y,K[5]=T5.y,K[9]=V6.y,K[2]=c8.z,K[6]=T5.z,K[10]=V6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let $=J.elements,K=Z.elements,Q=this.elements,W=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],G=$[5],E=$[9],F=$[13],N=$[2],O=$[6],M=$[10],R=$[14],D=$[3],z=$[7],I=$[11],L=$[15],k=K[0],B=K[4],q=K[8],V=K[12],A=K[1],j=K[5],S=K[9],v=K[13],f=K[2],T=K[6],y=K[10],s=K[14],h=K[3],n=K[7],c=K[11],i=K[15];return Q[0]=W*k+H*A+Y*f+X*h,Q[4]=W*B+H*j+Y*T+X*n,Q[8]=W*q+H*S+Y*y+X*c,Q[12]=W*V+H*v+Y*s+X*i,Q[1]=U*k+G*A+E*f+F*h,Q[5]=U*B+G*j+E*T+F*n,Q[9]=U*q+G*S+E*y+F*c,Q[13]=U*V+G*v+E*s+F*i,Q[2]=N*k+O*A+M*f+R*h,Q[6]=N*B+O*j+M*T+R*n,Q[10]=N*q+O*S+M*y+R*c,Q[14]=N*V+O*v+M*s+R*i,Q[3]=D*k+z*A+I*f+L*h,Q[7]=D*B+z*j+I*T+L*n,Q[11]=D*q+z*S+I*y+L*c,Q[15]=D*V+z*v+I*s+L*i,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],$=J[4],K=J[8],Q=J[12],W=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],E=J[10],F=J[14],N=J[3],O=J[7],M=J[11],R=J[15],D=Y*F-X*E,z=H*F-X*G,I=H*E-Y*G,L=W*F-X*U,k=W*E-Y*U,B=W*G-H*U;return Z*(O*D-M*z+R*I)-$*(N*D-M*L+R*k)+K*(N*z-O*L+R*B)-Q*(N*I-O*k+M*B)}determinantAffine(){let J=this.elements,Z=J[0],$=J[4],K=J[8],Q=J[1],W=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Z*(W*U-H*X)-$*(Q*U-H*Y)+K*(Q*X-W*Y)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Z,K[14]=$;return this}invert(){let J=this.elements,Z=J[0],$=J[1],K=J[2],Q=J[3],W=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],E=J[10],F=J[11],N=J[12],O=J[13],M=J[14],R=J[15],D=Z*H-$*W,z=Z*Y-K*W,I=Z*X-Q*W,L=$*Y-K*H,k=$*X-Q*H,B=K*X-Q*Y,q=U*O-G*N,V=U*M-E*N,A=U*R-F*N,j=G*M-E*O,S=G*R-F*O,v=E*R-F*M,f=D*v-z*S+I*j+L*A-k*V+B*q;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/f;return J[0]=(H*v-Y*S+X*j)*T,J[1]=(K*S-$*v-Q*j)*T,J[2]=(O*B-M*k+R*L)*T,J[3]=(E*k-G*B-F*L)*T,J[4]=(Y*A-W*v-X*V)*T,J[5]=(Z*v-K*A+Q*V)*T,J[6]=(M*I-N*B-R*z)*T,J[7]=(U*B-E*I+F*z)*T,J[8]=(W*S-H*A+X*q)*T,J[9]=($*A-Z*S-Q*q)*T,J[10]=(N*k-O*I+R*D)*T,J[11]=(G*I-U*k-F*D)*T,J[12]=(H*V-W*j-Y*q)*T,J[13]=(Z*j-$*V+K*q)*T,J[14]=(O*z-N*L-M*D)*T,J[15]=(U*L-G*z+E*D)*T,this}scale(J){let Z=this.elements,$=J.x,K=J.y,Q=J.z;return Z[0]*=$,Z[4]*=K,Z[8]*=Q,Z[1]*=$,Z[5]*=K,Z[9]*=Q,Z[2]*=$,Z[6]*=K,Z[10]*=Q,Z[3]*=$,Z[7]*=K,Z[11]*=Q,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,$,K))}makeTranslation(J,Z,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Z,-$,0,0,$,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(Z,0,$,0,0,1,0,0,-$,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),$=Math.sin(J);return this.set(Z,-$,0,0,$,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let $=Math.cos(Z),K=Math.sin(Z),Q=1-$,W=J.x,H=J.y,Y=J.z,X=Q*W,U=Q*H;return this.set(X*W+$,X*H-K*Y,X*Y+K*H,0,X*H+K*Y,U*H+$,U*Y-K*W,0,X*Y-K*H,U*Y+K*W,Q*Y*Y+$,0,0,0,0,1),this}makeScale(J,Z,$){return this.set(J,0,0,0,0,Z,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Z,$,K,Q,W){return this.set(1,$,Q,0,J,1,W,0,Z,K,1,0,0,0,0,1),this}compose(J,Z,$){let K=this.elements,Q=Z._x,W=Z._y,H=Z._z,Y=Z._w,X=Q+Q,U=W+W,G=H+H,E=Q*X,F=Q*U,N=Q*G,O=W*U,M=W*G,R=H*G,D=Y*X,z=Y*U,I=Y*G,L=$.x,k=$.y,B=$.z;return K[0]=(1-(O+R))*L,K[1]=(F+I)*L,K[2]=(N-z)*L,K[3]=0,K[4]=(F-I)*k,K[5]=(1-(E+R))*k,K[6]=(M+D)*k,K[7]=0,K[8]=(N+z)*B,K[9]=(M-D)*B,K[10]=(1-(E+O))*B,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Z,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Q=this.determinantAffine();if(Q===0)return $.set(1,1,1),Z.identity(),this;let W=m7.set(K[0],K[1],K[2]).length(),H=m7.set(K[4],K[5],K[6]).length(),Y=m7.set(K[8],K[9],K[10]).length();if(Q<0)W=-W;l6.copy(this);let X=1/W,U=1/H,G=1/Y;return l6.elements[0]*=X,l6.elements[1]*=X,l6.elements[2]*=X,l6.elements[4]*=U,l6.elements[5]*=U,l6.elements[6]*=U,l6.elements[8]*=G,l6.elements[9]*=G,l6.elements[10]*=G,Z.setFromRotationMatrix(l6),$.x=W,$.y=H,$.z=Y,this}makePerspective(J,Z,$,K,Q,W,H=2000,Y=!1){let X=this.elements,U=2*Q/(Z-J),G=2*Q/($-K),E=(Z+J)/(Z-J),F=($+K)/($-K),N,O;if(Y)N=Q/(W-Q),O=W*Q/(W-Q);else if(H===2000)N=-(W+Q)/(W-Q),O=-2*W*Q/(W-Q);else if(H===2001)N=-W/(W-Q),O=-W*Q/(W-Q);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=G,X[9]=F,X[13]=0,X[2]=0,X[6]=0,X[10]=N,X[14]=O,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Z,$,K,Q,W,H=2000,Y=!1){let X=this.elements,U=2/(Z-J),G=2/($-K),E=-(Z+J)/(Z-J),F=-($+K)/($-K),N,O;if(Y)N=1/(W-Q),O=W/(W-Q);else if(H===2000)N=-2/(W-Q),O=-(W+Q)/(W-Q);else if(H===2001)N=-1/(W-Q),O=-Q/(W-Q);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=G,X[9]=0,X[13]=F,X[2]=0,X[6]=0,X[10]=N,X[14]=O,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Z=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Z[K]!==$[K])return!1;return!0}fromArray(J,Z=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Z];return this}toArray(J=[],Z=0){let $=this.elements;return J[Z]=$[0],J[Z+1]=$[1],J[Z+2]=$[2],J[Z+3]=$[3],J[Z+4]=$[4],J[Z+5]=$[5],J[Z+6]=$[6],J[Z+7]=$[7],J[Z+8]=$[8],J[Z+9]=$[9],J[Z+10]=$[10],J[Z+11]=$[11],J[Z+12]=$[12],J[Z+13]=$[13],J[Z+14]=$[14],J[Z+15]=$[15],J}}var m7=new g,l6=new P0,pX=new g(0,0,0),mX=new g(1,1,1),c8=new g,T5=new g,V6=new g,_Q=new P0,PQ=new M6;class B6{constructor(J=0,Z=0,$=0,K=B6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,$,K=this._order){return this._x=J,this._y=Z,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,$=!0){let K=J.elements,Q=K[0],W=K[4],H=K[8],Y=K[1],X=K[5],U=K[9],G=K[2],E=K[6],F=K[10];switch(Z){case"XYZ":if(this._y=Math.asin(E0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,F),this._z=Math.atan2(-W,Q);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-E0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,F),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Q),this._z=0;break;case"ZXY":if(this._x=Math.asin(E0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,F),this._z=Math.atan2(-W,X);else this._y=0,this._z=Math.atan2(Y,Q);break;case"ZYX":if(this._y=Math.asin(-E0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,F),this._z=Math.atan2(Y,Q);else this._x=0,this._z=Math.atan2(-W,X);break;case"YZX":if(this._z=Math.asin(E0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Q);else this._x=0,this._y=Math.atan2(H,F);break;case"XZY":if(this._z=Math.asin(-E0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(H,Q);else this._x=Math.atan2(-U,F),this._y=0;break;default:J0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,$){return _Q.makeRotationFromQuaternion(J),this.setFromRotationMatrix(_Q,Z,$)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return PQ.setFromEuler(this),this.setFromQuaternion(PQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}B6.DEFAULT_ORDER="XYZ";class J5{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var lX=0,AQ=new g,l7=new M6,L8=new P0,w5=new g,S9=new g,uX=new g,dX=new M6,TQ=new g(1,0,0),wQ=new g(0,1,0),SQ=new g(0,0,1),jQ={type:"added"},cX={type:"removed"},u7={type:"childadded",child:null},NZ={type:"childremoved",child:null},DZ=!0,OZ=!0;class F6 extends A8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:lX++}),this.uuid=z7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=F6.DEFAULT_UP.clone();let J=new g,Z=new B6,$=new M6,K=new g(1,1,1);function Q(){$.setFromEuler(Z,!1)}function W(){Z.setFromQuaternion($,void 0,!1)}Z._onChange(Q),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new P0},normalMatrix:{value:new W0}}),this.matrix=new P0,this.matrixWorld=new P0,this.matrixAutoUpdate=DZ,this.matrixWorldAutoUpdate=OZ,this.matrixWorldNeedsUpdate=!1,this.layers=new J5,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return l7.setFromAxisAngle(J,Z),this.quaternion.multiply(l7),this}rotateOnWorldAxis(J,Z){return l7.setFromAxisAngle(J,Z),this.quaternion.premultiply(l7),this}rotateX(J){return this.rotateOnAxis(TQ,J)}rotateY(J){return this.rotateOnAxis(wQ,J)}rotateZ(J){return this.rotateOnAxis(SQ,J)}translateOnAxis(J,Z){return AQ.copy(J).applyQuaternion(this.quaternion),this.position.add(AQ.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(TQ,J)}translateY(J){return this.translateOnAxis(wQ,J)}translateZ(J){return this.translateOnAxis(SQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(L8.copy(this.matrixWorld).invert())}lookAt(J,Z,$){if(J.isVector3)w5.copy(J);else w5.set(J,Z,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),S9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)L8.lookAt(S9,w5,this.up);else L8.lookAt(w5,S9,this.up);if(this.quaternion.setFromRotationMatrix(L8),K)L8.extractRotation(K.matrixWorld),l7.setFromRotationMatrix(L8),this.quaternion.premultiply(l7.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return t1("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(jQ),u7.child=J,this.dispatchEvent(u7),u7.child=null;else t1("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(cX),NZ.child=J,this.dispatchEvent(NZ),NZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),L8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),L8.multiply(J.parent.matrixWorld);return J.applyMatrix4(L8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(jQ),u7.child=J,this.dispatchEvent(u7),u7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let $=0,K=this.children.length;$<K;$++){let W=this.children[$].getObjectByProperty(J,Z);if(W!==void 0)return W}return}getObjectsByProperty(J,Z,$=[]){if(this[J]===Z)$.push(this);let K=this.children;for(let Q=0,W=K.length;Q<W;Q++)K[Q].getObjectsByProperty(J,Z,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S9,J,uX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S9,dX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Z=this.children;for(let $=0,K=Z.length;$<K;$++)Z[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let $=0,K=Z.length;$<K;$++)Z[$].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Z,y:$,z:K}=J,Q=this.matrix.elements;Q[12]+=Z-Q[0]*Z-Q[4]*$-Q[8]*K,Q[13]+=$-Q[1]*Z-Q[5]*$-Q[9]*K,Q[14]+=K-Q[2]*Z-Q[6]*$-Q[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let $=0,K=Z.length;$<K;$++)Z[$].updateMatrixWorld(J)}updateWorldMatrix(J,Z,$=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Z===!0){let Q=this.children;for(let W=0,H=Q.length;W<H;W++)Q[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Z=J===void 0||typeof J==="string",$={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((H)=>({...H})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Q(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Q(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Q(J.shapes,G)}else Q(J.shapes,Y)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Q(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Q(J.materials,this.material[Y]));K.material=H}else K.material=Q(J.materials,this.material);if(this.children.length>0){K.children=[];for(let H=0;H<this.children.length;H++)K.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];K.animations.push(Q(J.animations,Y))}}if(Z){let H=W(J.geometries),Y=W(J.materials),X=W(J.textures),U=W(J.images),G=W(J.shapes),E=W(J.skeletons),F=W(J.animations),N=W(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(F.length>0)$.animations=F;if(N.length>0)$.nodes=N}return $.object=K,$;function W(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return w6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),DZ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){w6('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),DZ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return w6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),OZ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){w6('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),OZ=J}}F6.DEFAULT_UP=new g(0,1,0);class Q0 extends F6{constructor(){super();this.isGroup=!0,this.type="Group"}}var nX={type:"move"};class Z5{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Q0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Q0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new g,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new g;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Q0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new g,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new g,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let $ of J.hand.values())this._getHandJoint(Z,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,$){let K=null,Q=null,W=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(X&&J.hand){W=!0;for(let O of J.hand.values()){let M=Z.getJointPose(O,$),R=this._getHandJoint(X,O);if(M!==null)R.matrix.fromArray(M.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.matrixWorldNeedsUpdate=!0,R.jointRadius=M.radius;R.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],E=U.position.distanceTo(G.position),F=0.02,N=0.005;if(X.inputState.pinching&&E>F+N)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=F-N)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Q=Z.getPose(J.gripSpace,$),Q!==null){if(Y.matrix.fromArray(Q.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Q.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Q.linearVelocity);else Y.hasLinearVelocity=!1;if(Q.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Q.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(K=Z.getPose(J.targetRaySpace,$),K===null&&Q!==null)K=Q;if(K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(nX)}}}if(H!==null)H.visible=K!==null;if(Y!==null)Y.visible=Q!==null;if(X!==null)X.visible=W!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let $=new Q0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Z.jointName]=$,J.add($)}return J.joints[Z.jointName]}}var WH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},u6={h:0,s:0,l:0},H7={h:0,s:0,l:0};function RZ(J,Z,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Z-J)*6*$;if($<0.5)return Z;if($<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-$);return J}class U0{constructor(J,Z,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,$)}set(J,Z,$){if(Z===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Z,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,q0.colorSpaceToWorking(this,Z),this}setRGB(J,Z,$,K=q0.workingColorSpace){return this.r=J,this.g=Z,this.b=$,q0.colorSpaceToWorking(this,K),this}setHSL(J,Z,$,K=q0.workingColorSpace){if(J=p$(J,1),Z=E0(Z,0,1),$=E0($,0,1),Z===0)this.r=this.g=this.b=$;else{let Q=$<=0.5?$*(1+Z):$+Z-$*Z,W=2*$-Q;this.r=RZ(W,Q,J+0.3333333333333333),this.g=RZ(W,Q,J),this.b=RZ(W,Q,J-0.3333333333333333)}return q0.colorSpaceToWorking(this,K),this}setStyle(J,Z="srgb"){function $(Q){if(Q===void 0)return;if(parseFloat(Q)<1)J0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Q,W=K[1],H=K[2];switch(W){case"rgb":case"rgba":if(Q=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Q[4]),this.setRGB(Math.min(255,parseInt(Q[1],10))/255,Math.min(255,parseInt(Q[2],10))/255,Math.min(255,parseInt(Q[3],10))/255,Z);if(Q=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Q[4]),this.setRGB(Math.min(100,parseFloat(Q[1]))/100,Math.min(100,parseFloat(Q[2]))/100,Math.min(100,parseFloat(Q[3]))/100,Z);break;case"hsl":case"hsla":if(Q=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Q[4]),this.setHSL(parseFloat(Q[1])/360,parseFloat(Q[2])/100,parseFloat(Q[3])/100,Z);break;default:J0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Q=K[1],W=Q.length;if(W===3)return this.setRGB(parseInt(Q.charAt(0),16)/15,parseInt(Q.charAt(1),16)/15,parseInt(Q.charAt(2),16)/15,Z);else if(W===6)return this.setHex(parseInt(Q,16),Z);else J0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let $=WH[J.toLowerCase()];if($!==void 0)this.setHex($,Z);else J0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=C8(J.r),this.g=C8(J.g),this.b=C8(J.b),this}copyLinearToSRGB(J){return this.r=J9(J.r),this.g=J9(J.g),this.b=J9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return q0.workingToColorSpace(E6.copy(this),J),Math.round(E0(E6.r*255,0,255))*65536+Math.round(E0(E6.g*255,0,255))*256+Math.round(E0(E6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=q0.workingColorSpace){q0.workingToColorSpace(E6.copy(this),Z);let{r:$,g:K,b:Q}=E6,W=Math.max($,K,Q),H=Math.min($,K,Q),Y,X,U=(H+W)/2;if(H===W)Y=0,X=0;else{let G=W-H;switch(X=U<=0.5?G/(W+H):G/(2-W-H),W){case $:Y=(K-Q)/G+(K<Q?6:0);break;case K:Y=(Q-$)/G+2;break;case Q:Y=($-K)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Z=q0.workingColorSpace){return q0.workingToColorSpace(E6.copy(this),Z),J.r=E6.r,J.g=E6.g,J.b=E6.b,J}getStyle(J="srgb"){q0.workingToColorSpace(E6.copy(this),J);let{r:Z,g:$,b:K}=E6;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Z,$){return this.getHSL(u6),this.setHSL(u6.h+J,u6.s+Z,u6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,$){return this.r=J.r+(Z.r-J.r)*$,this.g=J.g+(Z.g-J.g)*$,this.b=J.b+(Z.b-J.b)*$,this}lerpHSL(J,Z){if(this.getHSL(u6),J.getHSL(H7),u6.s===0)u6.h=H7.h;if(H7.s===0)H7.h=u6.h;let $=g9(u6.h,H7.h,Z),K=g9(u6.s,H7.s,Z),Q=g9(u6.l,H7.l,Z);return this.setHSL($,K,Q),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,$=this.g,K=this.b,Q=J.elements;return this.r=Q[0]*Z+Q[3]*$+Q[6]*K,this.g=Q[1]*Z+Q[4]*$+Q[7]*K,this.b=Q[2]*Z+Q[5]*$+Q[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var E6=new U0;U0.NAMES=WH;class X9 extends F6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new B6,this.environmentIntensity=1,this.environmentRotation=new B6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){return super.copy(J,Z),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();return Z.object.backgroundBlurriness=this.backgroundBlurriness,Z.object.backgroundIntensity=this.backgroundIntensity,Z.object.backgroundRotation=this.backgroundRotation.toArray(),Z.object.environmentIntensity=this.environmentIntensity,Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}var d6=new g,V8=new g,qZ=new g,z8=new g,d7=new g,c7=new g,fQ=new g,MZ=new g,LZ=new g,VZ=new g,zZ=new j0,IZ=new j0,BZ=new j0;class k8{constructor(J=new g,Z=new g,$=new g){this.a=J,this.b=Z,this.c=$}static getNormal(J,Z,$,K){K.subVectors($,Z),d6.subVectors(J,Z),K.cross(d6);let Q=K.lengthSq();if(Q>0)return K.multiplyScalar(1/Math.sqrt(Q));return K.set(0,0,0)}static getBarycoord(J,Z,$,K,Q){d6.subVectors(K,Z),V8.subVectors($,Z),qZ.subVectors(J,Z);let W=d6.dot(d6),H=d6.dot(V8),Y=d6.dot(qZ),X=V8.dot(V8),U=V8.dot(qZ),G=W*X-H*H;if(G===0)return Q.set(0,0,0),null;let E=1/G,F=(X*Y-H*U)*E,N=(W*U-H*Y)*E;return Q.set(1-F-N,N,F)}static containsPoint(J,Z,$,K){if(this.getBarycoord(J,Z,$,K,z8)===null)return!1;return z8.x>=0&&z8.y>=0&&z8.x+z8.y<=1}static getInterpolation(J,Z,$,K,Q,W,H,Y){if(this.getBarycoord(J,Z,$,K,z8)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Q,z8.x),Y.addScaledVector(W,z8.y),Y.addScaledVector(H,z8.z),Y}static getInterpolatedAttribute(J,Z,$,K,Q,W){return zZ.setScalar(0),IZ.setScalar(0),BZ.setScalar(0),zZ.fromBufferAttribute(J,Z),IZ.fromBufferAttribute(J,$),BZ.fromBufferAttribute(J,K),W.setScalar(0),W.addScaledVector(zZ,Q.x),W.addScaledVector(IZ,Q.y),W.addScaledVector(BZ,Q.z),W}static isFrontFacing(J,Z,$,K){return d6.subVectors($,Z),V8.subVectors(J,Z),d6.cross(V8).dot(K)<0}set(J,Z,$){return this.a.copy(J),this.b.copy(Z),this.c.copy($),this}setFromPointsAndIndices(J,Z,$,K){return this.a.copy(J[Z]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Z,$,K){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return d6.subVectors(this.c,this.b),V8.subVectors(this.a,this.b),d6.cross(V8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return k8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return k8.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,$,K,Q){return k8.getInterpolation(J,this.a,this.b,this.c,Z,$,K,Q)}containsPoint(J){return k8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return k8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let $=this.a,K=this.b,Q=this.c,W,H;d7.subVectors(K,$),c7.subVectors(Q,$),MZ.subVectors(J,$);let Y=d7.dot(MZ),X=c7.dot(MZ);if(Y<=0&&X<=0)return Z.copy($);LZ.subVectors(J,K);let U=d7.dot(LZ),G=c7.dot(LZ);if(U>=0&&G<=U)return Z.copy(K);let E=Y*G-U*X;if(E<=0&&Y>=0&&U<=0&&Y-U>0)return W=Y/(Y-U),Z.copy($).addScaledVector(d7,W);VZ.subVectors(J,Q);let F=d7.dot(VZ),N=c7.dot(VZ);if(N>=0&&F<=N)return Z.copy(Q);let O=F*X-Y*N;if(O<=0&&X>=0&&N<=0)return H=X/(X-N),Z.copy($).addScaledVector(c7,H);let M=U*N-F*G;if(M<=0&&G-U>=0&&F-N>=0)return fQ.subVectors(Q,K),H=(G-U)/(G-U+(F-N)),Z.copy(K).addScaledVector(fQ,H);let R=1/(M+O+E);return W=O*R,H=E*R,Z.copy($).addScaledVector(d7,W).addScaledVector(c7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class T8{constructor(J=new g(1/0,1/0,1/0),Z=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,$=J.length;Z<$;Z+=3)this.expandByPoint(c6.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,$=J.count;Z<$;Z++)this.expandByPoint(c6.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,$=J.length;Z<$;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let $=c6.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Q=$.getAttribute("position");if(Z===!0&&Q!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,H=Q.count;W<H;W++){if(J.isMesh===!0)J.getVertexPosition(W,c6);else c6.fromBufferAttribute(Q,W);c6.applyMatrix4(J.matrixWorld),this.expandByPoint(c6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();S5.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();S5.copy($.boundingBox)}S5.applyMatrix4(J.matrixWorld),this.union(S5)}}let K=J.children;for(let Q=0,W=K.length;Q<W;Q++)this.expandByObject(K[Q],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,c6),c6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,$;if(J.normal.x>0)Z=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Z<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(j9),j5.subVectors(this.max,j9),n7.subVectors(J.a,j9),s7.subVectors(J.b,j9),i7.subVectors(J.c,j9),!kZ(sX,n7,s7,i7,j5))return!1;n8.subVectors(s7,n7),s8.subVectors(i7,s7),Y7.subVectors(n7,i7);let Z=[0,-n8.z,n8.y,0,-s8.z,s8.y,0,-Y7.z,Y7.y,n8.z,0,-n8.x,s8.z,0,-s8.x,Y7.z,0,-Y7.x,-n8.y,n8.x,0,-s8.y,s8.x,0,-Y7.y,Y7.x,0];if(!kZ(Z,n7,s7,i7,j5))return!1;return f5.crossVectors(n8,s8),Z=[f5.x,f5.y,f5.z],kZ(Z,n7,s7,i7,j5)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,c6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(c6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return I8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),I8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),I8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),I8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),I8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),I8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),I8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),I8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(I8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var I8=[new g,new g,new g,new g,new g,new g,new g,new g],c6=new g,S5=new T8,n7=new g,s7=new g,i7=new g,n8=new g,s8=new g,Y7=new g,j9=new g,j5=new g,f5=new g,X7=new g,sX=[1,0,0,0,1,0,0,0,1];function kZ(J,Z,$,K,Q){for(let W=0,H=J.length-3;W<=H;W+=3){X7.fromArray(J,W);let Y=Q.x*Math.abs(X7.x)+Q.y*Math.abs(X7.y)+Q.z*Math.abs(X7.z),X=Z.dot(X7),U=$.dot(X7),G=K.dot(X7);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var c0=new g,v5=new U1,iX=0;class S6 extends A8{constructor(J,Z,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iX++}),this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?m$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Z,$){J*=this.itemSize,$*=Z.itemSize;for(let K=0,Q=this.itemSize;K<Q;K++)this.array[J+K]=Z.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,$=this.count;Z<$;Z++)v5.fromBufferAttribute(this,Z),v5.applyMatrix3(J),this.setXY(Z,v5.x,v5.y);else if(this.itemSize===3)for(let Z=0,$=this.count;Z<$;Z++)c0.fromBufferAttribute(this,Z),c0.applyMatrix3(J),this.setXYZ(Z,c0.x,c0.y,c0.z);return this}applyMatrix4(J){for(let Z=0,$=this.count;Z<$;Z++)c0.fromBufferAttribute(this,Z),c0.applyMatrix4(J),this.setXYZ(Z,c0.x,c0.y,c0.z);return this}applyNormalMatrix(J){for(let Z=0,$=this.count;Z<$;Z++)c0.fromBufferAttribute(this,Z),c0.applyNormalMatrix(J),this.setXYZ(Z,c0.x,c0.y,c0.z);return this}transformDirection(J){for(let Z=0,$=this.count;Z<$;Z++)c0.fromBufferAttribute(this,Z),c0.transformDirection(J),this.setXYZ(Z,c0.x,c0.y,c0.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let $=this.array[J*this.itemSize+Z];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Z,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Z]=$,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=this._denormalize(Z);return Z}setX(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=this._denormalize(Z);return Z}setY(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=this._denormalize(Z);return Z}setZ(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=this._denormalize(Z);return Z}setW(J,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,$){if(J*=this.itemSize,this.normalized)Z=this._normalize(Z),$=this._normalize($);return this.array[J+0]=Z,this.array[J+1]=$,this}setXYZ(J,Z,$,K){if(J*=this.itemSize,this.normalized)Z=this._normalize(Z),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Z,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Z,$,K,Q){if(J*=this.itemSize,this.normalized)Z=this._normalize(Z),$=this._normalize($),K=this._normalize(K),Q=this._normalize(Q);return this.array[J+0]=Z,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Q,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Z=this._normalizationScale;return Z!==void 0?Math.max(J/Z,-1):KH(J,this.array)}_normalize(J){let Z=this._normalizationScale;return Z!==void 0?Math.round(J*Z):QH(J,this.array)}}class U9 extends S6{constructor(J,Z,$){super(new Uint16Array(J),Z,$)}}class G9 extends S6{constructor(J,Z,$){super(new Uint32Array(J),Z,$)}}class L0 extends S6{constructor(J,Z,$){super(new Float32Array(J),Z,$)}}var oX=new T8,f9=new g,CZ=new g;class I7{constructor(J=new g,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let $=this.center;if(Z!==void 0)$.copy(Z);else oX.setFromPoints(J).getCenter($);let K=0;for(let Q=0,W=J.length;Q<W;Q++)K=Math.max(K,$.distanceToSquared(J[Q]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let $=this.center.distanceToSquared(J);if(Z.copy(J),$>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;f9.subVectors(J,this.center);let Z=f9.lengthSq();if(Z>this.radius*this.radius){let $=Math.sqrt(Z),K=($-this.radius)*0.5;this.center.addScaledVector(f9,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else CZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(f9.copy(J.center).add(CZ)),this.expandByPoint(f9.copy(J.center).sub(CZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var aX=0,T6=new P0,_Z=new F6,o7=new g,z6=new T8,v9=new T8,Q8=new g,y5=new g,x5=new g;class Q6 extends A8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aX++}),this.uuid=z7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((LX(J))?G9:U9)(J,1);else this.index=J;return this}setIndirect(J,Z=0){return this.indirect=J,this.indirectOffset=Z,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,$=0){this.groups.push({start:J,count:Z,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Q=new W0().getNormalMatrix(J);$.applyNormalMatrix(Q),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return T6.makeRotationFromQuaternion(J),this.applyMatrix4(T6),this}rotateX(J){return T6.makeRotationX(J),this.applyMatrix4(T6),this}rotateY(J){return T6.makeRotationY(J),this.applyMatrix4(T6),this}rotateZ(J){return T6.makeRotationZ(J),this.applyMatrix4(T6),this}translate(J,Z,$){return T6.makeTranslation(J,Z,$),this.applyMatrix4(T6),this}scale(J,Z,$){return T6.makeScale(J,Z,$),this.applyMatrix4(T6),this}lookAt(J){return _Z.lookAt(J),_Z.updateMatrix(),this.applyMatrix4(_Z.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(o7).negate(),this.translate(o7.x,o7.y,o7.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let $=[];for(let K=0,Q=J.length;K<Q;K++){let W=J[K];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new L0($,3))}else{let $=Math.min(J.length,Z.count);for(let K=0;K<$;K++){let Q=J[K];Z.setXYZ(K,Q.x,Q.y,Q.z||0)}if(J.length>Z.count)J0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new T8;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){t1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let $=0,K=Z.length;$<K;$++){let Q=Z[$];if(z6.setFromBufferAttribute(Q),this.morphTargetsRelative)y5.addVectors(this.boundingBox.min,z6.min),x5.addVectors(this.boundingBox.max,z6.max),this.boundingBox.expandByPoint(y5),this.boundingBox.expandByPoint(x5);else this.boundingBox.expandByPoint(z6.min),this.boundingBox.expandByPoint(z6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))t1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new I7;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){t1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(J){let $=this.boundingSphere.center;if(z6.setFromBufferAttribute(J),Z)for(let Q=0,W=Z.length;Q<W;Q++){let H=Z[Q];if(v9.setFromBufferAttribute(H),this.morphTargetsRelative)y5.addVectors(z6.min,v9.min),x5.addVectors(z6.max,v9.max),z6.expandByPoint(y5),z6.expandByPoint(x5);else z6.expandByPoint(v9.min),z6.expandByPoint(v9.max)}z6.getCenter($);let K=0;for(let Q=0,W=J.count;Q<W;Q++)Q8.fromBufferAttribute(J,Q),K=Math.max(K,$.distanceToSquared(Q8));if(Z)for(let Q=0,W=Z.length;Q<W;Q++){let H=Z[Q],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(Q8.fromBufferAttribute(H,X),Y)o7.fromBufferAttribute(J,X),Q8.add(o7);K=Math.max(K,$.distanceToSquared(Q8))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))t1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){t1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Q}=Z,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new S6(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let H=[],Y=[],X=new Uint8Array($.count);for(let V=0;V<$.count;V++)H[V]=new g,Y[V]=new g;let U=new g,G=new g,E=new g,F=new U1,N=new U1,O=new U1,M=new g,R=new g;function D(V,A,j){X[V]=X[A]=X[j]=1,U.fromBufferAttribute($,V),G.fromBufferAttribute($,A),E.fromBufferAttribute($,j),F.fromBufferAttribute(Q,V),N.fromBufferAttribute(Q,A),O.fromBufferAttribute(Q,j),G.sub(U),E.sub(U),N.sub(F),O.sub(F);let S=1/(N.x*O.y-O.x*N.y);if(!isFinite(S))return;M.copy(G).multiplyScalar(O.y).addScaledVector(E,-N.y).multiplyScalar(S),R.copy(E).multiplyScalar(N.x).addScaledVector(G,-O.x).multiplyScalar(S),H[V].add(M),H[A].add(M),H[j].add(M),Y[V].add(R),Y[A].add(R),Y[j].add(R)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let V=0,A=z.length;V<A;++V){let j=z[V],S=j.start,v=j.count;for(let f=S,T=Math.min(J.count,S+v);f<T;f+=3)D(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let I=new g,L=new g,k=new g,B=new g;function q(V){k.fromBufferAttribute(K,V),B.copy(k);let A=H[V];if(I.copy(A),I.sub(k.multiplyScalar(k.dot(A))).normalize(),I.lengthSq()===0){if(Math.abs(B.x)<0.9)I.set(1,0,0);else I.set(0,1,0);I.crossVectors(B,I).normalize()}L.crossVectors(B,A);let S=L.dot(Y[V])<0?-1:1;W.setXYZW(V,I.x,I.y,I.z,S)}for(let V=0,A=$.count;V<A;++V)if(X[V])q(V);this._transformed=!0}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Z.count)$=new S6(new Float32Array(Z.count*3),3),this.setAttribute("normal",$);else for(let E=0,F=$.count;E<F;E++)$.setXYZ(E,0,0,0);let K=new g,Q=new g,W=new g,H=new g,Y=new g,X=new g,U=new g,G=new g;if(J)for(let E=0,F=J.count;E<F;E+=3){let N=J.getX(E+0),O=J.getX(E+1),M=J.getX(E+2);K.fromBufferAttribute(Z,N),Q.fromBufferAttribute(Z,O),W.fromBufferAttribute(Z,M),U.subVectors(W,Q),G.subVectors(K,Q),U.cross(G),H.fromBufferAttribute($,N),Y.fromBufferAttribute($,O),X.fromBufferAttribute($,M),H.add(U),Y.add(U),X.add(U),$.setXYZ(N,H.x,H.y,H.z),$.setXYZ(O,Y.x,Y.y,Y.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let E=0,F=Z.count;E<F;E+=3)K.fromBufferAttribute(Z,E+0),Q.fromBufferAttribute(Z,E+1),W.fromBufferAttribute(Z,E+2),U.subVectors(W,Q),G.subVectors(K,Q),U.cross(G),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,$=J.count;Z<$;Z++)Q8.fromBufferAttribute(J,Z),Q8.normalize(),J.setXYZ(Z,Q8.x,Q8.y,Q8.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:G}=H,E=new X.constructor(Y.length*U),F=0,N=0;for(let O=0,M=Y.length;O<M;O++){if(H.isInterleavedBufferAttribute)F=Y[O]*H.data.stride+H.offset;else F=Y[O]*U;for(let R=0;R<U;R++)E[N++]=X[F++]}return new S6(E,U,G)}if(this.index===null)return J0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new Q6,$=this.index.array,K=this.attributes;for(let H in K){let Y=K[H],X=J(Y,$);Z.setAttribute(H,X)}let Q=this.morphAttributes;for(let H in Q){let Y=[],X=Q[H];for(let U=0,G=X.length;U<G;U++){let E=X[U],F=J(E,$);Y.push(F)}Z.morphAttributes[H]=Y}Z.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let H=0,Y=W.length;H<Y;H++){let X=W[H];Z.addGroup(X.start,X.count,X.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let K={},Q=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,E=X.length;G<E;G++){let F=X[G];U.push(F.toJSON(J.data))}if(U.length>0)K[Y]=U,Q=!0}if(Q)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let X in K){let U=K[X];this.setAttribute(X,U.clone(Z))}let Q=J.morphAttributes;for(let X in Q){let U=[],G=Q[X];for(let E=0,F=G.length;E<F;E++)U.push(G[E].clone(Z));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let X=0,U=W.length;X<U;X++){let G=W[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var PZ=new g,rX=new g,tX=new W0;class I6{constructor(J=new g(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,$,K){return this.normal.set(J,Z,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,$){let K=PZ.subVectors($,Z).cross(rX.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z,$=!0){let K=J.delta(PZ),Q=this.normal.dot(K);if(Q===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Q;if($===!0&&(W<0||W>1))return null;return Z.copy(J.start).addScaledVector(K,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Z<0&&$>0||$<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let $=Z||tX.getNormalMatrix(J),K=this.coplanarPoint(PZ).applyMatrix4(J),Q=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Q),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var eX=0;class t8 extends A8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:eX++}),this.uuid=z7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let $=J[Z];if($===void 0){J0(`Material: parameter '${Z}' has value of undefined.`);continue}let K=this[Z];if(K===void 0){J0(`Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Z]=$}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Q)=>Q.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Q){let W=[];for(let H in Q){let Y=Q[H];delete Y.metadata,W.push(Y)}return W}if(Z){let Q=K(J.textures),W=K(J.images);if(Q.length>0)$.textures=Q;if(W.length>0)$.images=W}return $}fromJSON(J,Z){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new U0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new I6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Z[J.map]||null;if(J.matcap!==void 0)this.matcap=Z[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Z[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Z[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Z[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new U1().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Z[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Z[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Z[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Z[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Z[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Z[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Z[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Z[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Z[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Z[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Z[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Z[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Z[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Z[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new U1().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Z[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Z[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Z[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Z[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Z[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Z[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Z[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Z[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,$=null;if(Z!==null){let K=Z.length;$=Array(K);for(let Q=0;Q!==K;++Q)$[Q]=Z[Q].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var B8=new g,AZ=new g,b5=new g,h5=new g;class OJ{constructor(J=new g,Z=new g(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,B8)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let $=Z.dot(this.direction);if($<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=B8.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return B8.copy(this.origin).addScaledVector(this.direction,Z),B8.distanceToSquared(J)}distanceSqToSegment(J,Z,$,K){AZ.copy(J).add(Z).multiplyScalar(0.5),b5.copy(Z).sub(J).normalize(),h5.copy(this.origin).sub(AZ);let Q=J.distanceTo(Z)*0.5,W=-this.direction.dot(b5),H=h5.dot(this.direction),Y=-h5.dot(b5),X=h5.lengthSq(),U=Math.abs(1-W*W),G,E,F,N;if(U>0)if(G=W*Y-H,E=W*H-Y,N=Q*U,G>=0)if(E>=-N)if(E<=N){let O=1/U;G*=O,E*=O,F=G*(G+W*E+2*H)+E*(W*G+E+2*Y)+X}else E=Q,G=Math.max(0,-(W*E+H)),F=-G*G+E*(E+2*Y)+X;else E=-Q,G=Math.max(0,-(W*E+H)),F=-G*G+E*(E+2*Y)+X;else if(E<=-N)G=Math.max(0,-(-W*Q+H)),E=G>0?-Q:Math.min(Math.max(-Q,-Y),Q),F=-G*G+E*(E+2*Y)+X;else if(E<=N)G=0,E=Math.min(Math.max(-Q,-Y),Q),F=E*(E+2*Y)+X;else G=Math.max(0,-(W*Q+H)),E=G>0?Q:Math.min(Math.max(-Q,-Y),Q),F=-G*G+E*(E+2*Y)+X;else E=W>0?-Q:Q,G=Math.max(0,-(W*E+H)),F=-G*G+E*(E+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(K)K.copy(AZ).addScaledVector(b5,E);return F}intersectSphere(J,Z){if(J.radius<0)return null;B8.subVectors(J.center,this.origin);let $=B8.dot(this.direction),K=B8.dot(B8)-$*$,Q=J.radius*J.radius;if(K>Q)return null;let W=Math.sqrt(Q-K),H=$-W,Y=$+W;if(Y<0)return null;if(H<0)return this.at(Y,Z);return this.at(H,Z)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Z;return $>=0?$:null}intersectPlane(J,Z){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let $,K,Q,W,H,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(X>=0)$=(J.min.x-E.x)*X,K=(J.max.x-E.x)*X;else $=(J.max.x-E.x)*X,K=(J.min.x-E.x)*X;if(U>=0)Q=(J.min.y-E.y)*U,W=(J.max.y-E.y)*U;else Q=(J.max.y-E.y)*U,W=(J.min.y-E.y)*U;if($>W||Q>K)return null;if(Q>$||isNaN($))$=Q;if(W<K||isNaN(K))K=W;if(G>=0)H=(J.min.z-E.z)*G,Y=(J.max.z-E.z)*G;else H=(J.max.z-E.z)*G,Y=(J.min.z-E.z)*G;if($>Y||H>K)return null;if(H>$||$!==$)$=H;if(Y<K||K!==K)K=Y;if(K<0)return null;return this.at($>=0?$:K,Z)}intersectsBox(J){return this.intersectBox(J,B8)!==null}intersectTriangle(J,Z,$,K,Q){let W=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,G=J.x-W.x,E=J.y-W.y,F=J.z-W.z,N=Z.x-W.x,O=Z.y-W.y,M=Z.z-W.z,R=$.x-W.x,D=$.y-W.y,z=$.z-W.z,I=Math.abs(Y),L=Math.abs(X),k=Math.abs(U),B,q,V,A,j,S,v,f,T,y,s,h;if(I>=L&&I>=k)if(V=Y,S=G,T=N,h=R,Y>=0)B=X,q=U,A=E,j=F,v=O,f=M,y=D,s=z;else B=U,q=X,A=F,j=E,v=M,f=O,y=z,s=D;else if(L>=k)if(V=X,S=E,T=O,h=D,X>=0)B=U,q=Y,A=F,j=G,v=M,f=N,y=z,s=R;else B=Y,q=U,A=G,j=F,v=N,f=M,y=R,s=z;else if(V=U,S=F,T=M,h=z,U>=0)B=Y,q=X,A=G,j=E,v=N,f=O,y=R,s=D;else B=X,q=Y,A=E,j=G,v=O,f=N,y=D,s=R;if(V===0)return null;let n=B/V,c=q/V,i=1/V,Z1=A-n*S,q1=j-c*S,J1=v-n*T,X1=f-c*T,P1=y-n*h,L1=s-c*h,T1=P1*X1-L1*J1,V1=Z1*L1-q1*P1,H0=J1*q1-X1*Z1;if(K){if(T1<0||V1<0||H0<0)return null}else if((T1<0||V1<0||H0<0)&&(T1>0||V1>0||H0>0))return null;let n1=T1+V1+H0;if(n1===0)return null;let d1=i*(T1*S+V1*T+H0*h);if(n1>0?d1<0:d1>0)return null;return this.at(d1/n1,Q)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class w8 extends t8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new U0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new B6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var vQ=new P0,U7=new OJ,g5=new I7,yQ=new g,p5=new g,m5=new g,l5=new g,xQ=new g,bQ=new g,hQ=new g,u5=new U1,d5=new U1,c5=new U1,TZ=new j0,n5=new j0,gQ=new g,s5=new g;class m0 extends F6{constructor(J=new Q6,Z=new w8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,$=Object.keys(Z);if($.length>0){let K=Z[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Q=0,W=K.length;Q<W;Q++){let H=K[Q].name||String(Q);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Q}}}}getVertexPosition(J,Z){return this.getVertexAttribute("position",J,Z)}getVertexAttribute(J,Z,$){let K=this.geometry,Q=K.attributes[J],W=K.morphAttributes[J],H=K.morphTargetsRelative;$.fromBufferAttribute(Q,Z);let Y=this.morphTargetInfluences;if(W&&Y){n5.setScalar(0);for(let X=0,U=W.length;X<U;X++){let G=Y[X];if(G===0)continue;if(TZ.fromBufferAttribute(W[X],Z),H)n5.addScaledVector(TZ,G);else n5.addScaledVector(TZ.sub($),G)}$.add(n5)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Z){let $=this.geometry,K=this.material,Q=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(g5.copy($.boundingSphere),g5.applyMatrix4(Q),U7.copy(J.ray).recast(J.near),g5.containsPoint(U7.origin)===!1){if(U7.intersectSphere(g5,yQ)===null)return;if(U7.origin.distanceToSquared(yQ)>(J.far-J.near)**2)return}if(vQ.copy(Q).invert(),U7.copy(J.ray).applyMatrix4(vQ),$.boundingBox!==null){if(U7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Z,U7)}_computeIntersections(J,Z,$){let K,Q=this.geometry,W=this.material,H=Q.index,Y=Q.attributes.position,X=Q.attributes.uv,U=Q.attributes.uv1,G=Q.attributes.normal,E=Q.groups,F=Q.drawRange;if(H!==null)if(Array.isArray(W))for(let N=0,O=E.length;N<O;N++){let M=E[N],R=W[M.materialIndex],D=Math.max(M.start,F.start),z=Math.min(H.count,Math.min(M.start+M.count,F.start+F.count));for(let I=D,L=z;I<L;I+=3){let k=H.getX(I),B=H.getX(I+1),q=H.getX(I+2);if(K=i5(this,R,J,$,X,U,G,k,B,q),K)K.faceIndex=Math.floor(I/3),K.face.materialIndex=M.materialIndex,Z.push(K)}}else{let N=Math.max(0,F.start),O=Math.min(H.count,F.start+F.count);for(let M=N,R=O;M<R;M+=3){let D=H.getX(M),z=H.getX(M+1),I=H.getX(M+2);if(K=i5(this,W,J,$,X,U,G,D,z,I),K)K.faceIndex=Math.floor(M/3),Z.push(K)}}else if(Y!==void 0)if(Array.isArray(W))for(let N=0,O=E.length;N<O;N++){let M=E[N],R=W[M.materialIndex],D=Math.max(M.start,F.start),z=Math.min(Y.count,Math.min(M.start+M.count,F.start+F.count));for(let I=D,L=z;I<L;I+=3){let k=I,B=I+1,q=I+2;if(K=i5(this,R,J,$,X,U,G,k,B,q),K)K.faceIndex=Math.floor(I/3),K.face.materialIndex=M.materialIndex,Z.push(K)}}else{let N=Math.max(0,F.start),O=Math.min(Y.count,F.start+F.count);for(let M=N,R=O;M<R;M+=3){let D=M,z=M+1,I=M+2;if(K=i5(this,W,J,$,X,U,G,D,z,I),K)K.faceIndex=Math.floor(M/3),Z.push(K)}}}}function JU(J,Z,$,K,Q,W,H,Y){let X;if(Z.side===1)X=K.intersectTriangle(H,W,Q,!0,Y);else X=K.intersectTriangle(Q,W,H,Z.side===0,Y);if(X===null)return null;s5.copy(Y),s5.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(s5);if(U<$.near||U>$.far)return null;return{distance:U,point:s5.clone(),object:J}}function i5(J,Z,$,K,Q,W,H,Y,X,U){J.getVertexAttribute("position",Y,p5),J.getVertexAttribute("position",X,m5),J.getVertexAttribute("position",U,l5);let G=JU(J,Z,$,K,p5,m5,l5,gQ);if(G){let E=new g;if(k8.getBarycoord(gQ,p5,m5,l5,E),Q)J.getVertexAttribute("uv",Y,u5),J.getVertexAttribute("uv",X,d5),J.getVertexAttribute("uv",U,c5),G.uv=new U1().addScaledVector(u5,E.x).addScaledVector(d5,E.y).addScaledVector(c5,E.z);if(W)J.getVertexAttribute("uv1",Y,u5),J.getVertexAttribute("uv1",X,d5),J.getVertexAttribute("uv1",U,c5),G.uv1=new U1().addScaledVector(u5,E.x).addScaledVector(d5,E.y).addScaledVector(c5,E.z);if(H){if(J.getVertexAttribute("normal",Y,xQ),J.getVertexAttribute("normal",X,bQ),J.getVertexAttribute("normal",U,hQ),G.normal=new g().addScaledVector(xQ,E.x).addScaledVector(bQ,E.y).addScaledVector(hQ,E.z),G.normal.dot(K.direction)>0)G.normal.multiplyScalar(-1)}let F={a:Y,b:X,c:U,normal:new g,materialIndex:0};k8.getNormal(p5,m5,l5,F.normal),G.face=F,G.barycoord=E}return G}class RJ extends Y6{constructor(J=null,Z=1,$=1,K,Q,W,H,Y,X=1003,U=1003,G,E){super(null,W,H,Y,X,U,K,Q,G,E);this.isDataTexture=!0,this.image={data:J,width:Z,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class u9 extends S6{constructor(J,Z,$,K=1){super(J,Z,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var a7=new P0,pQ=new P0,o5=[],mQ=new T8,ZU=new P0,y9=new m0,x9=new I7;class qJ extends m0{constructor(J,Z,$){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new u9(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,ZU)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new T8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Z;$++)this.getMatrixAt($,a7),mQ.copy(J.boundingBox).applyMatrix4(a7),this.boundingBox.union(mQ)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new I7;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Z;$++)this.getMatrixAt($,a7),x9.copy(J.boundingSphere).applyMatrix4(a7),this.boundingSphere.union(x9)}copy(J,Z){return super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Z){if(this.instanceColor===null)return Z.setRGB(1,1,1);else return Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){return Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let $=Z.morphTargetInfluences,K=this.morphTexture.source.data.data,Q=$.length+1,W=J*Q+1;for(let H=0;H<$.length;H++)$[H]=K[W+H]}raycast(J,Z){let $=this.matrixWorld,K=this.count;if(y9.geometry=this.geometry,y9.material=this.material,y9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(x9.copy(this.boundingSphere),x9.applyMatrix4($),J.ray.intersectsSphere(x9)===!1)return;for(let Q=0;Q<K;Q++){this.getMatrixAt(Q,a7),pQ.multiplyMatrices($,a7),y9.matrixWorld=pQ,y9.raycast(J,o5);for(let W=0,H=o5.length;W<H;W++){let Y=o5[W];Y.instanceId=Q,Y.object=this,Z.push(Y)}o5.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new u9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Z.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Z){return Z.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Z){let $=Z.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new RJ(new Float32Array(K*this.count),K,this.count,1028,1015);let Q=this.morphTexture.source.data.data,W=0;for(let X=0;X<$.length;X++)W+=$[X];let H=this.geometry.morphTargetsRelative?1:1-W,Y=K*J;return Q[Y]=H,Q.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var G7=new I7,$U=new U1(0.5,0.5),a5=new g;class F7{constructor(J=new I6,Z=new I6,$=new I6,K=new I6,Q=new I6,W=new I6){this.planes=[J,Z,$,K,Q,W]}set(J,Z,$,K,Q,W){let H=this.planes;return H[0].copy(J),H[1].copy(Z),H[2].copy($),H[3].copy(K),H[4].copy(Q),H[5].copy(W),this}copy(J){let Z=this.planes;for(let $=0;$<6;$++)Z[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Z=2000,$=!1){let K=this.planes,Q=J.elements,W=Q[0],H=Q[1],Y=Q[2],X=Q[3],U=Q[4],G=Q[5],E=Q[6],F=Q[7],N=Q[8],O=Q[9],M=Q[10],R=Q[11],D=Q[12],z=Q[13],I=Q[14],L=Q[15];if(K[0].setComponents(X-W,F-U,R-N,L-D).normalize(),K[1].setComponents(X+W,F+U,R+N,L+D).normalize(),K[2].setComponents(X+H,F+G,R+O,L+z).normalize(),K[3].setComponents(X-H,F-G,R-O,L-z).normalize(),$)K[4].setComponents(Y,E,M,I).normalize(),K[5].setComponents(X-Y,F-E,R-M,L-I).normalize();else if(K[4].setComponents(X-Y,F-E,R-M,L-I).normalize(),Z===2000)K[5].setComponents(X+Y,F+E,R+M,L+I).normalize();else if(Z===2001)K[5].setComponents(Y,E,M,I).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();G7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();G7.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(G7)}intersectsSprite(J){G7.center.set(0,0,0);let Z=$U.distanceTo(J.center);return G7.radius=0.7071067811865476+Z,G7.applyMatrix4(J.matrixWorld),this.intersectsSphere(G7)}intersectsSphere(J){let Z=this.planes,$=J.center,K=-J.radius;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let $=0;$<6;$++){let K=Z[$];if(a5.x=K.normal.x>0?J.max.x:J.min.x,a5.y=K.normal.y>0?J.max.y:J.min.y,a5.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(a5)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let $=0;$<6;$++)if(Z[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var lQ=new P0;class MJ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Z=J.cameras,$=this._frustums;for(let K=0;K<Z.length;K++){let Q=Z[K];if(lQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),$[K]===void 0)$[K]=new F7;$[K].setFromProjectionMatrix(lQ,Q.coordinateSystem,Q.reversedDepth)}return this._count=Z.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Z=this._frustums;for(let $=0;$<this._count;$++)if(Z[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Z=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Z[K]===void 0)Z[K]=new F7;Z[K].copy($[K])}return this._count=J._count,this}clone(){return new MJ().copy(this)}}class LJ extends Y6{constructor(J=[],Z=301,$,K,Q,W,H,Y,X,U){super(J,Z,$,K,Q,W,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class VJ extends Y6{constructor(J,Z,$,K,Q,W,H,Y,X){super(J,Z,$,K,Q,W,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class e8 extends Y6{constructor(J,Z,$=1014,K,Q,W,H=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Z,depth:G};super(E,K,Q,W,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new e9(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);return Z.compareFunction=this.compareFunction,Z}}class zJ extends e8{constructor(J,Z=1014,$=301,K,Q,W=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Z,$,K,Q,W,H,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class IJ extends Y6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class y6 extends Q6{constructor(J=1,Z=1,$=1,K=1,Q=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:$,widthSegments:K,heightSegments:Q,depthSegments:W};let H=this;K=Math.floor(K),Q=Math.floor(Q),W=Math.floor(W);let Y=[],X=[],U=[],G=[],E=0,F=0;N("z","y","x",-1,-1,$,Z,J,W,Q,0),N("z","y","x",1,-1,$,Z,-J,W,Q,1),N("x","z","y",1,1,J,$,Z,K,W,2),N("x","z","y",1,-1,J,$,-Z,K,W,3),N("x","y","z",1,-1,J,Z,$,K,Q,4),N("x","y","z",-1,-1,J,Z,-$,K,Q,5),this.setIndex(Y),this.setAttribute("position",new L0(X,3)),this.setAttribute("normal",new L0(U,3)),this.setAttribute("uv",new L0(G,2));function N(O,M,R,D,z,I,L,k,B,q,V){let A=I/B,j=L/q,S=I/2,v=L/2,f=k/2,T=B+1,y=q+1,s=0,h=0,n=new g;for(let c=0;c<y;c++){let i=c*j-v;for(let Z1=0;Z1<T;Z1++){let q1=Z1*A-S;n[O]=q1*D,n[M]=i*z,n[R]=f,X.push(n.x,n.y,n.z),n[O]=0,n[M]=0,n[R]=k>0?1:-1,U.push(n.x,n.y,n.z),G.push(Z1/B),G.push(1-c/q),s+=1}}for(let c=0;c<q;c++)for(let i=0;i<B;i++){let Z1=E+i+T*c,q1=E+i+T*(c+1),J1=E+(i+1)+T*(c+1),X1=E+(i+1)+T*c;Y.push(Z1,q1,X1),Y.push(q1,J1,X1),h+=6}H.addGroup(F,h,V),F+=h,E+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y6(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class B7 extends Q6{constructor(J=1,Z=1,$=4,K=8,Q=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Z,capSegments:$,radialSegments:K,heightSegments:Q},Z=Math.max(0,Z),$=Math.max(1,Math.floor($)),K=Math.max(3,Math.floor(K)),Q=Math.max(1,Math.floor(Q));let W=[],H=[],Y=[],X=[],U=Z/2,G=Math.PI/2*J,E=Z,F=2*G+E,N=$*2+Q,O=K+1,M=new g,R=new g;for(let D=0;D<=N;D++){let z=0,I=0,L=0,k=0;if(D<=$){let V=D/$,A=V*Math.PI/2;I=-U-J*Math.cos(A),L=J*Math.sin(A),k=-J*Math.cos(A),z=V*G}else if(D<=$+Q){let V=(D-$)/Q;I=-U+V*Z,L=J,k=0,z=G+V*E}else{let V=(D-$-Q)/$,A=V*Math.PI/2;I=U+J*Math.sin(A),L=J*Math.cos(A),k=J*Math.sin(A),z=G+E+V*G}let B=Math.max(0,Math.min(1,z/F)),q=0;if(D===0)q=-0.5/K;else if(D===N)q=0.5/K;for(let V=0;V<=K;V++){let A=V/K,j=A*Math.PI*2,S=Math.sin(j),v=Math.cos(j);R.x=-L*v,R.y=I,R.z=L*S,H.push(R.x,R.y,R.z),M.set(-L*v,k,L*S),M.normalize(),Y.push(M.x,M.y,M.z),X.push(A+q,B)}if(D>0){let V=(D-1)*O;for(let A=0;A<K;A++){let j=V+A,S=V+A+1,v=D*O+A,f=D*O+A+1;W.push(j,S,v),W.push(S,f,v)}}}this.setIndex(W),this.setAttribute("position",new L0(H,3)),this.setAttribute("normal",new L0(Y,3)),this.setAttribute("uv",new L0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B7(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class E9 extends Q6{constructor(J=1,Z=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:$,thetaLength:K},Z=Math.max(3,Z);let Q=[],W=[],H=[],Y=[],X=new g,U=new U1;W.push(0,0,0),H.push(0,0,1),Y.push(0.5,0.5);for(let G=0,E=3;G<=Z;G++,E+=3){let F=$+G/Z*K;X.x=J*Math.cos(F),X.y=J*Math.sin(F),W.push(X.x,X.y,X.z),H.push(0,0,1),U.x=(W[E]/J+1)/2,U.y=(W[E+1]/J+1)/2,Y.push(U.x,U.y)}for(let G=1;G<=Z;G++)Q.push(G,G+1,0);this.setIndex(Q),this.setAttribute("position",new L0(W,3)),this.setAttribute("normal",new L0(H,3)),this.setAttribute("uv",new L0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class r0 extends Q6{constructor(J=1,Z=1,$=1,K=32,Q=1,W=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:$,radialSegments:K,heightSegments:Q,openEnded:W,thetaStart:H,thetaLength:Y};let X=this;K=Math.floor(K),Q=Math.floor(Q);let U=[],G=[],E=[],F=[],N=0,O=[],M=$/2,R=0;if(D(),W===!1){if(J>0)z(!0);if(Z>0)z(!1)}this.setIndex(U),this.setAttribute("position",new L0(G,3)),this.setAttribute("normal",new L0(E,3)),this.setAttribute("uv",new L0(F,2));function D(){let I=new g,L=new g,k=0,B=(Z-J)/$;for(let q=0;q<=Q;q++){let V=[],A=q/Q,j=A*(Z-J)+J;for(let S=0;S<=K;S++){let v=S/K,f=v*Y+H,T=Math.sin(f),y=Math.cos(f);L.x=j*T,L.y=-A*$+M,L.z=j*y,G.push(L.x,L.y,L.z),I.set(T,B,y).normalize(),E.push(I.x,I.y,I.z),F.push(v,1-A),V.push(N++)}O.push(V)}for(let q=0;q<K;q++)for(let V=0;V<Q;V++){let A=O[V][q],j=O[V+1][q],S=O[V+1][q+1],v=O[V][q+1];if(J>0||V!==0)U.push(A,j,v),k+=3;if(Z>0||V!==Q-1)U.push(j,S,v),k+=3}X.addGroup(R,k,0),R+=k}function z(I){let L=N,k=new U1,B=new g,q=0,V=I===!0?J:Z,A=I===!0?1:-1;for(let S=1;S<=K;S++)G.push(0,M*A,0),E.push(0,A,0),F.push(0.5,0.5),N++;let j=N;for(let S=0;S<=K;S++){let f=S/K*Y+H,T=Math.cos(f),y=Math.sin(f);B.x=V*y,B.y=M*A,B.z=V*T,G.push(B.x,B.y,B.z),E.push(0,A,0),k.x=T*0.5+0.5,k.y=y*0.5*A+0.5,F.push(k.x,k.y),N++}for(let S=0;S<K;S++){let v=L+S,f=j+S;if(I===!0)U.push(f,f+1,v);else U.push(f+1,f,v);q+=3}X.addGroup(R,q,I===!0?1:2),R+=q}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class S8 extends r0{constructor(J=1,Z=1,$=32,K=1,Q=!1,W=0,H=Math.PI*2){super(0,J,Z,$,K,Q,W,H);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:$,heightSegments:K,openEnded:Q,thetaStart:W,thetaLength:H}}static fromJSON(J){return new S8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class x6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){J0("Curve: .getPoint() not implemented.")}getPointAt(J,Z){let $=this.getUtoTmapping(J);return this.getPoint($,Z)}getPoints(J=5){let Z=[];for(let $=0;$<=J;$++)Z.push(this.getPoint($/J));return Z}getSpacedPoints(J=5){let Z=[];for(let $=0;$<=J;$++)Z.push(this.getPointAt($/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],$,K=this.getPoint(0),Q=0;Z.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),Q+=$.distanceTo(K),Z.push(Q),K=$;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z=null){let $=this.getLengths(),K=0,Q=$.length,W;if(Z)W=Z;else W=J*$[Q-1];let H=0,Y=Q-1,X;while(H<=Y)if(K=Math.floor(H+(Y-H)/2),X=$[K]-W,X<0)H=K+1;else if(X>0)Y=K-1;else{Y=K;break}if(K=Y,$[K]===W)return K/(Q-1);let U=$[K],E=$[K+1]-U,F=(W-U)/E;return(K+F)/(Q-1)}getTangent(J,Z){let K=J-0.0001,Q=J+0.0001;if(K<0)K=0;if(Q>1)Q=1;let W=this.getPoint(K),H=this.getPoint(Q),Y=Z||(W.isVector2?new U1:new g);return Y.copy(H).sub(W).normalize(),Y}getTangentAt(J,Z){let $=this.getUtoTmapping(J);return this.getTangent($,Z)}computeFrenetFrames(J,Z=!1){let $=new g,K=[],Q=[],W=[],H=new g,Y=new P0;for(let F=0;F<=J;F++){let N=F/J;K[F]=this.getTangentAt(N,new g)}Q[0]=new g,W[0]=new g;let X=Number.MAX_VALUE,U=Math.abs(K[0].x),G=Math.abs(K[0].y),E=Math.abs(K[0].z);if(U<=X)X=U,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(E<=X)$.set(0,0,1);H.crossVectors(K[0],$).normalize(),Q[0].crossVectors(K[0],H),W[0].crossVectors(K[0],Q[0]);for(let F=1;F<=J;F++){if(Q[F]=Q[F-1].clone(),W[F]=W[F-1].clone(),H.crossVectors(K[F-1],K[F]),H.length()>Number.EPSILON){H.normalize();let N=Math.acos(E0(K[F-1].dot(K[F]),-1,1));Q[F].applyMatrix4(Y.makeRotationAxis(H,N))}W[F].crossVectors(K[F],Q[F])}if(Z===!0){let F=Math.acos(E0(Q[0].dot(Q[J]),-1,1));if(F/=J,K[0].dot(H.crossVectors(Q[0],Q[J]))>0)F=-F;for(let N=1;N<=J;N++)Q[N].applyMatrix4(Y.makeRotationAxis(K[N],F*N)),W[N].crossVectors(K[N],Q[N])}return{tangents:K,normals:Q,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class $5 extends x6{constructor(J=0,Z=0,$=1,K=1,Q=0,W=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=$,this.yRadius=K,this.aStartAngle=Q,this.aEndAngle=W,this.aClockwise=H,this.aRotation=Y}getPoint(J,Z=new U1){let $=Z,K=Math.PI*2,Q=this.aEndAngle-this.aStartAngle,W=Math.abs(Q)<Number.EPSILON;while(Q<0)Q+=K;while(Q>K)Q-=K;if(Q<Number.EPSILON)if(W)Q=0;else Q=K;if(this.aClockwise===!0&&!W)if(Q===K)Q=-K;else Q=Q-K;let H=this.aStartAngle+J*Q,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=Y-this.aX,F=X-this.aY;Y=E*U-F*G+this.aX,X=E*G+F*U+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class c$ extends $5{constructor(J,Z,$,K,Q,W){super(J,Z,$,$,K,Q,W);this.isArcCurve=!0,this.type="ArcCurve"}}function n$(){let J=0,Z=0,$=0,K=0;function Q(W,H,Y,X){J=W,Z=Y,$=-3*W+3*H-2*Y-X,K=2*W-2*H+Y+X}return{initCatmullRom:function(W,H,Y,X,U){Q(H,Y,U*(Y-W),U*(X-H))},initNonuniformCatmullRom:function(W,H,Y,X,U,G,E){let F=(H-W)/U-(Y-W)/(U+G)+(Y-H)/G,N=(Y-H)/G-(X-H)/(G+E)+(X-Y)/E;F*=G,N*=G,Q(H,Y,F,N)},calc:function(W){let H=W*W,Y=H*W;return J+Z*W+$*H+K*Y}}}var uQ=new g,dQ=new g,wZ=new n$,SZ=new n$,jZ=new n$;class F9 extends x6{constructor(J=[],Z=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=$,this.tension=K}getPoint(J,Z=new g){let $=Z,K=this.points,Q=K.length,W=(Q-(this.closed?0:1))*J,H=Math.floor(W),Y=W-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Q)+1)*Q;else if(Y===0&&H===Q-1)H=Q-2,Y=1;let X,U;if(this.closed||H>0)X=K[(H-1)%Q];else dQ.subVectors(K[0],K[1]).add(K[0]),X=dQ;let G=K[H%Q],E=K[(H+1)%Q];if(this.closed||H+2<Q)U=K[(H+2)%Q];else uQ.subVectors(K[Q-1],K[Q-2]).add(K[Q-1]),U=uQ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,N=Math.pow(X.distanceToSquared(G),F),O=Math.pow(G.distanceToSquared(E),F),M=Math.pow(E.distanceToSquared(U),F);if(O<0.0001)O=1;if(N<0.0001)N=O;if(M<0.0001)M=O;wZ.initNonuniformCatmullRom(X.x,G.x,E.x,U.x,N,O,M),SZ.initNonuniformCatmullRom(X.y,G.y,E.y,U.y,N,O,M),jZ.initNonuniformCatmullRom(X.z,G.z,E.z,U.z,N,O,M)}else if(this.curveType==="catmullrom")wZ.initCatmullRom(X.x,G.x,E.x,U.x,this.tension),SZ.initCatmullRom(X.y,G.y,E.y,U.y,this.tension),jZ.initCatmullRom(X.z,G.z,E.z,U.z,this.tension);return $.set(wZ.calc(Y),SZ.calc(Y),jZ.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,$=this.points.length;Z<$;Z++){let K=this.points[Z];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(new g().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function cQ(J,Z,$,K,Q){let W=(K-Z)*0.5,H=(Q-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*K+W+H)*X+(-3*$+3*K-2*W-H)*Y+W*J+$}function KU(J,Z){let $=1-J;return $*$*Z}function QU(J,Z){return 2*(1-J)*J*Z}function WU(J,Z){return J*J*Z}function p9(J,Z,$,K){return KU(J,Z)+QU(J,$)+WU(J,K)}function HU(J,Z){let $=1-J;return $*$*$*Z}function YU(J,Z){let $=1-J;return 3*$*$*J*Z}function XU(J,Z){return 3*(1-J)*J*J*Z}function UU(J,Z){return J*J*J*Z}function m9(J,Z,$,K,Q){return HU(J,Z)+YU(J,$)+XU(J,K)+UU(J,Q)}class BJ extends x6{constructor(J=new U1,Z=new U1,$=new U1,K=new U1){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=$,this.v3=K}getPoint(J,Z=new U1){let $=Z,K=this.v0,Q=this.v1,W=this.v2,H=this.v3;return $.set(m9(J,K.x,Q.x,W.x,H.x),m9(J,K.y,Q.y,W.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class s$ extends x6{constructor(J=new g,Z=new g,$=new g,K=new g){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=$,this.v3=K}getPoint(J,Z=new g){let $=Z,K=this.v0,Q=this.v1,W=this.v2,H=this.v3;return $.set(m9(J,K.x,Q.x,W.x,H.x),m9(J,K.y,Q.y,W.y,H.y),m9(J,K.z,Q.z,W.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class kJ extends x6{constructor(J=new U1,Z=new U1){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new U1){let $=Z;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new U1){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class i$ extends x6{constructor(J=new g,Z=new g){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new g){let $=Z;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new g){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class CJ extends x6{constructor(J=new U1,Z=new U1,$=new U1){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=$}getPoint(J,Z=new U1){let $=Z,K=this.v0,Q=this.v1,W=this.v2;return $.set(p9(J,K.x,Q.x,W.x),p9(J,K.y,Q.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class _J extends x6{constructor(J=new g,Z=new g,$=new g){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=$}getPoint(J,Z=new g){let $=Z,K=this.v0,Q=this.v1,W=this.v2;return $.set(p9(J,K.x,Q.x,W.x),p9(J,K.y,Q.y,W.y),p9(J,K.z,Q.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class PJ extends x6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new U1){let $=Z,K=this.points,Q=(K.length-1)*J,W=Math.floor(Q),H=Q-W,Y=K[W===0?W:W-1],X=K[W],U=K[W>K.length-2?K.length-1:W+1],G=K[W>K.length-3?K.length-1:W+2];return $.set(cQ(H,Y.x,X.x,U.x,G.x),cQ(H,Y.y,X.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,$=this.points.length;Z<$;Z++){let K=this.points[Z];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,$=J.points.length;Z<$;Z++){let K=J.points[Z];this.points.push(new U1().fromArray(K))}return this}}var KJ=Object.freeze({__proto__:null,ArcCurve:c$,CatmullRomCurve3:F9,CubicBezierCurve:BJ,CubicBezierCurve3:s$,EllipseCurve:$5,LineCurve:kJ,LineCurve3:i$,QuadraticBezierCurve:CJ,QuadraticBezierCurve3:_J,SplineCurve:PJ});class o$ extends x6{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new KJ[$](Z,J))}return this}getPoint(J,Z){let $=J*this.getLength(),K=this.getCurveLengths(),Q=0;while(Q<K.length){if(K[Q]>=$){let W=K[Q]-$,H=this.curves[Q],Y=H.getLength(),X=Y===0?0:1-W/Y;return H.getPointAt(X,Z)}Q++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let $=0,K=this.curves.length;$<K;$++)Z+=this.curves[$].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let $=0;$<=J;$++)Z.push(this.getPoint($/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],$;for(let K=0,Q=this.curves;K<Q.length;K++){let W=Q[K],H=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,Y=W.getPoints(H);for(let X=0;X<Y.length;X++){let U=Y[X];if($&&$.equals(U))continue;Z.push(U),$=U}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,$=J.curves.length;Z<$;Z++){let K=J.curves[Z];this.curves.push(K.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,$=this.curves.length;Z<$;Z++){let K=this.curves[Z];J.curves.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,$=J.curves.length;Z<$;Z++){let K=J.curves[Z];this.curves.push(new KJ[K.type]().fromJSON(K))}return this.cacheLengths=null,this}}class o8 extends o${constructor(J){super();if(this.type="Path",this.currentPoint=new U1,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,$=J.length;Z<$;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let $=new kJ(this.currentPoint.clone(),new U1(J,Z));return this.curves.push($),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,$,K){let Q=new CJ(this.currentPoint.clone(),new U1(J,Z),new U1($,K));return this.curves.push(Q),this.currentPoint.set($,K),this}bezierCurveTo(J,Z,$,K,Q,W){let H=new BJ(this.currentPoint.clone(),new U1(J,Z),new U1($,K),new U1(Q,W));return this.curves.push(H),this.currentPoint.set(Q,W),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),$=new PJ(Z);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,$,K,Q,W){let H=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+H,Z+Y,$,K,Q,W),this}absarc(J,Z,$,K,Q,W){return this.absellipse(J,Z,$,$,K,Q,W),this}ellipse(J,Z,$,K,Q,W,H,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Z+U,$,K,Q,W,H,Y),this}absellipse(J,Z,$,K,Q,W,H,Y){let X=new $5(J,Z,$,K,Q,W,H,Y);if(this.curves.length>0){let G=X.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class k7 extends o8{constructor(J){super(J);this.uuid=z7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let $=0,K=this.holes.length;$<K;$++)Z[$]=this.holes[$].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,$=J.holes.length;Z<$;Z++){let K=J.holes[Z];this.holes.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,$=this.holes.length;Z<$;Z++){let K=this.holes[Z];J.holes.push(K.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,$=J.holes.length;Z<$;Z++){let K=J.holes[Z];this.holes.push(new o8().fromJSON(K))}return this}}function GU(J,Z,$=2){let K=Z&&Z.length,Q=K?Z[0]*$:J.length,W=HH(J,0,Q,$,!0),H=[];if(!W||W.next===W.prev)return H;let Y,X,U;if(K)W=OU(J,Z,W,$);if(J.length>80*$){Y=J[0],X=J[1];let G=Y,E=X;for(let F=$;F<Q;F+=$){let N=J[F],O=J[F+1];if(N<Y)Y=N;if(O<X)X=O;if(N>G)G=N;if(O>E)E=O}U=Math.max(G-Y,E-X),U=U!==0?32767/U:0}return d9(W,H,$,Y,X,U,0),H}function HH(J,Z,$,K,Q){let W;if(Q===_U(J,Z,$,K)>0)for(let H=Z;H<$;H+=K)W=nQ(H/K|0,J[H],J[H+1],W);else for(let H=$-K;H>=Z;H-=K)W=nQ(H/K|0,J[H],J[H+1],W);if(W&&K9(W,W.next))n9(W),W=W.next;return W}function N7(J,Z){if(!J)return J;if(!Z)Z=J;let $=J,K;do if(K=!1,!$.steiner&&(K9($,$.next)||h0($.prev,$,$.next)===0)){if(n9($),$=Z=$.prev,$===$.next)break;K=!0}else $=$.next;while(K||$!==Z);return Z}function d9(J,Z,$,K,Q,W,H){if(!J)return;if(!H&&W)VU(J,K,Q,W);let Y=J;while(J.prev!==J.next){let{prev:X,next:U}=J;if(W?FU(J,K,Q,W):EU(J)){Z.push(X.i,J.i,U.i),n9(J),J=U.next,Y=U.next;continue}if(J=U,J===Y){if(!H)d9(N7(J),Z,$,K,Q,W,1);else if(H===1)J=NU(N7(J),Z),d9(J,Z,$,K,Q,W,2);else if(H===2)DU(J,Z,$,K,Q,W);break}}}function EU(J){let Z=J.prev,$=J,K=J.next;if(h0(Z,$,K)>=0)return!1;let Q=Z.x,W=$.x,H=K.x,Y=Z.y,X=$.y,U=K.y,G=Math.min(Q,W,H),E=Math.min(Y,X,U),F=Math.max(Q,W,H),N=Math.max(Y,X,U),O=K.next;while(O!==Z){if(O.x>=G&&O.x<=F&&O.y>=E&&O.y<=N&&b9(Q,Y,W,X,H,U,O.x,O.y)&&h0(O.prev,O,O.next)>=0)return!1;O=O.next}return!0}function FU(J,Z,$,K){let Q=J.prev,W=J,H=J.next;if(h0(Q,W,H)>=0)return!1;let Y=Q.x,X=W.x,U=H.x,G=Q.y,E=W.y,F=H.y,N=Math.min(Y,X,U),O=Math.min(G,E,F),M=Math.max(Y,X,U),R=Math.max(G,E,F),D=vZ(N,O,Z,$,K),z=vZ(M,R,Z,$,K),I=J.prevZ,L=J.nextZ;while(I&&I.z>=D&&L&&L.z<=z){if(I.x>=N&&I.x<=M&&I.y>=O&&I.y<=R&&I!==Q&&I!==H&&b9(Y,G,X,E,U,F,I.x,I.y)&&h0(I.prev,I,I.next)>=0)return!1;if(I=I.prevZ,L.x>=N&&L.x<=M&&L.y>=O&&L.y<=R&&L!==Q&&L!==H&&b9(Y,G,X,E,U,F,L.x,L.y)&&h0(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(I&&I.z>=D){if(I.x>=N&&I.x<=M&&I.y>=O&&I.y<=R&&I!==Q&&I!==H&&b9(Y,G,X,E,U,F,I.x,I.y)&&h0(I.prev,I,I.next)>=0)return!1;I=I.prevZ}while(L&&L.z<=z){if(L.x>=N&&L.x<=M&&L.y>=O&&L.y<=R&&L!==Q&&L!==H&&b9(Y,G,X,E,U,F,L.x,L.y)&&h0(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function NU(J,Z){let $=J;do{let K=$.prev,Q=$.next.next;if(!K9(K,Q)&&XH(K,$,$.next,Q)&&c9(K,Q)&&c9(Q,K))Z.push(K.i,$.i,Q.i),n9($),n9($.next),$=J=Q;$=$.next}while($!==J);return N7($)}function DU(J,Z,$,K,Q,W){let H=J;do{let Y=H.next.next;while(Y!==H.prev){if(H.i!==Y.i&&BU(H,Y)){let X=UH(H,Y);H=N7(H,H.next),X=N7(X,X.next),d9(H,Z,$,K,Q,W,0),d9(X,Z,$,K,Q,W,0);return}Y=Y.next}H=H.next}while(H!==J)}function OU(J,Z,$,K){let Q=[];for(let W=0,H=Z.length;W<H;W++){let Y=Z[W]*K,X=W<H-1?Z[W+1]*K:J.length,U=HH(J,Y,X,K,!1);if(U===U.next)U.steiner=!0;Q.push(IU(U))}Q.sort(RU);for(let W=0;W<Q.length;W++)$=qU(Q[W],$);return $}function RU(J,Z){let $=J.x-Z.x;if($===0){if($=J.y-Z.y,$===0){let K=(J.next.y-J.y)/(J.next.x-J.x),Q=(Z.next.y-Z.y)/(Z.next.x-Z.x);$=K-Q}}return $}function qU(J,Z){let $=MU(J,Z);if(!$)return Z;let K=UH($,J);return N7(K,K.next),N7($,$.next)}function MU(J,Z){let $=Z,K=J.x,Q=J.y,W=-1/0,H;if(K9(J,$))return $;do{if(K9(J,$.next))return $.next;else if(Q<=$.y&&Q>=$.next.y&&$.next.y!==$.y){let E=$.x+(Q-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=K&&E>W){if(W=E,H=$.x<$.next.x?$:$.next,E===K)return H}}$=$.next}while($!==Z);if(!H)return null;let Y=H,X=H.x,U=H.y,G=1/0;$=H;do{if(K>=$.x&&$.x>=X&&K!==$.x&&YH(Q<U?K:W,Q,X,U,Q<U?W:K,Q,$.x,$.y)){let E=Math.abs(Q-$.y)/(K-$.x);if(c9($,J)&&(E<G||E===G&&($.x>H.x||$.x===H.x&&LU(H,$))))H=$,G=E}$=$.next}while($!==Y);return H}function LU(J,Z){return h0(J.prev,J,Z.prev)<0&&h0(Z.next,J,J.next)<0}function VU(J,Z,$,K){let Q=J;do{if(Q.z===0)Q.z=vZ(Q.x,Q.y,Z,$,K);Q.prevZ=Q.prev,Q.nextZ=Q.next,Q=Q.next}while(Q!==J);Q.prevZ.nextZ=null,Q.prevZ=null,zU(Q)}function zU(J){let Z,$=1;do{let K=J,Q;J=null;let W=null;Z=0;while(K){Z++;let H=K,Y=0;for(let U=0;U<$;U++)if(Y++,H=H.nextZ,!H)break;let X=$;while(Y>0||X>0&&H){if(Y!==0&&(X===0||!H||K.z<=H.z))Q=K,K=K.nextZ,Y--;else Q=H,H=H.nextZ,X--;if(W)W.nextZ=Q;else J=Q;Q.prevZ=W,W=Q}K=H}W.nextZ=null,$*=2}while(Z>1);return J}function vZ(J,Z,$,K,Q){return J=(J-$)*Q|0,Z=(Z-K)*Q|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function IU(J){let Z=J,$=J;do{if(Z.x<$.x||Z.x===$.x&&Z.y<$.y)$=Z;Z=Z.next}while(Z!==J);return $}function YH(J,Z,$,K,Q,W,H,Y){return(Q-H)*(Z-Y)>=(J-H)*(W-Y)&&(J-H)*(K-Y)>=($-H)*(Z-Y)&&($-H)*(W-Y)>=(Q-H)*(K-Y)}function b9(J,Z,$,K,Q,W,H,Y){return!(J===H&&Z===Y)&&YH(J,Z,$,K,Q,W,H,Y)}function BU(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!kU(J,Z)&&(c9(J,Z)&&c9(Z,J)&&CU(J,Z)&&(h0(J.prev,J,Z.prev)||h0(J,Z.prev,Z))||K9(J,Z)&&h0(J.prev,J,J.next)>0&&h0(Z.prev,Z,Z.next)>0)}function h0(J,Z,$){return(Z.y-J.y)*($.x-Z.x)-(Z.x-J.x)*($.y-Z.y)}function K9(J,Z){return J.x===Z.x&&J.y===Z.y}function XH(J,Z,$,K){let Q=t5(h0(J,Z,$)),W=t5(h0(J,Z,K)),H=t5(h0($,K,J)),Y=t5(h0($,K,Z));if(Q!==W&&H!==Y)return!0;if(Q===0&&r5(J,$,Z))return!0;if(W===0&&r5(J,K,Z))return!0;if(H===0&&r5($,J,K))return!0;if(Y===0&&r5($,Z,K))return!0;return!1}function r5(J,Z,$){return Z.x<=Math.max(J.x,$.x)&&Z.x>=Math.min(J.x,$.x)&&Z.y<=Math.max(J.y,$.y)&&Z.y>=Math.min(J.y,$.y)}function t5(J){return J>0?1:J<0?-1:0}function kU(J,Z){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Z.i&&$.next.i!==Z.i&&XH($,$.next,J,Z))return!0;$=$.next}while($!==J);return!1}function c9(J,Z){return h0(J.prev,J,J.next)<0?h0(J,Z,J.next)>=0&&h0(J,J.prev,Z)>=0:h0(J,Z,J.prev)<0||h0(J,J.next,Z)<0}function CU(J,Z){let $=J,K=!1,Q=(J.x+Z.x)/2,W=(J.y+Z.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&Q<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)K=!K;$=$.next}while($!==J);return K}function UH(J,Z){let $=yZ(J.i,J.x,J.y),K=yZ(Z.i,Z.x,Z.y),Q=J.next,W=Z.prev;return J.next=Z,Z.prev=J,$.next=Q,Q.prev=$,K.next=$,$.prev=K,W.next=K,K.prev=W,K}function nQ(J,Z,$,K){let Q=yZ(J,Z,$);if(!K)Q.prev=Q,Q.next=Q;else Q.next=K.next,Q.prev=K,K.next.prev=Q,K.next=Q;return Q}function n9(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function yZ(J,Z,$){return{i:J,x:Z,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _U(J,Z,$,K){let Q=0;for(let W=Z,H=$-K;W<$;W+=K)Q+=(J[H]-J[W])*(J[W+1]+J[H+1]),H=W;return Q}class GH{static triangulate(J,Z,$=2){return GU(J,Z,$)}}class E7{static area(J){let Z=J.length,$=0;for(let K=Z-1,Q=0;Q<Z;K=Q++)$+=J[K].x*J[Q].y-J[Q].x*J[K].y;return $*0.5}static isClockWise(J){return E7.area(J)<0}static triangulateShape(J,Z){let $=[],K=[],Q=[];sQ(J),iQ($,J);let W=J.length;Z.forEach(sQ);for(let Y=0;Y<Z.length;Y++)K.push(W),W+=Z[Y].length,iQ($,Z[Y]);let H=GH.triangulate($,K);for(let Y=0;Y<H.length;Y+=3)Q.push(H.slice(Y,Y+3));return Q}}function sQ(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function iQ(J,Z){for(let $=0;$<Z.length;$++)J.push(Z[$].x),J.push(Z[$].y)}class C7 extends Q6{constructor(J=new k7([new U1(0.5,0.5),new U1(-0.5,0.5),new U1(-0.5,-0.5),new U1(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let $=this,K=[],Q=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H];W(X)}this.setAttribute("position",new L0(K,3)),this.setAttribute("uv",new L0(Q,2)),this.computeVertexNormals();function W(H){let Y=[],X=Z.curveSegments!==void 0?Z.curveSegments:12,U=Z.steps!==void 0?Z.steps:1,G=Z.depth!==void 0?Z.depth:1,E=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,F=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,N=Z.bevelSize!==void 0?Z.bevelSize:F-0.1,O=Z.bevelOffset!==void 0?Z.bevelOffset:0,M=Z.bevelSegments!==void 0?Z.bevelSegments:3,R=Z.extrudePath,D=Z.UVGenerator!==void 0?Z.UVGenerator:PU,z,I=!1,L,k,B,q;if(R){z=R.getSpacedPoints(U),I=!0,E=!1;let K1=R.isCatmullRomCurve3?R.closed:!1;L=R.computeFrenetFrames(U,K1),k=new g,B=new g,q=new g}if(!E)M=0,F=0,N=0,O=0;let V=H.extractPoints(X),A=V.shape,j=V.holes;if(!E7.isClockWise(A))A=A.reverse();for(let K1=0,N1=j.length;K1<N1;K1++){let E1=j[K1];if(E7.isClockWise(E1))j[K1]=E1.reverse()}function v(K1){let f1=K1[0];for(let S1=1;S1<=K1.length;S1++){let s1=S1%K1.length,c1=K1[s1],$0=c1.x-f1.x,Y0=c1.y-f1.y,z0=$0*$0+Y0*Y0,m=Math.max(Math.abs(c1.x),Math.abs(c1.y),Math.abs(f1.x),Math.abs(f1.y)),I0=0.000000000000000000010000000000000001*m*m;if(z0<=I0){K1.splice(s1,1),S1--;continue}f1=c1}}v(A),j.forEach(v);let f=j.length,T=A;for(let K1=0;K1<f;K1++){let N1=j[K1];A=A.concat(N1)}function y(K1,N1,E1){if(!N1)t1("ExtrudeGeometry: vec does not exist");return K1.clone().addScaledVector(N1,E1)}let s=A.length;function h(K1,N1,E1){let f1,S1,s1,c1=K1.x-N1.x,$0=K1.y-N1.y,Y0=E1.x-K1.x,z0=E1.y-K1.y,m=c1*c1+$0*$0,I0=c1*z0-$0*Y0;if(Math.abs(I0)>Number.EPSILON){let e1=Math.sqrt(m),w0=Math.sqrt(Y0*Y0+z0*z0),G1=N1.x-$0/e1,B0=N1.y+c1/e1,o1=E1.x-z0/w0,r1=E1.y+Y0/w0,b0=((o1-G1)*z0-(r1-B0)*Y0)/(c1*z0-$0*Y0);f1=G1+c1*b0-K1.x,S1=B0+$0*b0-K1.y;let w=f1*f1+S1*S1;if(w<=2)return new U1(f1,S1);else s1=Math.sqrt(w/2)}else{let e1=!1;if(c1>Number.EPSILON){if(Y0>Number.EPSILON)e1=!0}else if(c1<-Number.EPSILON){if(Y0<-Number.EPSILON)e1=!0}else if(Math.sign($0)===Math.sign(z0))e1=!0;if(e1)f1=-$0,S1=c1,s1=Math.sqrt(m);else f1=c1,S1=$0,s1=Math.sqrt(m/2)}return new U1(f1/s1,S1/s1)}let n=[];for(let K1=0,N1=T.length,E1=N1-1,f1=K1+1;K1<N1;K1++,E1++,f1++){if(E1===N1)E1=0;if(f1===N1)f1=0;n[K1]=h(T[K1],T[E1],T[f1])}let c=[],i,Z1=n.concat();for(let K1=0,N1=f;K1<N1;K1++){let E1=j[K1];i=[];for(let f1=0,S1=E1.length,s1=S1-1,c1=f1+1;f1<S1;f1++,s1++,c1++){if(s1===S1)s1=0;if(c1===S1)c1=0;i[f1]=h(E1[f1],E1[s1],E1[c1])}c.push(i),Z1=Z1.concat(i)}let q1;if(M===0)q1=E7.triangulateShape(T,j);else{let K1=[],N1=[];for(let E1=0;E1<M;E1++){let f1=E1/M,S1=F*Math.cos(f1*Math.PI/2),s1=N*Math.sin(f1*Math.PI/2)+O;for(let c1=0,$0=T.length;c1<$0;c1++){let Y0=y(T[c1],n[c1],s1);if(V1(Y0.x,Y0.y,-S1),f1===0)K1.push(Y0)}for(let c1=0,$0=f;c1<$0;c1++){let Y0=j[c1];i=c[c1];let z0=[];for(let m=0,I0=Y0.length;m<I0;m++){let e1=y(Y0[m],i[m],s1);if(V1(e1.x,e1.y,-S1),f1===0)z0.push(e1)}if(f1===0)N1.push(z0)}}q1=E7.triangulateShape(K1,N1)}let J1=q1.length,X1=N+O;for(let K1=0;K1<s;K1++){let N1=E?y(A[K1],Z1[K1],X1):A[K1];if(!I)V1(N1.x,N1.y,0);else B.copy(L.normals[0]).multiplyScalar(N1.x),k.copy(L.binormals[0]).multiplyScalar(N1.y),q.copy(z[0]).add(B).add(k),V1(q.x,q.y,q.z)}for(let K1=1;K1<=U;K1++)for(let N1=0;N1<s;N1++){let E1=E?y(A[N1],Z1[N1],X1):A[N1];if(!I)V1(E1.x,E1.y,G/U*K1);else B.copy(L.normals[K1]).multiplyScalar(E1.x),k.copy(L.binormals[K1]).multiplyScalar(E1.y),q.copy(z[K1]).add(B).add(k),V1(q.x,q.y,q.z)}for(let K1=M-1;K1>=0;K1--){let N1=K1/M,E1=F*Math.cos(N1*Math.PI/2),f1=N*Math.sin(N1*Math.PI/2)+O;for(let S1=0,s1=T.length;S1<s1;S1++){let c1=y(T[S1],n[S1],f1);V1(c1.x,c1.y,G+E1)}for(let S1=0,s1=j.length;S1<s1;S1++){let c1=j[S1];i=c[S1];for(let $0=0,Y0=c1.length;$0<Y0;$0++){let z0=y(c1[$0],i[$0],f1);if(!I)V1(z0.x,z0.y,G+E1);else V1(z0.x,z0.y+z[U-1].y,z[U-1].x+E1)}}}P1(),L1();function P1(){let K1=K.length/3;if(E){let N1=0,E1=s*N1;for(let f1=0;f1<J1;f1++){let S1=q1[f1];H0(S1[2]+E1,S1[1]+E1,S1[0]+E1)}N1=U+M*2,E1=s*N1;for(let f1=0;f1<J1;f1++){let S1=q1[f1];H0(S1[0]+E1,S1[1]+E1,S1[2]+E1)}}else{for(let N1=0;N1<J1;N1++){let E1=q1[N1];H0(E1[2],E1[1],E1[0])}for(let N1=0;N1<J1;N1++){let E1=q1[N1];H0(E1[0]+s*U,E1[1]+s*U,E1[2]+s*U)}}$.addGroup(K1,K.length/3-K1,0)}function L1(){let K1=K.length/3,N1=0;T1(T,N1),N1+=T.length;for(let E1=0,f1=j.length;E1<f1;E1++){let S1=j[E1];T1(S1,N1),N1+=S1.length}$.addGroup(K1,K.length/3-K1,1)}function T1(K1,N1){let E1=K1.length;while(--E1>=0){let f1=E1,S1=E1-1;if(S1<0)S1=K1.length-1;for(let s1=0,c1=U+M*2;s1<c1;s1++){let $0=s*s1,Y0=s*(s1+1),z0=N1+f1+$0,m=N1+S1+$0,I0=N1+S1+Y0,e1=N1+f1+Y0;n1(z0,m,I0,e1)}}}function V1(K1,N1,E1){Y.push(K1),Y.push(N1),Y.push(E1)}function H0(K1,N1,E1){d1(K1),d1(N1),d1(E1);let f1=K.length/3,S1=D.generateTopUV($,K,f1-3,f1-2,f1-1);F0(S1[0]),F0(S1[1]),F0(S1[2])}function n1(K1,N1,E1,f1){d1(K1),d1(N1),d1(f1),d1(N1),d1(E1),d1(f1);let S1=K.length/3,s1=D.generateSideWallUV($,K,S1-6,S1-3,S1-2,S1-1);F0(s1[0]),F0(s1[1]),F0(s1[3]),F0(s1[1]),F0(s1[2]),F0(s1[3])}function d1(K1){K.push(Y[K1*3+0]),K.push(Y[K1*3+1]),K.push(Y[K1*3+2])}function F0(K1){Q.push(K1.x),Q.push(K1.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,$=this.parameters.options;return AU(Z,$,J)}static fromJSON(J,Z){let $=[];for(let Q=0,W=J.shapes.length;Q<W;Q++){let H=Z[J.shapes[Q]];$.push(H)}let K=J.options.extrudePath;if(K!==void 0)J.options.extrudePath=new KJ[K.type]().fromJSON(K);return new C7($,J.options)}}var PU={generateTopUV:function(J,Z,$,K,Q){let W=Z[$*3],H=Z[$*3+1],Y=Z[K*3],X=Z[K*3+1],U=Z[Q*3],G=Z[Q*3+1];return[new U1(W,H),new U1(Y,X),new U1(U,G)]},generateSideWallUV:function(J,Z,$,K,Q,W){let H=Z[$*3],Y=Z[$*3+1],X=Z[$*3+2],U=Z[K*3],G=Z[K*3+1],E=Z[K*3+2],F=Z[Q*3],N=Z[Q*3+1],O=Z[Q*3+2],M=Z[W*3],R=Z[W*3+1],D=Z[W*3+2];if(Math.abs(Y-G)<Math.abs(H-U))return[new U1(H,1-X),new U1(U,1-E),new U1(F,1-O),new U1(M,1-D)];else return[new U1(Y,1-X),new U1(G,1-E),new U1(N,1-O),new U1(R,1-D)]}};function AU(J,Z,$){if($.shapes=[],Array.isArray(J))for(let K=0,Q=J.length;K<Q;K++){let W=J[K];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Z),Z.extrudePath!==void 0)$.options.extrudePath=Z.extrudePath.toJSON();return $}class K5 extends Q6{constructor(J=[new U1(0,-0.5),new U1(0.5,0),new U1(0,0.5)],Z=12,$=0,K=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:$,phiLength:K},Z=Math.floor(Z),K=E0(K,0,Math.PI*2);let Q=[],W=[],H=[],Y=[],X=[],U=1/Z,G=new g,E=new U1,F=new g,N=new g,O=new g,M=0,R=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:M=J[D+1].x-J[D].x,R=J[D+1].y-J[D].y,F.x=R*1,F.y=-M,F.z=R*0,O.copy(F),F.normalize(),Y.push(F.x,F.y,F.z);break;case J.length-1:O.normalize(),Y.push(O.x,O.y,O.z);break;default:M=J[D+1].x-J[D].x,R=J[D+1].y-J[D].y,F.x=R*1,F.y=-M,F.z=R*0,N.copy(F),F.x+=O.x,F.y+=O.y,F.z+=O.z,F.normalize(),Y.push(F.x,F.y,F.z),O.copy(N)}for(let D=0;D<=Z;D++){let z=$+D*U*K,I=Math.sin(z),L=Math.cos(z);for(let k=0;k<=J.length-1;k++){G.x=J[k].x*I,G.y=J[k].y,G.z=J[k].x*L,W.push(G.x,G.y,G.z),E.x=D/Z,E.y=k/(J.length-1),H.push(E.x,E.y);let B=Y[3*k+0]*I,q=Y[3*k+1],V=Y[3*k+0]*L;X.push(B,q,V)}}for(let D=0;D<Z;D++)for(let z=0;z<J.length-1;z++){let I=z+D*J.length,L=I,k=I+J.length,B=I+J.length+1,q=I+1;Q.push(L,k,q),Q.push(B,q,k)}this.setIndex(Q),this.setAttribute("position",new L0(W,3)),this.setAttribute("uv",new L0(H,2)),this.setAttribute("normal",new L0(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new K5(J.points,J.segments,J.phiStart,J.phiLength)}}class n0 extends Q6{constructor(J=1,Z=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:$,heightSegments:K};let Q=J/2,W=Z/2,H=Math.floor($),Y=Math.floor(K),X=H+1,U=Y+1,G=J/H,E=Z/Y,F=[],N=[],O=[],M=[];for(let R=0;R<U;R++){let D=R*E-W;for(let z=0;z<X;z++){let I=z*G-Q;N.push(I,-D,0),O.push(0,0,1),M.push(z/H),M.push(1-R/Y)}}for(let R=0;R<Y;R++)for(let D=0;D<H;D++){let z=D+X*R,I=D+X*(R+1),L=D+1+X*(R+1),k=D+1+X*R;F.push(z,I,k),F.push(I,L,k)}this.setIndex(F),this.setAttribute("position",new L0(N,3)),this.setAttribute("normal",new L0(O,3)),this.setAttribute("uv",new L0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n0(J.width,J.height,J.widthSegments,J.heightSegments)}}class N6 extends Q6{constructor(J=1,Z=32,$=16,K=0,Q=Math.PI*2,W=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:$,phiStart:K,phiLength:Q,thetaStart:W,thetaLength:H},Z=Math.max(3,Math.floor(Z)),$=Math.max(2,Math.floor($));let Y=Math.min(W+H,Math.PI),X=0,U=[],G=new g,E=new g,F=[],N=[],O=[],M=[];for(let R=0;R<=$;R++){let D=[],z=R/$,I=W+z*H,L=J*Math.cos(I),k=Math.sqrt(J*J-L*L),B=0;if(R===0&&W===0)B=0.5/Z;else if(R===$&&Y===Math.PI)B=-0.5/Z;for(let q=0;q<=Z;q++){let V=q/Z,A=K+V*Q;G.x=-k*Math.cos(A),G.y=L,G.z=k*Math.sin(A),N.push(G.x,G.y,G.z),E.copy(G).normalize(),O.push(E.x,E.y,E.z),M.push(V+B,1-z),D.push(X++)}U.push(D)}for(let R=0;R<$;R++)for(let D=0;D<Z;D++){let z=U[R][D+1],I=U[R][D],L=U[R+1][D],k=U[R+1][D+1];if(R!==0||W>0)F.push(z,I,k);if(R!==$-1||Y<Math.PI)F.push(I,L,k)}this.setIndex(F),this.setAttribute("position",new L0(N,3)),this.setAttribute("normal",new L0(O,3)),this.setAttribute("uv",new L0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class b6 extends Q6{constructor(J=1,Z=0.4,$=12,K=48,Q=Math.PI*2,W=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:$,tubularSegments:K,arc:Q,thetaStart:W,thetaLength:H},$=Math.floor($),K=Math.floor(K);let Y=[],X=[],U=[],G=[],E=new g,F=new g,N=new g;for(let O=0;O<=$;O++){let M=W+O/$*H;for(let R=0;R<=K;R++){let D=R/K*Q;F.x=(J+Z*Math.cos(M))*Math.cos(D),F.y=(J+Z*Math.cos(M))*Math.sin(D),F.z=Z*Math.sin(M),X.push(F.x,F.y,F.z),E.x=J*Math.cos(D),E.y=J*Math.sin(D),N.subVectors(F,E).normalize(),U.push(N.x,N.y,N.z),G.push(R/K),G.push(O/$)}}for(let O=1;O<=$;O++)for(let M=1;M<=K;M++){let R=(K+1)*O+M-1,D=(K+1)*(O-1)+M-1,z=(K+1)*(O-1)+M,I=(K+1)*O+M;Y.push(R,D,I),Y.push(D,z,I)}this.setIndex(Y),this.setAttribute("position",new L0(X,3)),this.setAttribute("normal",new L0(U,3)),this.setAttribute("uv",new L0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class N9 extends Q6{constructor(J=new _J(new g(-1,-1,0),new g(-1,1,0),new g(1,1,0)),Z=64,$=1,K=8,Q=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Z,radius:$,radialSegments:K,closed:Q};let W=J.computeFrenetFrames(Z,Q);this.tangents=W.tangents,this.normals=W.normals,this.binormals=W.binormals;let H=new g,Y=new g,X=new U1,U=new g,G=[],E=[],F=[],N=[];O(),this.setIndex(N),this.setAttribute("position",new L0(G,3)),this.setAttribute("normal",new L0(E,3)),this.setAttribute("uv",new L0(F,2));function O(){for(let z=0;z<Z;z++)M(z);M(Q===!1?Z:0),D(),R()}function M(z){U=J.getPointAt(z/Z,U);let I=W.normals[z],L=W.binormals[z];for(let k=0;k<=K;k++){let B=k/K*Math.PI*2,q=Math.sin(B),V=-Math.cos(B);Y.x=V*I.x+q*L.x,Y.y=V*I.y+q*L.y,Y.z=V*I.z+q*L.z,Y.normalize(),E.push(Y.x,Y.y,Y.z),H.x=U.x+$*Y.x,H.y=U.y+$*Y.y,H.z=U.z+$*Y.z,G.push(H.x,H.y,H.z)}}function R(){for(let z=1;z<=Z;z++)for(let I=1;I<=K;I++){let L=(K+1)*(z-1)+(I-1),k=(K+1)*z+(I-1),B=(K+1)*z+I,q=(K+1)*(z-1)+I;N.push(L,k,q),N.push(k,B,q)}}function D(){for(let z=0;z<=Z;z++)for(let I=0;I<=K;I++)X.x=z/Z,X.y=I/K,F.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new N9(new KJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function _7(J){let Z={};for(let $ in J){Z[$]={};for(let K in J[$]){let Q=J[$][K];if(oQ(Q))if(Q.isRenderTargetTexture)J0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[$][K]=null;else Z[$][K]=Q.clone();else if(Array.isArray(Q))if(oQ(Q[0])){let W=[];for(let H=0,Y=Q.length;H<Y;H++)W[H]=Q[H].clone();Z[$][K]=W}else Z[$][K]=Q.slice();else Z[$][K]=Q}}return Z}function D6(J){let Z={};for(let $=0;$<J.length;$++){let K=_7(J[$]);for(let Q in K)Z[Q]=K[Q]}return Z}function oQ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function TU(J){let Z=[];for(let $=0;$<J.length;$++)Z.push(J[$].clone());return Z}function a$(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return q0.workingColorSpace}var EH={clone:_7,merge:D6},wU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class i6 extends t8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wU,this.fragmentShader=SU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=_7(J.uniforms),this.uniformsGroups=TU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let K in this.uniforms){let W=this.uniforms[K].value;if(W&&W.isTexture)Z.uniforms[K]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Z.uniforms[K]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Z.uniforms[K]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Z.uniforms[K]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Z.uniforms[K]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Z.uniforms[K]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Z.uniforms[K]={type:"m4",value:W.toArray()};else Z.uniforms[K]={value:W}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Z.extensions=$;return Z}fromJSON(J,Z){if(super.fromJSON(J,Z),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Z[K.value]||null;break;case"c":this.uniforms[$].value=new U0().setHex(K.value);break;case"v2":this.uniforms[$].value=new U1().fromArray(K.value);break;case"v3":this.uniforms[$].value=new g().fromArray(K.value);break;case"v4":this.uniforms[$].value=new j0().fromArray(K.value);break;case"m3":this.uniforms[$].value=new W0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new P0().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class r$ extends i6{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class j8 extends t8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new U0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new B6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class f8 extends j8{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U1(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return E0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return w6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){w6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class AJ extends t8{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new U0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new B6,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class t$ extends t8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class e$ extends t8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function r7(J,Z){if(!J||J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function e5(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class P7{constructor(J,Z,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Z.constructor($),this.sampleValues=Z,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,$=this._cachedIndex,K=Z[$],Q=Z[$-1];$:{J:{let W;Z:{K:if(!(J<K)){for(let H=$+2;;){if(K===void 0){if(J<Q)break K;return $=Z.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Q=K,K=Z[++$],J<K)break J}W=Z.length;break Z}if(!(J>=Q)){let H=Z[1];if(J<H)$=2,Q=H;for(let Y=$-2;;){if(Q===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(K=Q,Q=Z[--$-1],J>=Q)break J}W=$,$=0;break Z}break $}while($<W){let H=$+W>>>1;if(J<Z[H])W=H;else $=H+1}if(K=Z[$],Q=Z[$-1],Q===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Z.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Q,K)}return this.interpolate_($,Q,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Q=J*K;for(let W=0;W!==K;++W)Z[W]=$[Q+W];return Z}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class JK extends P7{constructor(J,Z,$,K){super(J,Z,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,$){let K=this.parameterPositions,Q=J-2,W=J+1,H=K[Q],Y=K[W];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Q=J,H=2*Z-$;break;case 2402:Q=K.length-2,H=Z+K[Q]-K[Q+1];break;default:Q=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*$-Z;break;case 2402:W=1,Y=$+K[1]-K[0];break;default:W=J-1,Y=Z}let X=($-Z)*0.5,U=this.valueSize;this._weightPrev=X/(Z-H),this._weightNext=X/(Y-$),this._offsetPrev=Q*U,this._offsetNext=W*U}interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,F=this._weightNext,N=($-Z)/(K-Z),O=N*N,M=O*N,R=-E*M+2*E*O-E*N,D=(1+E)*M+(-1.5-2*E)*O+(-0.5+E)*N+1,z=(-1-F)*M+(1.5+F)*O+0.5*N,I=F*M-F*O;for(let L=0;L!==H;++L)Q[L]=R*W[U+L]+D*W[X+L]+z*W[Y+L]+I*W[G+L];return Q}}class ZK extends P7{constructor(J,Z,$,K){super(J,Z,$,K)}interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Z)/(K-Z),G=1-U;for(let E=0;E!==H;++E)Q[E]=W[X+E]*G+W[Y+E]*U;return Q}}class $K extends P7{constructor(J,Z,$,K){super(J,Z,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class KK extends P7{interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let N=($-Z)/(K-Z),O=1-N;for(let M=0;M!==H;++M)Q[M]=W[X+M]*O+W[Y+M]*N;return Q}let E=H*2,F=J-1;for(let N=0;N!==H;++N){let O=W[X+N],M=W[Y+N],R=F*E+N*2,D=G[R],z=G[R+1],I=J*E+N*2,L=U[I],k=U[I+1],B=fU($,Z,D,L,K);Q[N]=FH(B,O,z,k,M)}return Q}}function FH(J,Z,$,K,Q){let W=1-J;return W*W*W*Z+3*W*W*J*$+3*W*J*J*K+J*J*J*Q}function jU(J,Z,$,K,Q){let W=1-J;return 3*W*W*($-Z)+6*W*J*(K-$)+3*J*J*(Q-K)}function fU(J,Z,$,K,Q){let W=(J-Z)/(Q-Z);for(let H=0;H<8;H++){let Y=FH(W,Z,$,K,Q)-J;if(Math.abs(Y)<0.0000000001)break;let X=jU(W,Z,$,K,Q);if(Math.abs(X)<0.0000000001)break;W=Math.max(0,Math.min(1,W-Y/X))}return W}class h6{constructor(J,Z,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=r7(Z,this.TimeBufferType),this.values=r7($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,$;if(Z.toJSON!==this.toJSON)$=Z.toJSON(J);else{$={name:J.name,times:r7(J.times,Array),values:r7(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(e5(J.settings))$.settings={inTangents:r7(J.settings.inTangents,Array),outTangents:r7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new $K(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new ZK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new JK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Z=new KK(this.times,this.values,this.getValueSize(),J);if(this.settings)Z.inTangents=this.settings.inTangents,Z.outTangents=this.settings.outTangents;return Z}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break;case 2303:Z=this.InterpolantFactoryMethodBezier;break}if(Z===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return J0("KeyframeTrack:",$),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let $=0,K=Z.length;$!==K;++$)Z[$]+=J;if(e5(this.settings))aQ(this.settings.inTangents,J),aQ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Z=this.times;for(let $=0,K=Z.length;$!==K;++$)Z[$]*=J;if(e5(this.settings))rQ(this.settings.inTangents,J),rQ(this.settings.outTangents,J)}return this}trim(J,Z){let $=this.times,K=$.length,Q=0,W=K-1;while(Q!==K&&$[Q]<J)++Q;while(W!==-1&&$[W]>Z)--W;if(++W,Q!==0||W!==K){if(Q>=W)W=Math.max(W,1),Q=W-1;let H=this.getValueSize();this.times=$.slice(Q,W),this.values=this.values.slice(Q*H,W*H)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)t1("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Q=$.length;if(Q===0)t1("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let H=0;H!==Q;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){t1("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(W!==null&&W>Y){t1("KeyframeTrack: Out of order keys.",this,H,Y,W),J=!1;break}W=Y}if(K!==void 0){if(zX(K))for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];if(isNaN(X)){t1("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Q=J.length-1,W=1;for(let H=1;H<Q;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!K){let G=H*$,E=G-$,F=G+$;for(let N=0;N!==$;++N){let O=Z[G+N];if(O!==Z[E+N]||O!==Z[F+N]){Y=!0;break}}}else Y=!0;if(Y){if(H!==W){J[W]=J[H];let G=H*$,E=W*$;for(let F=0;F!==$;++F)Z[E+F]=Z[G+F]}++W}}if(Q>0){J[W]=J[Q];for(let H=Q*$,Y=W*$,X=0;X!==$;++X)Z[Y+X]=Z[H+X];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Z.slice(0,W*$);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),K=new this.constructor(this.name,J,Z);if(K.createInterpolant=this.createInterpolant,e5(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function aQ(J,Z){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Z}function rQ(J,Z){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Z}h6.prototype.ValueTypeName="";h6.prototype.TimeBufferType=Float32Array;h6.prototype.ValueBufferType=Float32Array;h6.prototype.DefaultInterpolation=2301;class A7 extends h6{constructor(J,Z,$){super(J,Z,$)}}A7.prototype.ValueTypeName="bool";A7.prototype.ValueBufferType=Array;A7.prototype.DefaultInterpolation=2300;A7.prototype.InterpolantFactoryMethodLinear=void 0;A7.prototype.InterpolantFactoryMethodSmooth=void 0;class QK extends h6{constructor(J,Z,$,K){super(J,Z,$,K)}}QK.prototype.ValueTypeName="color";class WK extends h6{constructor(J,Z,$,K){super(J,Z,$,K)}}WK.prototype.ValueTypeName="number";class HK extends P7{constructor(J,Z,$,K){super(J,Z,$,K)}interpolate_(J,Z,$,K){let Q=this.resultBuffer,W=this.sampleValues,H=this.valueSize,Y=($-Z)/(K-Z),X=J*H;for(let U=X+H;X!==U;X+=4)M6.slerpFlat(Q,0,W,X-H,W,X,Y);return Q}}class TJ extends h6{constructor(J,Z,$,K){super(J,Z,$,K)}InterpolantFactoryMethodLinear(J){return new HK(this.times,this.values,this.getValueSize(),J)}}TJ.prototype.ValueTypeName="quaternion";TJ.prototype.InterpolantFactoryMethodSmooth=void 0;class T7 extends h6{constructor(J,Z,$){super(J,Z,$)}}T7.prototype.ValueTypeName="string";T7.prototype.ValueBufferType=Array;T7.prototype.DefaultInterpolation=2300;T7.prototype.InterpolantFactoryMethodLinear=void 0;T7.prototype.InterpolantFactoryMethodSmooth=void 0;class YK extends h6{constructor(J,Z,$,K){super(J,Z,$,K)}}YK.prototype.ValueTypeName="vector";class XK{constructor(J,Z,$){let K=this,Q=!1,W=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Q===!1){if(K.onStart!==void 0)K.onStart(U,W,H)}Q=!0},this.itemEnd=function(U){if(W++,K.onProgress!==void 0)K.onProgress(U,W,H);if(W===H){if(Q=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(U){if(K.onError!==void 0)K.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=X.length;G<E;G+=2){let F=X[G],N=X[G+1];if(F.global)F.lastIndex=0;if(F.test(U))return N}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var NH=new XK;class UK{constructor(J){if(this.manager=J!==void 0?J:NH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Z){let $=this;return new Promise(function(K,Q){$.load(J,K,Z,Q)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}UK.DEFAULT_MATERIAL_NAME="__DEFAULT";class Q5 extends F6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new U0(J),this.intensity=Z}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);return Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,Z}}class wJ extends Q5{constructor(J,Z,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(F6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}toJSON(J){let Z=super.toJSON(J);return Z.object.groundColor=this.groundColor.getHex(),Z}}var fZ=new P0,tQ=new g,eQ=new g;class SJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U1(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new P0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new F7,this._frameExtents=new U1(1,1),this._viewportCount=1,this._viewports=[new j0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera;tQ.setFromMatrixPosition(J.matrixWorld),Z.position.copy(tQ),eQ.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(eQ),Z.updateMatrixWorld(),this._updateMatrix(Z,this.matrix,this._frustum)}_updateMatrix(J,Z,$,K){fZ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(fZ,J.coordinateSystem,J.reversedDepth);let Q=this._frameExtents,W=K?K.z/Q.x:1,H=K?K.w/Q.y:1,Y=K?K.x/Q.x:0,X=K?K.y/Q.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Z.set(0.5*W,0,0,0.5*W+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Z.set(0.5*W,0,0,0.5*W+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Z.multiply(fZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var JJ=new g,ZJ=new M6,W8=new g;class jJ extends F6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new P0,this.projectionMatrix=new P0,this.projectionMatrixInverse=new P0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(JJ,ZJ,W8),W8.x===1&&W8.y===1&&W8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(JJ,ZJ,W8.set(1,1,1)).invert()}updateWorldMatrix(J,Z,$=!1){let K=super.updateWorldMatrix(J,Z,$);if(this.matrixWorld.decompose(JJ,ZJ,W8),W8.x===1&&W8.y===1&&W8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(JJ,ZJ,W8.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var i8=new g,JW=new U1,ZW=new U1;class q6 extends jJ{constructor(J=50,Z=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=$9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(h9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return $9*2*Math.atan(Math.tan(h9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,$){i8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(i8.x,i8.y).multiplyScalar(-J/i8.z),i8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(i8.x,i8.y).multiplyScalar(-J/i8.z)}getViewSize(J,Z){return this.getViewBounds(J,JW,ZW),Z.subVectors(ZW,JW)}setViewOffset(J,Z,$,K,Q,W){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Q,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(h9*0.5*this.fov)/this.zoom,$=2*Z,K=this.aspect*$,Q=-0.5*K,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=W;Q+=W.offsetX*K/Y,Z-=W.offsetY*$/X,K*=W.width/Y,$*=W.height/X}let H=this.filmOffset;if(H!==0)Q+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Q,Q+K,Z,Z-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}class DH extends SJ{constructor(){super(new q6(90,1,0.5,500));this.isPointLightShadow=!0}}class w7 extends Q5{constructor(J,Z,$=0,K=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new DH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Z=super.toJSON(J);return Z.object.distance=this.distance,Z.object.decay=this.decay,Z.object.shadow=this.shadow.toJSON(),Z}}class fJ extends jJ{constructor(J=-1,Z=1,$=1,K=-1,Q=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=$,this.bottom=K,this.near=Q,this.far=W,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,$,K,Q,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Q,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Q=$-J,W=$+J,H=K+Z,Y=K-Z;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Q+=X*this.view.offsetX,W=Q+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Q,W,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}class OH extends SJ{constructor(){super(new fJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class vJ extends Q5{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(F6.DEFAULT_UP),this.updateMatrix(),this.target=new F6,this.shadow=new OH}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Z=super.toJSON(J);return Z.object.shadow=this.shadow.toJSON(),Z.object.target=this.target.uuid,Z}}var t7=-90,e7=1;class W5 extends F6{constructor(J,Z,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new q6(t7,e7,J,Z);K.layers=this.layers,this.add(K);let Q=new q6(t7,e7,J,Z);Q.layers=this.layers,this.add(Q);let W=new q6(t7,e7,J,Z);W.layers=this.layers,this.add(W);let H=new q6(t7,e7,J,Z);H.layers=this.layers,this.add(H);let Y=new q6(t7,e7,J,Z);Y.layers=this.layers,this.add(Y);let X=new q6(t7,e7,J,Z);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[$,K,Q,W,H,Y]=Z;for(let X of Z)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Q.up.set(0,0,-1),Q.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Q.up.set(0,0,1),Q.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Z)this.add(X),X.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Q,W,H,Y,X,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),F=J.getActiveMipmapLevel(),N=J.xr.enabled;J.xr.enabled=!1;let O=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,Q),J.setRenderTarget($,1,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,W),J.setRenderTarget($,2,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,H),J.setRenderTarget($,3,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,Y),J.setRenderTarget($,4,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Z,X),$.texture.mipmapsAutoUpdate=O,J.setRenderTarget($,5,K),M&&J.autoClear===!1)J.clearDepth();J.render(Z,U),J.setRenderTarget(G,E,F),J.xr.enabled=N,$.texture.needsPMREMUpdate=!0}}class GK extends q6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var EK="\\[\\]\\.:\\/",vU=new RegExp("["+EK+"]","g"),FK="[^"+EK+"]",yU="[^"+EK.replace("\\.","")+"]",xU=/((?:WC+[\/:])*)/.source.replace("WC",FK),bU=/(WCOD+)?/.source.replace("WCOD",yU),hU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",FK),gU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",FK),pU=new RegExp("^"+xU+bU+hU+gU+"$"),mU=["material","materials","bones","map"],$J=["__proto__","constructor","prototype"];class RH{constructor(J,Z,$){let K=$||_0.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,K)}getValue(J,Z){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Z)}setValue(J,Z){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Q=$.length;K!==Q;++K)$[K].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,$=J.length;Z!==$;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,$=J.length;Z!==$;++Z)J[Z].unbind()}}class _0{constructor(J,Z,$){this.path=Z,this.parsedPath=$||_0.parseTrackName(Z),this.node=_0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,$){if(!(J&&J.isAnimationObjectGroup))return new _0(J,Z,$);else return new _0.Composite(J,Z,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(vU,"")}static parseTrackName(J){let Z=pU.exec(J);if(Z===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Q=$.nodeName.substring(K+1);if(mU.indexOf(Q)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Q}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Z);if($!==void 0)return $}if(J.children){let $=function(Q){for(let W=0;W<Q.length;W++){let H=Q[W];if(H.name===Z||H.uuid===Z)return H;let Y=$(H.children);if(Y)return Y}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)J[Z++]=$[K]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)$[K]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)$[K]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let $=this.resolvedProperty;for(let K=0,Q=$.length;K!==Q;++K)$[K]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,$=Z.objectName,K=Z.propertyName,Q=Z.propertyIndex;if(!J)J=_0.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){J0("PropertyBinding: No target node found for track: "+this.path+".");return}if($J.includes($)||$J.includes(Z.objectIndex)||$J.includes(K)||$J.includes(Q)){t1("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let X=Z.objectIndex;switch($){case"materials":if(!J.material){t1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){t1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){t1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){t1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){t1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){t1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){t1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let W=J[K];if(W===void 0){let X=Z.nodeName;t1("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Q!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){t1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){t1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Q]!==void 0)Q=J.morphTargetDictionary[Q]}if(W[Q]===void 0){t1("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=Q}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=K;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_0.Composite=RH;_0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_0.prototype.GetterByBindingType=[_0.prototype._getValue_direct,_0.prototype._getValue_array,_0.prototype._getValue_arrayElement,_0.prototype._getValue_toArray];_0.prototype.SetterByBindingTypeAndVersioning=[[_0.prototype._setValue_direct,_0.prototype._setValue_direct_setNeedsUpdate,_0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_array,_0.prototype._setValue_array_setNeedsUpdate,_0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_arrayElement,_0.prototype._setValue_arrayElement_setNeedsUpdate,_0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_fromArray,_0.prototype._setValue_fromArray_setNeedsUpdate,_0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kq=new Float32Array(1);var $W=new P0;class yJ{constructor(J,Z,$=0,K=1/0){this.ray=new OJ(J,Z),this.near=$,this.far=K,this.camera=null,this.layers=new J5,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Z){this.ray.set(J,Z)}setFromCamera(J,Z){if(Z.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Z.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Z).sub(this.ray.origin).normalize(),this.camera=Z;else if(Z.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Z.projectionMatrix.elements[14]).unproject(Z),this.ray.direction.set(0,0,-1).transformDirection(Z.matrixWorld),this.camera=Z;else t1("Raycaster: Unsupported camera type: "+Z.type)}setFromXRController(J){return $W.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($W),this}intersectObject(J,Z=!0,$=[]){return xZ(J,this,$,Z),$.sort(KW),$}intersectObjects(J,Z=!0,$=[]){for(let K=0,Q=J.length;K<Q;K++)xZ(J[K],this,$,Z);return $.sort(KW),$}}function KW(J,Z){return J.distance-Z.distance}function xZ(J,Z,$,K){let Q=!0;if(J.layers.test(Z.layers)){if(J.raycast(Z,$)===!1)Q=!1}if(Q===!0&&K===!0){let W=J.children;for(let H=0,Y=W.length;H<Y;H++)xZ(W[H],Z,$,!0)}}class qH{static{this.prototype.isMatrix2=!0}constructor(J,Z,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Z,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Z=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Z];return this}set(J,Z,$,K){let Q=this.elements;return Q[0]=J,Q[2]=Z,Q[1]=$,Q[3]=K,this}}function NK(J,Z,$,K){let Q=lU(K);switch($){case 1021:return J*Z;case 1028:return J*Z/Q.components*Q.byteLength;case 1029:return J*Z/Q.components*Q.byteLength;case 1030:return J*Z*2/Q.components*Q.byteLength;case 1031:return J*Z*2/Q.components*Q.byteLength;case 1022:return J*Z*3/Q.components*Q.byteLength;case 1023:return J*Z*4/Q.components*Q.byteLength;case 1033:return J*Z*4/Q.components*Q.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function lU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)J0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function gH(){let J=null,Z=!1,$=null,K=null;function Q(W,H){K=J.requestAnimationFrame(Q),$(W,H)}return{start:function(){if(Z===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Q),Z=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Z=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function iU(J){let Z=new WeakMap;function $(X,U){let{array:G,usage:E}=X,F=G.byteLength,N=J.createBuffer();J.bindBuffer(U,N),J.bufferData(U,G,E),X.onUploadCallback();let O;if(G instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)O=J.HALF_FLOAT;else if(G instanceof Uint16Array)O=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)O=J.SHORT;else if(G instanceof Uint32Array)O=J.UNSIGNED_INT;else if(G instanceof Int32Array)O=J.INT;else if(G instanceof Int8Array)O=J.BYTE;else if(G instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:N,type:O,bytesPerElement:G.BYTES_PER_ELEMENT,version:X.version,size:F}}function K(X,U,G){let{array:E,updateRanges:F}=U;if(J.bindBuffer(G,X),F.length===0)J.bufferSubData(G,0,E);else{F.sort(Q);let N=0;for(let O=1;O<F.length;O++){let M=F[N],R=F[O];if(R.start<=M.start+M.count+1)M.count=Math.max(M.count,R.start+R.count-M.start);else++N,F[N]=R}F.length=N+1;for(let O=0,M=F.length;O<M;O++){let R=F[O];J.bufferSubData(G,R.start*E.BYTES_PER_ELEMENT,E,R.start,R.count)}U.clearUpdateRanges()}U.onUploadCallback()}function Q(X,U){return X.start-U.start}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Z.get(X)}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;let U=Z.get(X);if(U)J.deleteBuffer(U.buffer),Z.delete(X)}function Y(X,U){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let E=Z.get(X);if(!E||E.version<X.version)Z.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let G=Z.get(X);if(G===void 0)Z.set(X,$(X,U));else if(G.version<X.version){if(G.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(G.buffer,X,U),G.version=X.version}}return{get:W,remove:H,update:Y}}var oU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aU=`#ifdef USE_ALPHAHASH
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
#endif`,rU=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tU=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eU=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZG=`#ifdef USE_AOMAP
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
#endif`,$G=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KG=`#ifdef USE_BATCHING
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
#endif`,QG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XG=`#ifdef USE_IRIDESCENCE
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
#endif`,UG=`#ifdef USE_BUMPMAP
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
#endif`,GG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,EG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,OG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,RG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,MG=`#define PI 3.141592653589793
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
} // validated`,LG=`vec3 transformedNormal = objectNormal;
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
#endif`,VG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,BG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kG="gl_FragColor = linearToOutputTexel( gl_FragColor );",CG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_G=`#ifdef USE_ENVMAP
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
#endif`,PG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AG=`#ifdef USE_ENVMAP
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
#endif`,TG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wG=`#ifdef USE_ENVMAP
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
#endif`,SG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yG=`#ifdef USE_GRADIENTMAP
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
}`,xG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pG=`#ifdef USE_ANISOTROPY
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
#endif`,mG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cG=`PhysicalMaterial material;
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
#endif`,nG=`uniform sampler2D dfgLUT;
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
}`,sG=`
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
#endif`,iG=`#if defined( RE_IndirectDiffuse )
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
#endif`,oG=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aG=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$E=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,QE=`#if defined( USE_POINTS_UV )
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
#endif`,WE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XE=`#if defined( USE_MORPHCOLORS )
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
#endif`,UE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GE=`#ifdef USE_MORPHTARGETS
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
#endif`,EE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,DE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qE=`#ifdef USE_NORMALMAP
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
#endif`,ME=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,IE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_E=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fE=`float getShadowMask() {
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
}`,vE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yE=`#ifdef USE_SKINNING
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
#endif`,xE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bE=`#ifdef USE_SKINNING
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
#endif`,hE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lE=`#ifdef USE_TRANSMISSION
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
#endif`,uE=`#ifdef USE_TRANSMISSION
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
#endif`,dE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oE=`uniform sampler2D t2D;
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
}`,aE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rE=`uniform float backgroundBlurriness;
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
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JF=`#include <common>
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
}`,ZF=`#if DEPTH_PACKING == 3200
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
}`,$F=`#define DISTANCE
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
}`,KF=`#define DISTANCE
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
}`,QF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WF=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HF=`uniform float scale;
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
}`,YF=`uniform vec3 diffuse;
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
}`,XF=`#include <common>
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
}`,UF=`uniform vec3 diffuse;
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
}`,GF=`#define LAMBERT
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
}`,EF=`#define LAMBERT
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
}`,FF=`#define MATCAP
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
}`,NF=`#define MATCAP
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
}`,DF=`#define NORMAL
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
}`,OF=`#define NORMAL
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
}`,RF=`#define PHONG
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
}`,qF=`#define PHONG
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
}`,MF=`#define STANDARD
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
}`,LF=`#define STANDARD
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
}`,VF=`#define TOON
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
}`,zF=`#define TOON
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
}`,IF=`uniform float size;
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
}`,BF=`uniform vec3 diffuse;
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
}`,kF=`#include <common>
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
}`,CF=`uniform vec3 color;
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
}`,_F=`uniform float rotation;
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
}`,PF=`uniform vec3 diffuse;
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
}`,N0={alphahash_fragment:oU,alphahash_pars_fragment:aU,alphamap_fragment:rU,alphamap_pars_fragment:tU,alphatest_fragment:eU,alphatest_pars_fragment:JG,aomap_fragment:ZG,aomap_pars_fragment:$G,batching_pars_vertex:KG,batching_vertex:QG,begin_vertex:WG,beginnormal_vertex:HG,bsdfs:YG,iridescence_fragment:XG,bumpmap_pars_fragment:UG,clipping_planes_fragment:GG,clipping_planes_pars_fragment:EG,clipping_planes_pars_vertex:FG,clipping_planes_vertex:NG,color_fragment:DG,color_pars_fragment:OG,color_pars_vertex:RG,color_vertex:qG,common:MG,defaultnormal_vertex:LG,displacementmap_pars_vertex:VG,displacementmap_vertex:zG,emissivemap_fragment:IG,emissivemap_pars_fragment:BG,colorspace_fragment:kG,colorspace_pars_fragment:CG,envmap_fragment:_G,envmap_common_pars_fragment:PG,envmap_pars_fragment:AG,envmap_pars_vertex:TG,envmap_physical_pars_fragment:pG,envmap_vertex:wG,fog_vertex:SG,fog_pars_vertex:jG,fog_fragment:fG,fog_pars_fragment:vG,gradientmap_pars_fragment:yG,lightmap_pars_fragment:xG,lights_lambert_fragment:bG,lights_lambert_pars_fragment:hG,lights_pars_begin:gG,lights_toon_fragment:mG,lights_toon_pars_fragment:lG,lights_phong_fragment:uG,lights_phong_pars_fragment:dG,lights_physical_fragment:cG,lights_physical_pars_fragment:nG,lights_fragment_begin:sG,lights_fragment_maps:iG,lights_fragment_end:oG,lightprobes_pars_fragment:aG,logdepthbuf_fragment:rG,logdepthbuf_pars_fragment:tG,logdepthbuf_pars_vertex:eG,logdepthbuf_vertex:JE,map_fragment:ZE,map_pars_fragment:$E,map_particle_fragment:KE,map_particle_pars_fragment:QE,metalnessmap_fragment:WE,metalnessmap_pars_fragment:HE,morphinstance_vertex:YE,morphcolor_vertex:XE,morphnormal_vertex:UE,morphtarget_pars_vertex:GE,morphtarget_vertex:EE,normal_fragment_begin:FE,normal_fragment_maps:NE,normal_pars_fragment:DE,normal_pars_vertex:OE,normal_vertex:RE,normalmap_pars_fragment:qE,clearcoat_normal_fragment_begin:ME,clearcoat_normal_fragment_maps:LE,clearcoat_pars_fragment:VE,iridescence_pars_fragment:zE,opaque_fragment:IE,packing:BE,premultiplied_alpha_fragment:kE,project_vertex:CE,dithering_fragment:_E,dithering_pars_fragment:PE,roughnessmap_fragment:AE,roughnessmap_pars_fragment:TE,shadowmap_pars_fragment:wE,shadowmap_pars_vertex:SE,shadowmap_vertex:jE,shadowmask_pars_fragment:fE,skinbase_vertex:vE,skinning_pars_vertex:yE,skinning_vertex:xE,skinnormal_vertex:bE,specularmap_fragment:hE,specularmap_pars_fragment:gE,tonemapping_fragment:pE,tonemapping_pars_fragment:mE,transmission_fragment:lE,transmission_pars_fragment:uE,uv_pars_fragment:dE,uv_pars_vertex:cE,uv_vertex:nE,worldpos_vertex:sE,background_vert:iE,background_frag:oE,backgroundCube_vert:aE,backgroundCube_frag:rE,cube_vert:tE,cube_frag:eE,depth_vert:JF,depth_frag:ZF,distance_vert:$F,distance_frag:KF,equirect_vert:QF,equirect_frag:WF,linedashed_vert:HF,linedashed_frag:YF,meshbasic_vert:XF,meshbasic_frag:UF,meshlambert_vert:GF,meshlambert_frag:EF,meshmatcap_vert:FF,meshmatcap_frag:NF,meshnormal_vert:DF,meshnormal_frag:OF,meshphong_vert:RF,meshphong_frag:qF,meshphysical_vert:MF,meshphysical_frag:LF,meshtoon_vert:VF,meshtoon_frag:zF,points_vert:IF,points_frag:BF,shadow_vert:kF,shadow_frag:CF,sprite_vert:_F,sprite_frag:PF};class gJ extends v6{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new LJ(K),this._setTextureOptions(Z),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new y6(5,5,5),Q=new i6({name:"CubemapFromEquirect",uniforms:_7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:K6,blending:O7});Q.uniforms.tEquirect.value=Z;let W=new m0(K,Q),H=Z.minFilter;if(Z.minFilter===Y9)Z.minFilter=j6;return new W5(1,10,this).update(J,W),Z.minFilter=H,W.geometry.dispose(),W.material.dispose(),this}clear(J,Z=!0,$=!0,K=!0){let Q=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Z,$,K);J.setRenderTarget(Q)}}class qK{constructor(J,Z){this._renderer=J,this._name=Z,this._cubeCamera=new W5(1,10,null),this._boxMesh=new m0(new y6(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Z){let $;if(J.mapping===R7||J.mapping===a8){if(this._cubemapMaterial===null)this._cubemapMaterial=LH(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=MH(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Z,0,$),Z}render(J,Z,$){let K=this._boxMesh,Q=this._cubeCamera;K.material=$,Q.renderTarget=J,Q.activeMipmapLevel=Z;let W=J.width>>Z;J.viewport.set(0,0,W,W),Q.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=LH(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=MH(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function hJ(J,Z,$){return new gJ(J,{minFilter:Y9,generateMipmaps:Z,type:Y8,colorSpace:j$,depthBuffer:$})}function O9(J,Z,$){return new i6({name:J,uniforms:Z,vertexShader:N0.cube_vert,fragmentShader:$,side:K6,blending:O7,depthTest:!1,depthWrite:!1})}function MH(J){return O9(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function LH(J){return O9(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var AF=256,VH=256,TF=512;class pH{constructor(J){this._cubeMapGenerator=new qK(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Z,$=null){let K=Z*9-1,Q=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,W=Math.min(Math.max(t9(6/Q),16),AF),H=Math.min(2*W,VH),Y=2/H,X=2/W,U=Math.max(Math.sqrt(Math.max(Q*Q-X*X/3-Y*Y/6,0)),0.25*X);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=hJ(W,!1,!1),$.texture.minFilter=j6;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=wF();let E=this._blurMaterial.uniforms;return E.envMap.value=G.texture,E.falloff.value=-0.5/(U*U),E.level.value=Math.log2(G.width/H),E.sourceSize.value=H,E.radius.value=W>16?Math.ceil(4*U/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Z=J.image,K=J.mapping===R7||J.mapping===a8?Z[0].width||Z[0].image.width:Z.width/8,Q=Math.min(Math.max(t9(K),VH),TF);if(this._sourceTarget!==null&&this._sourceTarget.width!==Q)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=hJ(Q,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function wF(){return O9("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var v1={common:{diffuse:{value:new U0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W0},alphaMap:{value:null},alphaMapTransform:{value:new W0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W0}},envmap:{envMap:{value:null},envMapRotation:{value:new W0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W0},normalScale:{value:new U1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new U0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W0},alphaTest:{value:0},uvTransform:{value:new W0}},sprite:{diffuse:{value:new U0(16777215)},opacity:{value:1},center:{value:new U1(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W0},alphaMap:{value:null},alphaMapTransform:{value:new W0},alphaTest:{value:0}}},U8={basic:{uniforms:D6([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.fog]),vertexShader:N0.meshbasic_vert,fragmentShader:N0.meshbasic_frag},lambert:{uniforms:D6([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,v1.lights,{emissive:{value:new U0(0)},envMapIntensity:{value:1}}]),vertexShader:N0.meshlambert_vert,fragmentShader:N0.meshlambert_frag},phong:{uniforms:D6([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,v1.lights,{emissive:{value:new U0(0)},specular:{value:new U0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:N0.meshphong_vert,fragmentShader:N0.meshphong_frag},standard:{uniforms:D6([v1.common,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.roughnessmap,v1.metalnessmap,v1.fog,v1.lights,{emissive:{value:new U0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:N0.meshphysical_vert,fragmentShader:N0.meshphysical_frag},toon:{uniforms:D6([v1.common,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.gradientmap,v1.fog,v1.lights,{emissive:{value:new U0(0)}}]),vertexShader:N0.meshtoon_vert,fragmentShader:N0.meshtoon_frag},matcap:{uniforms:D6([v1.common,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,{matcap:{value:null}}]),vertexShader:N0.meshmatcap_vert,fragmentShader:N0.meshmatcap_frag},points:{uniforms:D6([v1.points,v1.fog]),vertexShader:N0.points_vert,fragmentShader:N0.points_frag},dashed:{uniforms:D6([v1.common,v1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:N0.linedashed_vert,fragmentShader:N0.linedashed_frag},depth:{uniforms:D6([v1.common,v1.displacementmap]),vertexShader:N0.depth_vert,fragmentShader:N0.depth_frag},normal:{uniforms:D6([v1.common,v1.bumpmap,v1.normalmap,v1.displacementmap,{opacity:{value:1}}]),vertexShader:N0.meshnormal_vert,fragmentShader:N0.meshnormal_frag},sprite:{uniforms:D6([v1.sprite,v1.fog]),vertexShader:N0.sprite_vert,fragmentShader:N0.sprite_frag},background:{uniforms:{uvTransform:{value:new W0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:N0.background_vert,fragmentShader:N0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W0}},vertexShader:N0.backgroundCube_vert,fragmentShader:N0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:N0.cube_vert,fragmentShader:N0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:N0.equirect_vert,fragmentShader:N0.equirect_frag},distance:{uniforms:D6([v1.common,v1.displacementmap,{referencePosition:{value:new g},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:N0.distance_vert,fragmentShader:N0.distance_frag},shadow:{uniforms:D6([v1.lights,v1.fog,{color:{value:new U0(0)},opacity:{value:1}}]),vertexShader:N0.shadow_vert,fragmentShader:N0.shadow_frag}};U8.physical={uniforms:D6([U8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W0},clearcoatNormalScale:{value:new U1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W0},sheen:{value:0},sheenColor:{value:new U0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W0},transmissionSamplerSize:{value:new U1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W0},attenuationDistance:{value:0},attenuationColor:{value:new U0(0)},specularColor:{value:new U0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W0},anisotropyVector:{value:new U1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W0}}]),vertexShader:N0.meshphysical_vert,fragmentShader:N0.meshphysical_frag};var xJ={r:0,b:0,g:0},SF=new P0,mH=new W0;mH.set(-1,0,0,0,1,0,0,0,1);function jF(J,Z,$,K,Q,W){let H=new U0(0),Y=Q===!0?0:1,X,U,G=null,E=0,F=null,N=new WeakMap,O=null;function M(k){let B=k.isScene===!0?k.background:null;if(B&&B.isTexture){let q=B.mapping;if((q===R7||q===a8||q===o9||q===a9)&&k.backgroundBlurriness>0&&B.isPMREMTexture===!1)B=R(k);else B=Z.get(B)}return B}function R(k){let B=k.background,q=N.get(k);if(q===void 0)q={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){q.texture.removeEventListener("dispose",q.onTextureDispose),q.texture=null,q.renderTarget.dispose(),q.renderTarget=null}},N.set(k,q);let V=k.backgroundBlurriness;if(q.texture!==B||q.version!==B.pmremVersion||q.blurriness!==V){let A=B.image;if(!(A&&(B.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(O===null)O=new pH(J);if(q.renderTarget=O.fromTexture(B,V,q.renderTarget),q.texture!==B){if(q.texture!==null)q.texture.removeEventListener("dispose",q.onTextureDispose);B.addEventListener("dispose",q.onTextureDispose),q.texture=B}q.version=B.pmremVersion,q.blurriness=V}return q.renderTarget.texture}function D(k){let B=!1,q=M(k);if(q===null)I(H,Y);else if(q&&q.isColor)I(q,1),B=!0;let V=J.xr.getEnvironmentBlendMode();if(V==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(V==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||B)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function z(k,B){let q=M(B);if(q&&q.isCubeTexture){if(U===void 0)U=new m0(new y6(1,1,1),new i6({name:"BackgroundCubeMaterial",uniforms:_7(U8.backgroundCube.uniforms),vertexShader:U8.backgroundCube.vertexShader,fragmentShader:U8.backgroundCube.fragmentShader,side:K6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(V,A,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(U);if(U.material.uniforms.envMap.value=q,U.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(SF.makeRotationFromEuler(B.backgroundRotation)).transpose(),q.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(mH);if(U.material.toneMapped=q0.getTransfer(q.colorSpace)!==T0,G!==q||E!==q.version||F!==J.toneMapping)U.material.needsUpdate=!0,G=q,E=q.version,F=J.toneMapping;U.layers.enableAll(),k.unshift(U,U.geometry,U.material,0,0,null)}else if(q&&q.isTexture){if(X===void 0)X=new m0(new n0(2,2),new i6({name:"BackgroundMaterial",uniforms:_7(U8.background.uniforms),vertexShader:U8.background.vertexShader,fragmentShader:U8.background.fragmentShader,side:W9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=q,X.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,X.material.toneMapped=q0.getTransfer(q.colorSpace)!==T0,q.matrixAutoUpdate===!0)q.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(q.matrix),G!==q||E!==q.version||F!==J.toneMapping)X.material.needsUpdate=!0,G=q,E=q.version,F=J.toneMapping;X.layers.enableAll(),k.unshift(X,X.geometry,X.material,0,0,null)}}function I(k,B){k.getRGB(xJ,a$(J)),$.buffers.color.setClear(xJ.r,xJ.g,xJ.b,B,W)}function L(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(N=new WeakMap,O!==null)O.dispose(),O=null}return{getClearColor:function(){return H},setClearColor:function(k,B=1){H.set(k),Y=B,I(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(k){Y=k,I(H,Y)},render:D,addToRenderList:z,dispose:L}}function fF(J,Z){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Q=F(null),W=Q,H=!1;function Y(S,v,f,T,y){let s=!1,h=E(S,T,f,v);if(W!==h)W=h,U(W.object);if(s=N(S,T,f,y),s)O(S,T,f,y);if(y!==null)Z.update(y,J.ELEMENT_ARRAY_BUFFER);if(s||H){if(H=!1,L(S,v,f,T),y!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(y).buffer)}}function X(){return J.createVertexArray()}function U(S){return J.bindVertexArray(S)}function G(S){return J.deleteVertexArray(S)}function E(S,v,f,T){let y=T.wireframe===!0,s=K[v.id];if(s===void 0)s={},K[v.id]=s;let h=S.isInstancedMesh===!0?S.id:0,n=s[h];if(n===void 0)n={},s[h]=n;let c=n[f.id];if(c===void 0)c={},n[f.id]=c;let i=c[y];if(i===void 0)i=F(X()),c[y]=i;return i}function F(S){let v=[],f=[],T=[];for(let y=0;y<$;y++)v[y]=0,f[y]=0,T[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:f,attributeDivisors:T,object:S,attributes:{},index:null}}function N(S,v,f,T){let y=W.attributes,s=v.attributes,h=0,n=f.getAttributes();for(let c in n)if(n[c].location>=0){let Z1=y[c],q1=s[c];if(q1===void 0){if(c==="instanceMatrix"&&S.instanceMatrix)q1=S.instanceMatrix;if(c==="instanceColor"&&S.instanceColor)q1=S.instanceColor}if(Z1===void 0)return!0;if(Z1.attribute!==q1)return!0;if(q1&&Z1.data!==q1.data)return!0;h++}if(W.attributesNum!==h)return!0;if(W.index!==T)return!0;return!1}function O(S,v,f,T){let y={},s=v.attributes,h=0,n=f.getAttributes();for(let c in n)if(n[c].location>=0){let Z1=s[c];if(Z1===void 0){if(c==="instanceMatrix"&&S.instanceMatrix)Z1=S.instanceMatrix;if(c==="instanceColor"&&S.instanceColor)Z1=S.instanceColor}let q1={};if(q1.attribute=Z1,Z1&&Z1.data)q1.data=Z1.data;y[c]=q1,h++}W.attributes=y,W.attributesNum=h,W.index=T}function M(){let S=W.newAttributes;for(let v=0,f=S.length;v<f;v++)S[v]=0}function R(S){D(S,0)}function D(S,v){let{newAttributes:f,enabledAttributes:T,attributeDivisors:y}=W;if(f[S]=1,T[S]===0)J.enableVertexAttribArray(S),T[S]=1;if(y[S]!==v)J.vertexAttribDivisor(S,v),y[S]=v}function z(){let{newAttributes:S,enabledAttributes:v}=W;for(let f=0,T=v.length;f<T;f++)if(v[f]!==S[f])J.disableVertexAttribArray(f),v[f]=0}function I(S,v,f,T,y,s,h){if(h===!0)J.vertexAttribIPointer(S,v,f,y,s);else J.vertexAttribPointer(S,v,f,T,y,s)}function L(S,v,f,T){M();let y=T.attributes,s=f.getAttributes(),h=v.defaultAttributeValues;for(let n in s){let c=s[n];if(c.location>=0){let i=y[n];if(i===void 0){if(n==="instanceMatrix"&&S.instanceMatrix)i=S.instanceMatrix;if(n==="instanceColor"&&S.instanceColor)i=S.instanceColor}if(i!==void 0){let{normalized:Z1,itemSize:q1}=i,J1=Z.get(i);if(J1===void 0)continue;let{buffer:X1,type:P1,bytesPerElement:L1}=J1,T1=P1===J.INT||P1===J.UNSIGNED_INT||i.gpuType===oZ;if(i.isInterleavedBufferAttribute){let V1=i.data,H0=V1.isInterleavedBuffer===!0?V1.stride:V1.itemSize,n1=i.offset;if(V1.isInstancedInterleavedBuffer||V1.isInstancedBufferAttribute){for(let d1=0;d1<c.locationSize;d1++)D(c.location+d1,V1.meshPerAttribute);if(S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=V1.meshPerAttribute*V1.count}else for(let d1=0;d1<c.locationSize;d1++)R(c.location+d1);J.bindBuffer(J.ARRAY_BUFFER,X1);for(let d1=0;d1<c.locationSize;d1++)I(c.location+d1,q1/c.locationSize,P1,Z1,H0*L1,(n1+q1/c.locationSize*d1)*L1,T1)}else{if(i.isInstancedBufferAttribute){for(let V1=0;V1<c.locationSize;V1++)D(c.location+V1,i.meshPerAttribute);if(S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=i.meshPerAttribute*i.count}else for(let V1=0;V1<c.locationSize;V1++)R(c.location+V1);J.bindBuffer(J.ARRAY_BUFFER,X1);for(let V1=0;V1<c.locationSize;V1++)I(c.location+V1,q1/c.locationSize,P1,Z1,q1*L1,q1/c.locationSize*V1*L1,T1)}}else if(h!==void 0){let Z1=h[n];if(Z1!==void 0)switch(Z1.length){case 2:J.vertexAttrib2fv(c.location,Z1);break;case 3:J.vertexAttrib3fv(c.location,Z1);break;case 4:J.vertexAttrib4fv(c.location,Z1);break;default:J.vertexAttrib1fv(c.location,Z1)}}}}z()}function k(){A();for(let S in K){let v=K[S];for(let f in v){let T=v[f];for(let y in T){let s=T[y];for(let h in s)G(s[h].object),delete s[h];delete T[y]}}delete K[S]}}function B(S){if(K[S.id]===void 0)return;let v=K[S.id];for(let f in v){let T=v[f];for(let y in T){let s=T[y];for(let h in s)G(s[h].object),delete s[h];delete T[y]}}delete K[S.id]}function q(S){for(let v in K){let f=K[v];for(let T in f){let y=f[T];if(y[S.id]===void 0)continue;let s=y[S.id];for(let h in s)G(s[h].object),delete s[h];delete y[S.id]}}}function V(S){for(let v in K){let f=K[v],T=S.isInstancedMesh===!0?S.id:0,y=f[T];if(y===void 0)continue;for(let s in y){let h=y[s];for(let n in h)G(h[n].object),delete h[n];delete y[s]}if(delete f[T],Object.keys(f).length===0)delete K[v]}}function A(){if(j(),H=!0,W===Q)return;W=Q,U(W.object)}function j(){Q.geometry=null,Q.program=null,Q.wireframe=!1}return{setup:Y,reset:A,resetDefaultState:j,dispose:k,releaseStatesOfGeometry:B,releaseStatesOfObject:V,releaseStatesOfProgram:q,initAttributes:M,enableAttribute:R,disableUnusedAttributes:z}}function vF(J,Z,$){let K;function Q(X){K=X}function W(X,U){J.drawArrays(K,X,U),$.update(U,K,1)}function H(X,U,G){if(G===0)return;J.drawArraysInstanced(K,X,U,G),$.update(U,K,G)}function Y(X,U,G){if(G===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,U,0,G);let F=0;for(let N=0;N<G;N++)F+=U[N];$.update(F,K,1)}this.setMode=Q,this.render=W,this.renderInstances=H,this.renderMultiDraw=Y}function yF(J,Z,$,K){let Q;function W(){if(Q!==void 0)return Q;if(Z.has("EXT_texture_filter_anisotropic")===!0){let q=Z.get("EXT_texture_filter_anisotropic");Q=J.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Q=0;return Q}function H(q){if(q!==_8&&K.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(q){let V=q===Y8&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(q!==n6&&q!==f6&&!V&&K.convert(q)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(q){if(q==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";q="mediump"}if(q==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)J0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=$.reversedDepthBuffer===!0&&Z.has("EXT_clip_control"),F=$.logarithmicDepthBuffer===!0&&E===!1;if($.reversedDepthBuffer===!0&&E===!1)J0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&E===!0)J0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let N=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),R=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),I=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=J.getParameter(J.MAX_SAMPLES),B=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:F,reversedDepthBuffer:E,maxTextures:N,maxVertexTextures:O,maxTextureSize:M,maxCubemapSize:R,maxAttributes:D,maxVertexUniforms:z,maxVaryings:I,maxFragmentUniforms:L,maxSamples:k,samples:B}}function xF(J){let Z=this,$=null,K=0,Q=!1,W=!1,H=new I6,Y=new W0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,F){let N=E.length!==0||F||K!==0||Q;return Q=F,K=E.length,N},this.beginShadows=function(){W=!0,G(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(E,F){$=G(E,F,0)},this.setState=function(E,F,N){let{clippingPlanes:O,clipIntersection:M,clipShadows:R}=E,D=J.get(E);if(!Q||O===null||O.length===0||W&&!R)if(W)G(null);else U();else{let z=W?0:K,I=z*4,L=D.clippingState||null;X.value=L,L=G(O,F,I,N);for(let k=0;k!==I;++k)L[k]=$[k];D.clippingState=L,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=z}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Z.numPlanes=K,Z.numIntersection=0}function G(E,F,N,O){let M=E!==null?E.length:0,R=null;if(M!==0){if(R=X.value,O!==!0||R===null){let D=N+M*4,z=F.matrixWorldInverse;if(Y.getNormalMatrix(z),R===null||R.length<D)R=new Float32Array(D);for(let I=0,L=N;I!==M;++I,L+=4)H.copy(E[I]).applyMatrix4(z,Y),H.normal.toArray(R,L),R[L+3]=H.constant}X.value=R,X.needsUpdate=!0}return Z.numPlanes=M,Z.numIntersection=0,R}}var zH=256,bF=3,hF=20,lH=256,uH=16,gF=3,pF=new g,mF=new U0;class D9{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qK(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Z=0,$=0.1,K=100,Q={}){let{size:W=256,position:H=pF}=Q,Y=this._renderer;this._setSize(W);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Z>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:E,autoClearDepth:F,autoClearStencil:N}=Y,O=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,O===null)J.background=Y.getClearColor(mF);let M=new W5($,K,U);if(M.position.copy(H),M.update(Y,J),Y.autoClear=G,Y.autoClearColor=E,Y.autoClearDepth=F,Y.autoClearStencil=N,J.background=O,Z>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Z);return this._applyPMREM(X),X}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Z){return Z>0?1-Math.sqrt(1-J/Z):0}_setSize(J){this._cubeSize=Math.max(zH,t9(J))}_fromTexture(J,Z){if(J.mapping===R7||J.mapping===a8)this._setSize(J.image.length===0?zH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Z||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Z=hJ(J,!1,!1),$=Math.log2(J)-bF;for(let K=0;K<=$;K++)Z.texture.mipmaps.push({width:J>>K,height:J>>K});return Z.texture.name="PMREM",Z.texture.isPMREMTexture=!0,Z}_getSourceTarget(J=!1){let Z=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Z||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=hJ(Z,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=lF(),this._integrationMaterial=uF();let Z=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Q=this._integrationMaterial.uniforms;Q.envMap.value=this._sourceTarget.texture,Q.sourceLod.value=Math.log2(Z/uH);for(let W=0;W<=$;W++){let H=D9.lodToRoughness(W,$);if(W>$-gF)Q.roughness.value=H,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let Y=H>0?Math.log2(Z)+0.5*Math.log2(6/(lH*Math.pow(H,4)))+0.5:0;K.roughness.value=H,K.lodBias.value=Y,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Z){if(this._blurMaterial===null)this._blurMaterial=dF();let $=this._blurMaterial,K=$.uniforms,Q=this._sourceTarget;K.sigma.value=Math.min(Z,Math.PI)/Math.SQRT2,K.envMap.value=Q.texture,this._cubeMapGenerator.render(J,0,$),K.envMap.value=J.texture,this._cubeMapGenerator.render(Q,0,$)}}function lF(){return O9("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lH}u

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
	`)}function uF(){return O9("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uH}},`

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
	`)}function dF(){return O9("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hF}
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
	`)}function cF(J){let Z=new WeakMap,$=new WeakMap,K=null;function Q(F,N=!1){if(F===null||F===void 0)return null;if(N)return H(F);return W(F)}function W(F){if(F&&F.isTexture){let N=F.mapping;if(N===o9||N===a9)if(Z.has(F)){let O=Z.get(F).texture;return Y(O,F.mapping)}else{let O=F.image;if(O&&O.height>0){let M=new gJ(O.height);return M.fromEquirectangularTexture(J,F),Z.set(F,M),F.addEventListener("dispose",U),Y(M.texture,F.mapping)}else return null}}return F}function H(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let N=F.mapping,O=N===o9||N===a9,M=N===R7||N===a8;if(O||M){let R=$.get(F),D=R!==void 0?R.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==D){if(K===null)K=new D9(J);return R=O?K.fromEquirectangular(F,R):K.fromCubemap(F,R),R.texture.pmremVersion=F.pmremVersion,$.set(F,R),R.texture}else if(R!==void 0)return R.texture;else{let z=F.image;if(O&&z&&z.height>0||M&&z&&X(z)){if(K===null)K=new D9(J);return R=O?K.fromEquirectangular(F):K.fromCubemap(F),R.texture.pmremVersion=F.pmremVersion,$.set(F,R),F.addEventListener("dispose",G),R.texture}else return null}}}return F}function Y(F,N){if(N===o9)F.mapping=R7;else if(N===a9)F.mapping=a8;return F}function X(F){let N=0,O=6;for(let M=0;M<O;M++)if(F[M]!==void 0)N++;return N===O}function U(F){let N=F.target;N.removeEventListener("dispose",U);let O=Z.get(N);if(O!==void 0)Z.delete(N),O.dispose()}function G(F){let N=F.target;N.removeEventListener("dispose",G);let O=$.get(N);if(O!==void 0)$.delete(N),O.dispose()}function E(){if(Z=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Q,dispose:E}}function nF(J){let Z={};function $(K){if(Z[K]!==void 0)return Z[K];let Q=J.getExtension(K);return Z[K]=Q,Q}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Q=$(K);if(Q===null)w6("WebGLRenderer: "+K+" extension not supported.");return Q}}}function sF(J,Z,$,K){let Q={},W=new WeakMap,H=new FinalizationRegistry((O)=>delete Q[O]);function Y(O){X(O.target)}function X(O){if(O.index!==null)Z.remove(O.index);for(let R in O.attributes)Z.remove(O.attributes[R]);O.removeEventListener("dispose",Y),delete Q[O.id],H.unregister(O);let M=W.get(O);if(M)Z.remove(M),W.delete(O);if(K.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function U(O,M){if(Q[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Q[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function G(O){let M=O.attributes;for(let R in M)Z.update(M[R],J.ARRAY_BUFFER)}function E(O){let M=O.index,R=O.attributes.position,D=0;if(R===void 0)return;let z=M!==null?M.count:R.count-1,L=new(R.count>=65535?G9:U9)(Math.ceil(z/3)*6,1),k=L.array;if(M!==null){let q=M.array;D=M.version;for(let V=0,A=0;V<z;V+=3){let j=q[V+0],S=q[V+1],v=q[V+2];k[A++]=j,k[A++]=S,k[A++]=S,k[A++]=v,k[A++]=v,k[A++]=j}}else{D=R.version;for(let q=0,V=0;q<z;q+=3){let A=q+0,j=q+1,S=q+2;k[V++]=A,k[V++]=j,k[V++]=j,k[V++]=S,k[V++]=S,k[V++]=A}}L.version=D;let B=W.get(O);if(B)Z.remove(B);W.set(O,L)}function F(O){let M=W.get(O);if(M){let R=O.index;if(R!==null){if(M.version<R.version)E(O)}}else E(O);return W.get(O)}function N(){for(let O in Q){let M=Q[O].deref();if(M!==void 0)X(M)}}return{get:U,update:G,getWireframeAttribute:F,dispose:N}}function iF(J,Z,$){let K;function Q(E){K=E}let W,H;function Y(E){W=E.type,H=E.bytesPerElement}function X(E,F){J.drawElements(K,F,W,E*H),$.update(F,K,1)}function U(E,F,N){if(N===0)return;J.drawElementsInstanced(K,F,W,E*H,N),$.update(F,K,N)}function G(E,F,N){if(N===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,F,0,W,E,0,N);let M=0;for(let R=0;R<N;R++)M+=F[R];$.update(M,K,1)}this.setMode=Q,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function oF(J){let Z={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(W,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(W/3);break;case J.LINES:$.lines+=Y*(W/2);break;case J.LINE_STRIP:$.lines+=Y*(W-1);break;case J.LINE_LOOP:$.lines+=Y*W;break;case J.POINTS:$.points+=Y*W;break;default:t1("WebGLInfo: Unknown draw mode:",H);break}}function Q(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Z,render:$,programs:null,autoReset:!0,reset:Q,update:K}}function aF(J,Z,$){let K=new WeakMap,Q=new j0;function W(H,Y,X){let U=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,E=G!==void 0?G.length:0,F=K.get(Y);if(F===void 0||F.count!==E){let A=function(){q.dispose(),K.delete(Y),Y.removeEventListener("dispose",A)};if(F!==void 0)F.texture.dispose();let N=Y.morphAttributes.position!==void 0,O=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,R=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],z=Y.morphAttributes.color||[],I=0;if(N===!0)I=1;if(O===!0)I=2;if(M===!0)I=3;let L=Y.attributes.position.count*I,k=1;if(L>Z.maxTextureSize)k=Math.ceil(L/Z.maxTextureSize),L=Z.maxTextureSize;let B=new Float32Array(L*k*4*E),q=new DJ(B,L,k,E);q.type=f6,q.needsUpdate=!0;let V=I*4;for(let j=0;j<E;j++){let S=R[j],v=D[j],f=z[j],T=L*k*4*j;for(let y=0;y<S.count;y++){let s=y*V;if(N===!0)Q.fromBufferAttribute(S,y),B[T+s+0]=Q.x,B[T+s+1]=Q.y,B[T+s+2]=Q.z,B[T+s+3]=0;if(O===!0)Q.fromBufferAttribute(v,y),B[T+s+4]=Q.x,B[T+s+5]=Q.y,B[T+s+6]=Q.z,B[T+s+7]=0;if(M===!0)Q.fromBufferAttribute(f,y),B[T+s+8]=Q.x,B[T+s+9]=Q.y,B[T+s+10]=Q.z,B[T+s+11]=f.itemSize===4?Q.w:1}}F={count:E,texture:q,size:new U1(L,k)},K.set(Y,F),Y.addEventListener("dispose",A)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let N=0;for(let M=0;M<U.length;M++)N+=U[M];let O=Y.morphTargetsRelative?1:1-N;X.getUniforms().setValue(J,"morphTargetBaseInfluence",O),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",F.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",F.size)}return{update:W}}function rF(J,Z,$,K,Q){let W=new WeakMap;function H(U){let G=Q.render.frame,E=U.geometry,F=Z.get(U,E);if(W.get(F)!==G)Z.update(F),W.set(F,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(W.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);W.set(U,G)}}if(U.isSkinnedMesh){let N=U.skeleton;if(W.get(N)!==G)N.update(),W.set(N,G)}return F}function Y(){W=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),K.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:Y}}var tF={[lZ]:"LINEAR_TONE_MAPPING",[uZ]:"REINHARD_TONE_MAPPING",[dZ]:"CINEON_TONE_MAPPING",[cZ]:"ACES_FILMIC_TONE_MAPPING",[sZ]:"AGX_TONE_MAPPING",[i9]:"NEUTRAL_TONE_MAPPING",[nZ]:"CUSTOM_TONE_MAPPING"};function eF(J,Z,$,K,Q,W){let H=new v6(Z,$,{type:J,depthBuffer:Q,stencilBuffer:W,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new Q6;G.setAttribute("position",new L0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new L0([0,2,0,0,2,0],2));let E=new r$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new m0(G,E),N=new fJ(-1,1,1,-1,0,1),O=null,M=null,R=!1,D,z=null,I=[],L=!1,k=performance.now();this.setSize=function(B,q){if(H.setSize(B,q),Y!==null)Y.setSize(B,q);if(X!==null)X.setSize(B,q);for(let V=0;V<I.length;V++){let A=I[V];if(A.setSize)A.setSize(B,q)}},this.setEffects=function(B){I=B,L=I.length>0&&I[0].isRenderPass===!0;let{width:q,height:V}=H;if(I.length>0&&Y===null)Y=new v6(q,V,{type:Y8,depthBuffer:!1,stencilBuffer:!1}),X=new v6(q,V,{type:Y8,depthBuffer:!1,stencilBuffer:!1});let A=Q===!0&&I.some((j)=>j.needsDepthTexture===!0);if(A!==(H.depthTexture!==null)){if(A===!0&&U===null){if(U=new e8(q,V),W===!0)U.format=P8,U.type=q7}H.dispose(),H.depthTexture=A?U:null,H.resolveDepthBuffer=A,H.storeMultisampledDepthBuffer=A}for(let j=0;j<I.length;j++){let S=I[j];if(S.setSize)S.setSize(q,V);if(A&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(U)}},this.begin=function(B,q){if(R)return!1;if(B.toneMapping===H8&&I.length===0)return!1;if(z=q,q!==null){let{width:V,height:A}=q;if(H.width!==V||H.height!==A)this.setSize(V,A)}if(L===!1)B.setRenderTarget(H);return D=B.toneMapping,B.toneMapping=H8,!0},this.hasRenderPass=function(){return L},this.end=function(B){B.toneMapping=D,R=!0;let q=performance.now(),V=(q-k)/1000;k=q;let A=H,j=Y;for(let S=0;S<I.length;S++){let v=I[S];if(v.enabled===!1)continue;if(v.render(B,j,A,V),v.needsSwap!==!1)A=j,j=j===Y?X:Y}if(O!==B.outputColorSpace||M!==B.toneMapping){if(O=B.outputColorSpace,M=B.toneMapping,E.defines={},q0.getTransfer(O)===T0)E.defines.SRGB_TRANSFER="";let S=tF[M];if(S)E.defines[S]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=A.texture,B.setRenderTarget(z),B.render(F,N),z=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();if(U!==null)U.dispose();G.dispose(),E.dispose()}}var dH=new Y6,cH=new e8(1,1),nH=new zJ(1),sH=new DJ,iH=new d$,oH=new LJ,IH=[],BH=[],kH=new Float32Array(16),CH=new Float32Array(9),_H=new Float32Array(4);function R9(J,Z,$){let K=J[0];if(K<=0||K>0)return J;let Q=Z*$,W=IH[Q];if(W===void 0)W=new Float32Array(Q),IH[Q]=W;if(Z!==0){K.toArray(W,0);for(let H=1,Y=0;H!==Z;++H)Y+=$,J[H].toArray(W,Y)}return W}function t0(J,Z){if(J.length!==Z.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Z[$])return!1;return!0}function e0(J,Z){for(let $=0,K=Z.length;$<K;$++)J[$]=Z[$]}function pJ(J,Z){let $=BH[Z];if($===void 0)$=new Int32Array(Z),BH[Z]=$;for(let K=0;K!==Z;++K)$[K]=J.allocateTextureUnit();return $}function JN(J,Z){let $=this.cache;if($[0]===Z)return;J.uniform1f(this.addr,Z),$[0]=Z}function ZN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),$[0]=Z.x,$[1]=Z.y}else{if(t0($,Z))return;J.uniform2fv(this.addr,Z),e0($,Z)}}function $N(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z}else if(Z.r!==void 0){if($[0]!==Z.r||$[1]!==Z.g||$[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),$[0]=Z.r,$[1]=Z.g,$[2]=Z.b}else{if(t0($,Z))return;J.uniform3fv(this.addr,Z),e0($,Z)}}function KN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z||$[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z,$[3]=Z.w}else{if(t0($,Z))return;J.uniform4fv(this.addr,Z),e0($,Z)}}function QN(J,Z){let $=this.cache,K=Z.elements;if(K===void 0){if(t0($,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),e0($,Z)}else{if(t0($,K))return;_H.set(K),J.uniformMatrix2fv(this.addr,!1,_H),e0($,K)}}function WN(J,Z){let $=this.cache,K=Z.elements;if(K===void 0){if(t0($,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),e0($,Z)}else{if(t0($,K))return;CH.set(K),J.uniformMatrix3fv(this.addr,!1,CH),e0($,K)}}function HN(J,Z){let $=this.cache,K=Z.elements;if(K===void 0){if(t0($,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),e0($,Z)}else{if(t0($,K))return;kH.set(K),J.uniformMatrix4fv(this.addr,!1,kH),e0($,K)}}function YN(J,Z){let $=this.cache;if(Z=Number(Z),$[0]===Z)return;J.uniform1i(this.addr,Z),$[0]=Z}function XN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),$[0]=Z.x,$[1]=Z.y}else{if(t0($,Z))return;J.uniform2iv(this.addr,Z),e0($,Z)}}function UN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z}else{if(t0($,Z))return;J.uniform3iv(this.addr,Z),e0($,Z)}}function GN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z||$[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z,$[3]=Z.w}else{if(t0($,Z))return;J.uniform4iv(this.addr,Z),e0($,Z)}}function EN(J,Z){let $=this.cache;if($[0]===Z)return;J.uniform1ui(this.addr,Z),$[0]=Z}function FN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),$[0]=Z.x,$[1]=Z.y}else{if(t0($,Z))return;J.uniform2uiv(this.addr,Z),e0($,Z)}}function NN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z}else{if(t0($,Z))return;J.uniform3uiv(this.addr,Z),e0($,Z)}}function DN(J,Z){let $=this.cache;if(Z.x!==void 0){if($[0]!==Z.x||$[1]!==Z.y||$[2]!==Z.z||$[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),$[0]=Z.x,$[1]=Z.y,$[2]=Z.z,$[3]=Z.w}else{if(t0($,Z))return;J.uniform4uiv(this.addr,Z),e0($,Z)}}function mJ(J){if(J.version===0)J.compareFunction=x$,J.needsUpdate=!0;return J}function ON(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=mJ(cH);else W=dH;$.setTexture2D(Z||W,Q)}function RN(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;$.setTexture3D(Z||iH,Q)}function qN(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=mJ(nH);else W=oH;$.setTextureCube(Z||W,Q)}function MN(J,Z,$){let K=this.cache,Q=$.allocateTextureUnit();if(K[0]!==Q)J.uniform1i(this.addr,Q),K[0]=Q;$.setTexture2DArray(Z||sH,Q)}function LN(J){switch(J){case 5126:return JN;case 35664:return ZN;case 35665:return $N;case 35666:return KN;case 35674:return QN;case 35675:return WN;case 35676:return HN;case 5124:case 35670:return YN;case 35667:case 35671:return XN;case 35668:case 35672:return UN;case 35669:case 35673:return GN;case 5125:return EN;case 36294:return FN;case 36295:return NN;case 36296:return DN;case 35678:case 36198:case 36298:case 36306:case 35682:return ON;case 35679:case 36299:case 36307:return RN;case 35680:case 36300:case 36308:case 36293:return qN;case 36289:case 36303:case 36311:case 36292:return MN}}function VN(J,Z){J.uniform1fv(this.addr,Z)}function zN(J,Z){let $=R9(Z,this.size,2);J.uniform2fv(this.addr,$)}function IN(J,Z){let $=R9(Z,this.size,3);J.uniform3fv(this.addr,$)}function BN(J,Z){let $=R9(Z,this.size,4);J.uniform4fv(this.addr,$)}function kN(J,Z){let $=R9(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function CN(J,Z){let $=R9(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function _N(J,Z){let $=R9(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function PN(J,Z){J.uniform1iv(this.addr,Z)}function AN(J,Z){J.uniform2iv(this.addr,Z)}function TN(J,Z){J.uniform3iv(this.addr,Z)}function wN(J,Z){J.uniform4iv(this.addr,Z)}function SN(J,Z){J.uniform1uiv(this.addr,Z)}function jN(J,Z){J.uniform2uiv(this.addr,Z)}function fN(J,Z){J.uniform3uiv(this.addr,Z)}function vN(J,Z){J.uniform4uiv(this.addr,Z)}function yN(J,Z,$){let K=this.cache,Q=Z.length,W=pJ($,Q);if(!t0(K,W))J.uniform1iv(this.addr,W),e0(K,W);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=mJ(cH);else H=dH;for(let Y=0;Y!==Q;++Y)$.setTexture2D(Z[Y]||H,W[Y])}function xN(J,Z,$){let K=this.cache,Q=Z.length,W=pJ($,Q);if(!t0(K,W))J.uniform1iv(this.addr,W),e0(K,W);for(let H=0;H!==Q;++H)$.setTexture3D(Z[H]||iH,W[H])}function bN(J,Z,$){let K=this.cache,Q=Z.length,W=pJ($,Q);if(!t0(K,W))J.uniform1iv(this.addr,W),e0(K,W);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=mJ(nH);else H=oH;for(let Y=0;Y!==Q;++Y)$.setTextureCube(Z[Y]||H,W[Y])}function hN(J,Z,$){let K=this.cache,Q=Z.length,W=pJ($,Q);if(!t0(K,W))J.uniform1iv(this.addr,W),e0(K,W);for(let H=0;H!==Q;++H)$.setTexture2DArray(Z[H]||sH,W[H])}function gN(J){switch(J){case 5126:return VN;case 35664:return zN;case 35665:return IN;case 35666:return BN;case 35674:return kN;case 35675:return CN;case 35676:return _N;case 5124:case 35670:return PN;case 35667:case 35671:return AN;case 35668:case 35672:return TN;case 35669:case 35673:return wN;case 5125:return SN;case 36294:return jN;case 36295:return fN;case 36296:return vN;case 35678:case 36198:case 36298:case 36306:case 35682:return yN;case 35679:case 36299:case 36307:return xN;case 35680:case 36300:case 36308:case 36293:return bN;case 36289:case 36303:case 36311:case 36292:return hN}}class aH{constructor(J,Z,$){this.id=J,this.addr=$,this.cache=[],this.type=Z.type,this.setValue=LN(Z.type)}}class rH{constructor(J,Z,$){this.id=J,this.addr=$,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=gN(Z.type)}}class tH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,$){let K=this.seq;for(let Q=0,W=K.length;Q!==W;++Q){let H=K[Q];H.setValue(J,Z[H.id],$)}}}var DK=/(\w+)(\])?(\[|\.)?/g;function PH(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function pN(J,Z,$){let K=J.name,Q=K.length;DK.lastIndex=0;while(!0){let W=DK.exec(K),H=DK.lastIndex,Y=W[1],X=W[2]==="]",U=W[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Q){PH($,U===void 0?new aH(Y,J,Z):new rH(Y,J,Z));break}else{let E=$.map[Y];if(E===void 0)E=new tH(Y),PH($,E);$=E}}}class X5{constructor(J,Z){this.seq=[],this.map={};let $=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let H=J.getActiveUniform(Z,W),Y=J.getUniformLocation(Z,H.name);pN(H,Y,this)}let K=[],Q=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(W);else Q.push(W);if(K.length>0)this.seq=K.concat(Q)}setValue(J,Z,$,K){let Q=this.map[Z];if(Q!==void 0)Q.setValue(J,$,K)}setOptional(J,Z,$){let K=Z[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Z,$,K){for(let Q=0,W=Z.length;Q!==W;++Q){let H=Z[Q],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,K)}}static seqWithValue(J,Z){let $=[];for(let K=0,Q=J.length;K!==Q;++K){let W=J[K];if(W.id in Z)$.push(W)}return $}}function AH(J,Z,$){let K=J.createShader(Z);return J.shaderSource(K,$),J.compileShader(K),K}var mN=37297,lN=0;function uN(J,Z){let $=J.split(`
`),K=[],Q=Math.max(Z-6,0),W=Math.min(Z+6,$.length);for(let H=Q;H<W;H++){let Y=H+1;K.push(`${Y===Z?">":" "} ${Y}: ${$[H]}`)}return K.join(`
`)}var TH=new W0;function dN(J){q0._getMatrix(TH,q0.workingColorSpace,J);let Z=`mat3( ${TH.elements.map(($)=>$.toFixed(4))} )`;switch(q0.getTransfer(J)){case f$:return[Z,"LinearTransferOETF"];case T0:return[Z,"sRGBTransferOETF"];default:return J0("WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function wH(J,Z,$){let K=J.getShaderParameter(Z,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Z)||"").trim();if(K&&W==="")return"";let H=/ERROR: 0:(\d+)/.exec(W);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+W+`

`+uN(J.getShaderSource(Z),Y)}else return W}function cN(J,Z){let $=dN(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nN={[lZ]:"Linear",[uZ]:"Reinhard",[dZ]:"Cineon",[cZ]:"ACESFilmic",[sZ]:"AgX",[i9]:"Neutral",[nZ]:"Custom"};function sN(J,Z){let $=nN[Z];if($===void 0)return J0("WebGLProgram: Unsupported toneMapping:",Z),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var bJ=new g;function iN(){q0.getLuminanceCoefficients(bJ);let J=bJ.x.toFixed(4),Z=bJ.y.toFixed(4),$=bJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function oN(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Y5).join(`
`)}function aN(J){let Z=[];for(let $ in J){let K=J[$];if(K===!1)continue;Z.push("#define "+$+" "+K)}return Z.join(`
`)}function rN(J,Z){let $={},K=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let Q=0;Q<K;Q++){let W=J.getActiveAttrib(Z,Q),H=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;$[H]={type:W.type,location:J.getAttribLocation(Z,H),locationSize:Y}}return $}function Y5(J){return J!==""}function SH(J,Z){let $=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Z.numSunLights).replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Z.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Z.numLightProbeGrids)}function jH(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var tN=/^[ \t]*#include +<([\w\d./]+)>/gm;function RK(J){return J.replace(tN,eN)}function eN(J,Z){let $=N0[Z];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Z+">");return RK($)}var JD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fH(J){return J.replace(JD,ZD)}function ZD(J,Z,$,K){let Q="";for(let W=parseInt(Z);W<parseInt($);W++)Q+=K.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return Q}function vH(J){let Z=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Z}var $D={[D7]:"SHADOWMAP_TYPE_PCF",[Q9]:"SHADOWMAP_TYPE_VSM"};function KD(J){return $D[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var QD={[a8]:"ENVMAP_MODE_REFRACTION"};function WD(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return QD[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var HD={[yW]:"ENVMAP_BLENDING_MULTIPLY",[xW]:"ENVMAP_BLENDING_MIX",[bW]:"ENVMAP_BLENDING_ADD"};function YD(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return HD[J.combine]||"ENVMAP_BLENDING_NONE"}function XD(J,Z,$,K){let Q=J.getContext(),W=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=KD($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=WD($),E=YD($),F=oN($),N=aN(W),O=Q.createProgram(),M,R,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(Y5).join(`
`),M.length>0)M+=`
`;if(R=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(Y5).join(`
`),R.length>0)R+=`
`}else M=[vH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Y5).join(`
`),R=[vH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==H8?"#define TONE_MAPPING":"",$.toneMapping!==H8?N0.tonemapping_pars_fragment:"",$.toneMapping!==H8?sN("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",N0.colorspace_pars_fragment,cN("linearToOutputTexel",$.outputColorSpace),iN(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(Y5).join(`
`);if(H=RK(H),H=SH(H,$),H=jH(H,$),Y=RK(Y),Y=SH(Y,$),Y=jH(Y,$),H=fH(H),Y=fH(Y),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,M=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,R=["#define varying in",$.glslVersion===b$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===b$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R;let z=D+M+H,I=D+R+Y,L=AH(Q,Q.VERTEX_SHADER,z),k=AH(Q,Q.FRAGMENT_SHADER,I);if(Q.attachShader(O,L),Q.attachShader(O,k),$.index0AttributeName!==void 0)Q.bindAttribLocation(O,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Q.bindAttribLocation(O,0,"position");Q.linkProgram(O);function B(j){if(J.debug.checkShaderErrors){let S=Q.getProgramInfoLog(O)||"",v=Q.getShaderInfoLog(L)||"",f=Q.getShaderInfoLog(k)||"",T=S.trim(),y=v.trim(),s=f.trim(),h=!0,n=!0;if(Q.getProgramParameter(O,Q.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Q,O,L,k);else{let c=wH(Q,L,"vertex"),i=wH(Q,k,"fragment");t1("WebGLProgram: Shader Error "+Q.getError()+" - VALIDATE_STATUS "+Q.getProgramParameter(O,Q.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+T+`
`+c+`
`+i)}else if(T!=="")J0("WebGLProgram: Program Info Log:",T);else if(y===""||s==="")n=!1;if(n)j.diagnostics={runnable:h,programLog:T,vertexShader:{log:y,prefix:M},fragmentShader:{log:s,prefix:R}}}Q.deleteShader(L),Q.deleteShader(k),q=new X5(Q,O),V=rN(Q,O)}let q;this.getUniforms=function(){if(q===void 0)B(this);return q};let V;this.getAttributes=function(){if(V===void 0)B(this);return V};let A=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=Q.getProgramParameter(O,mN);return A},this.destroy=function(){K.releaseStatesOfProgram(this),Q.deleteProgram(O),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=lN++,this.cacheKey=Z,this.usedTimes=1,this.program=O,this.vertexShader=L,this.fragmentShader=k,this}var UD=0;class eH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Z,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let $ of Z)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,$=Z.get(J);if($===void 0)$=new Set,Z.set(J,$);return $}_getShaderStage(J){let Z=this.shaderCache,$=Z.get(J);if($===void 0)$=new JY(J),Z.set(J,$);return $}}class JY{constructor(J){this.id=UD++,this.code=J,this.usedTimes=0}}function GD(J){return J===L7||J===EJ||J===FJ}function ED(J,Z,$,K,Q,W){let H=new J5,Y=new eH,X=new Set,U=[],G=new Map,E=K.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function N(q){if(X.add(q),q===0)return"uv";return`uv${q}`}function O(q,V,A,j,S,v){let f=j.fog,T=S.geometry,y=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?j.environment:null,s=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,h=Z.get(q.envMap||y,s),n=F[q.type],c=K.precision;if(q.precision!==null){if(c=K.getMaxPrecision(q.precision),c!==q.precision)J0("WebGLProgram.getParameters:",q.precision,"not supported, using",c,"instead.")}let i=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Z1=i!==void 0?i.length:0,q1=0;if(T.morphAttributes.position!==void 0)q1=1;if(T.morphAttributes.normal!==void 0)q1=2;if(T.morphAttributes.color!==void 0)q1=3;let J1,X1,P1,L1;if(n){let w1=U8[n];J1=w1.vertexShader,X1=w1.fragmentShader}else{J1=q.vertexShader,X1=q.fragmentShader;let w1=Y.getVertexShaderStage(q),K0=Y.getFragmentShaderStage(q);Y.update(q,w1,K0),P1=w1.id,L1=K0.id}let T1=J.getRenderTarget(),V1=J.state.buffers.depth.getReversed(),H0=S.isInstancedMesh===!0,n1=S.isBatchedMesh===!0,d1=!!q.map,F0=!!q.matcap,K1=!!h,N1=K1&&h.isPMREMTexture===!0,E1=!!q.aoMap,f1=!!q.lightMap,S1=!!q.bumpMap&&q.wireframe===!1,s1=!!q.normalMap,c1=!!q.displacementMap,$0=!!q.emissiveMap,Y0=!!q.metalnessMap,z0=!!q.roughnessMap,m=q.anisotropy>0,I0=q.clearcoat>0,e1=q.diffuseRoughness>0,w0=q.dispersion>0,G1=q.retroreflectivity>0,B0=q.iridescence>0,o1=q.sheen>0,r1=q.transmission>0,b0=m&&!!q.anisotropyMap,w=I0&&!!q.clearcoatMap,C=I0&&!!q.clearcoatNormalMap,u=I0&&!!q.clearcoatRoughnessMap,W1=e1&&!!q.diffuseRoughnessMap,$1=B0&&!!q.iridescenceMap,M1=B0&&!!q.iridescenceThicknessMap,B1=o1&&!!q.sheenColorMap,r=o1&&!!q.sheenRoughnessMap,e=!!q.specularMap,R1=!!q.specularColorMap,i1=!!q.specularIntensityMap,b=r1&&!!q.transmissionMap,t=r1&&!!q.thicknessMap,Q1=!!q.gradientMap,D1=!!q.alphaMap,A1=q.alphaTest>0,k1=!!q.alphaHash,y1=!!q.extensions,F1=H8;if(q.toneMapped){if(T1===null||T1.isXRRenderTarget===!0)F1=J.toneMapping}let Z0=N1?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,p1={shaderID:n,shaderType:q.type,shaderName:q.name,vertexShader:J1,fragmentShader:X1,defines:q.defines,customVertexShaderID:P1,customFragmentShaderID:L1,isRawShaderMaterial:q.isRawShaderMaterial===!0,glslVersion:q.glslVersion,precision:c,batching:n1,batchingColor:n1&&S._colorsTexture!==null,instancing:H0,instancingColor:H0&&S.instanceColor!==null,instancingMorph:H0&&S.morphTexture!==null,outputColorSpace:T1===null?J.outputColorSpace:T1.isXRRenderTarget===!0?T1.texture.colorSpace:q0.workingColorSpace,alphaToCoverage:!!q.alphaToCoverage,map:d1,matcap:F0,envMap:K1,envMapMode:K1&&h.mapping,envMapPMREM:N1,envMapMaxLod:N1?Z0.length-1:null,envMapSize:N1?Z0[0].width:null,aoMap:E1,lightMap:f1,bumpMap:S1,normalMap:s1,displacementMap:c1,emissiveMap:$0,normalMapObjectSpace:s1&&q.normalMapType===sW,normalMapTangentSpace:s1&&q.normalMapType===S$,packedNormalMap:s1&&q.normalMapType===S$&&GD(q.normalMap.format),metalnessMap:Y0,roughnessMap:z0,anisotropy:m,anisotropyMap:b0,clearcoat:I0,clearcoatMap:w,clearcoatNormalMap:C,clearcoatRoughnessMap:u,diffuseRoughness:e1,diffuseRoughnessMap:W1,dispersion:w0,retroreflection:G1,iridescence:B0,iridescenceMap:$1,iridescenceThicknessMap:M1,sheen:o1,sheenColorMap:B1,sheenRoughnessMap:r,specularMap:e,specularColorMap:R1,specularIntensityMap:i1,transmission:r1,transmissionMap:b,thicknessMap:t,gradientMap:Q1,opaque:q.transparent===!1&&q.blending===s9&&q.alphaToCoverage===!1,alphaMap:D1,alphaTest:A1,alphaHash:k1,combine:q.combine,mapUv:d1&&N(q.map.channel),aoMapUv:E1&&N(q.aoMap.channel),lightMapUv:f1&&N(q.lightMap.channel),bumpMapUv:S1&&N(q.bumpMap.channel),normalMapUv:s1&&N(q.normalMap.channel),displacementMapUv:c1&&N(q.displacementMap.channel),emissiveMapUv:$0&&N(q.emissiveMap.channel),metalnessMapUv:Y0&&N(q.metalnessMap.channel),roughnessMapUv:z0&&N(q.roughnessMap.channel),anisotropyMapUv:b0&&N(q.anisotropyMap.channel),clearcoatMapUv:w&&N(q.clearcoatMap.channel),clearcoatNormalMapUv:C&&N(q.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:u&&N(q.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W1&&N(q.diffuseRoughnessMap.channel),iridescenceMapUv:$1&&N(q.iridescenceMap.channel),iridescenceThicknessMapUv:M1&&N(q.iridescenceThicknessMap.channel),sheenColorMapUv:B1&&N(q.sheenColorMap.channel),sheenRoughnessMapUv:r&&N(q.sheenRoughnessMap.channel),specularMapUv:e&&N(q.specularMap.channel),specularColorMapUv:R1&&N(q.specularColorMap.channel),specularIntensityMapUv:i1&&N(q.specularIntensityMap.channel),transmissionMapUv:b&&N(q.transmissionMap.channel),thicknessMapUv:t&&N(q.thicknessMap.channel),alphaMapUv:D1&&N(q.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(s1||m),vertexNormals:!!T.attributes.normal,vertexColors:q.vertexColors,vertexAlphas:q.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!T.attributes.uv&&(d1||D1),fog:!!f,useFog:q.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:q.wireframe===!1&&(q.flatShading===!0||T.attributes.normal===void 0&&s1===!1&&(q.isMeshLambertMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isMeshPhysicalMaterial)),sizeAttenuation:q.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:V1,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Z1,morphTextureStride:q1,numSunLights:V.sun.length,numDirLights:V.directional.length,numPointLights:V.point.length,numSpotLights:V.spot.length,numSpotLightMaps:V.spotLightMap.length,numRectAreaLights:V.rectArea.length,numHemiLights:V.hemi.length,numSunLightShadows:V.sunShadowMap.length,numDirLightShadows:V.directionalShadowMap.length,numPointLightShadows:V.pointShadowMap.length,numSpotLightShadows:V.spotShadowMap.length,numSpotLightShadowsWithMaps:V.numSpotLightShadowsWithMaps,numLightProbeGrids:v.filter((w1)=>w1.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:q.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:F1,decodeVideoTexture:d1&&q.map.isVideoTexture===!0&&q0.getTransfer(q.map.colorSpace)===T0,decodeVideoTextureEmissive:$0&&q.emissiveMap.isVideoTexture===!0&&q0.getTransfer(q.emissiveMap.colorSpace)===T0,premultipliedAlpha:q.premultipliedAlpha,doubleSided:q.side===X6,flipSided:q.side===K6,useDepthPacking:q.depthPacking>=0,depthPacking:q.depthPacking||0,index0AttributeName:q.index0AttributeName,extensionClipCullDistance:y1&&q.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(y1&&q.extensions.multiDraw===!0||n1)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:q.customProgramCacheKey()};return p1.vertexUv1s=X.has(1),p1.vertexUv2s=X.has(2),p1.vertexUv3s=X.has(3),X.clear(),p1}function M(q){let V=[];if(q.shaderID)V.push(q.shaderID);else V.push(q.customVertexShaderID),V.push(q.customFragmentShaderID);if(q.defines!==void 0)for(let A in q.defines)V.push(A),V.push(q.defines[A]);if(q.isRawShaderMaterial===!1)R(V,q),D(V,q);return V.push(q.customProgramCacheKey),V.join()}function R(q,V){q.push(V.precision),q.push(V.outputColorSpace),q.push(V.envMapMode),q.push(V.envMapPMREM),q.push(V.envMapMaxLod),q.push(V.envMapSize),q.push(V.mapUv),q.push(V.alphaMapUv),q.push(V.lightMapUv),q.push(V.aoMapUv),q.push(V.bumpMapUv),q.push(V.normalMapUv),q.push(V.displacementMapUv),q.push(V.emissiveMapUv),q.push(V.metalnessMapUv),q.push(V.roughnessMapUv),q.push(V.anisotropyMapUv),q.push(V.clearcoatMapUv),q.push(V.clearcoatNormalMapUv),q.push(V.clearcoatRoughnessMapUv),q.push(V.diffuseRoughnessMapUv),q.push(V.iridescenceMapUv),q.push(V.iridescenceThicknessMapUv),q.push(V.sheenColorMapUv),q.push(V.sheenRoughnessMapUv),q.push(V.specularMapUv),q.push(V.specularColorMapUv),q.push(V.specularIntensityMapUv),q.push(V.transmissionMapUv),q.push(V.thicknessMapUv),q.push(V.combine),q.push(V.fogExp2),q.push(V.sizeAttenuation),q.push(V.morphTargetsCount),q.push(V.numSunLights),q.push(V.numDirLights),q.push(V.numPointLights),q.push(V.numSpotLights),q.push(V.numSpotLightMaps),q.push(V.numHemiLights),q.push(V.numRectAreaLights),q.push(V.numSunLightShadows),q.push(V.numDirLightShadows),q.push(V.numPointLightShadows),q.push(V.numSpotLightShadows),q.push(V.numSpotLightShadowsWithMaps),q.push(V.numLightProbeGrids),q.push(V.shadowMapType),q.push(V.toneMapping),q.push(V.numClippingPlanes),q.push(V.numClipIntersection),q.push(V.depthPacking)}function D(q,V){if(H.disableAll(),V.instancing)H.enable(0);if(V.instancingColor)H.enable(1);if(V.instancingMorph)H.enable(2);if(V.matcap)H.enable(3);if(V.envMap)H.enable(4);if(V.normalMapObjectSpace)H.enable(5);if(V.normalMapTangentSpace)H.enable(6);if(V.clearcoat)H.enable(7);if(V.iridescence)H.enable(8);if(V.alphaTest)H.enable(9);if(V.vertexColors)H.enable(10);if(V.vertexAlphas)H.enable(11);if(V.vertexUv1s)H.enable(12);if(V.vertexUv2s)H.enable(13);if(V.vertexUv3s)H.enable(14);if(V.vertexTangents)H.enable(15);if(V.anisotropy)H.enable(16);if(V.alphaHash)H.enable(17);if(V.batching)H.enable(18);if(V.dispersion)H.enable(19);if(V.retroreflection)H.enable(24);if(V.diffuseRoughness)H.enable(25);if(V.batchingColor)H.enable(20);if(V.gradientMap)H.enable(21);if(V.packedNormalMap)H.enable(22);if(V.vertexNormals)H.enable(23);if(q.push(H.mask),H.disableAll(),V.fog)H.enable(0);if(V.useFog)H.enable(1);if(V.flatShading)H.enable(2);if(V.logarithmicDepthBuffer)H.enable(3);if(V.reversedDepthBuffer)H.enable(4);if(V.skinning)H.enable(5);if(V.morphTargets)H.enable(6);if(V.morphNormals)H.enable(7);if(V.morphColors)H.enable(8);if(V.premultipliedAlpha)H.enable(9);if(V.shadowMapEnabled)H.enable(10);if(V.doubleSided)H.enable(11);if(V.flipSided)H.enable(12);if(V.useDepthPacking)H.enable(13);if(V.dithering)H.enable(14);if(V.transmission)H.enable(15);if(V.sheen)H.enable(16);if(V.opaque)H.enable(17);if(V.pointsUvs)H.enable(18);if(V.decodeVideoTexture)H.enable(19);if(V.decodeVideoTextureEmissive)H.enable(20);if(V.alphaToCoverage)H.enable(21);if(V.numLightProbeGrids>0)H.enable(22);if(V.hasPositionAttribute)H.enable(23);q.push(H.mask)}function z(q){let V=F[q.type],A;if(V){let j=U8[V];A=EH.clone(j.uniforms)}else A=q.uniforms;return A}function I(q,V){let A=G.get(V);if(A!==void 0)++A.usedTimes;else A=new XD(J,V,q,Q),U.push(A),G.set(V,A);return A}function L(q){if(--q.usedTimes===0){let V=U.indexOf(q);U[V]=U[U.length-1],U.pop(),G.delete(q.cacheKey),q.destroy()}}function k(q){Y.remove(q)}function B(){Y.dispose()}return{getParameters:O,getProgramCacheKey:M,getUniforms:z,acquireProgram:I,releaseProgram:L,releaseShaderCache:k,programs:U,dispose:B}}function FD(){let J=new WeakMap;function Z(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function K(H){J.delete(H)}function Q(H,Y,X){J.get(H)[Y]=X}function W(){J=new WeakMap}return{has:Z,get:$,remove:K,update:Q,dispose:W}}function ND(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.materialVariant!==Z.materialVariant)return J.materialVariant-Z.materialVariant;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function yH(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function xH(){let J=[],Z=0,$=[],K=[],Q=[];function W(){Z=0,$.length=0,K.length=0,Q.length=0}function H(F){let N=0;if(F.isInstancedMesh)N+=2;if(F.isSkinnedMesh)N+=1;return N}function Y(F,N,O,M,R,D){let z=J[Z];if(z===void 0)z={id:F.id,object:F,geometry:N,material:O,materialVariant:H(F),groupOrder:M,renderOrder:F.renderOrder,z:R,group:D},J[Z]=z;else z.id=F.id,z.object=F,z.geometry=N,z.material=O,z.materialVariant=H(F),z.groupOrder=M,z.renderOrder=F.renderOrder,z.z=R,z.group=D;return Z++,z}function X(F,N,O,M,R,D,z){if(z.reversedDepth===!0)R=-R;let I=Y(F,N,O,M,R,D);if(O.transmission>0)K.push(I);else if(O.transparent===!0)Q.push(I);else $.push(I)}function U(F,N,O,M,R,D){let z=Y(F,N,O,M,R,D);if(O.transmission>0)K.unshift(z);else if(O.transparent===!0)Q.unshift(z);else $.unshift(z)}function G(F,N){if($.length>1)$.sort(F||ND);if(K.length>1)K.sort(N||yH);if(Q.length>1)Q.sort(N||yH)}function E(){for(let F=Z,N=J.length;F<N;F++){let O=J[F];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:K,transparent:Q,init:W,push:X,unshift:U,finish:E,sort:G}}function DD(){let J=new WeakMap;function Z(K,Q){let W=J.get(K),H;if(W===void 0)H=new xH,J.set(K,[H]);else if(Q>=W.length)H=new xH,W.push(H);else H=W[Q];return H}function $(){J=new WeakMap}return{get:Z,dispose:$}}function OD(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let $;switch(Z.type){case"SunLight":case"DirectionalLight":$={direction:new g,color:new U0};break;case"SpotLight":$={position:new g,direction:new g,color:new U0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new g,color:new U0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new g,skyColor:new U0,groundColor:new U0};break;case"RectAreaLight":$={color:new U0,position:new g,halfWidth:new g,halfHeight:new g};break}return J[Z.id]=$,$}}}function RD(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let $;switch(Z.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U1};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U1};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U1,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=$,$}}}var qD=0;function MD(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function LD(J){let Z=new OD,$=RD(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Q=new g,W=new P0,H=new P0;function Y(U){let G=0,E=0,F=0,N=0,O=0,M=0,R=0,D=0,z=0,I=0,L=0,k=0,B=0,q=0,V=0,A=0;U.sort(MD);for(let S=0,v=U.length;S<v;S++){let f=U[S],T=f.color,y=f.intensity,s=f.distance,h=null;if(f.shadow&&f.shadow.map)if(f.shadow.map.texture.format===L7)h=f.shadow.map.texture;else h=f.shadow.map.depthTexture||f.shadow.map.texture;if(f.isAmbientLight)G+=T.r*y,E+=T.g*y,F+=T.b*y;else if(f.isSunLight){let n=Z.get(f);if(n.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,i=$.get(f);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),K.sunShadow[O]=i,K.sunShadowMap[O]=h;let Z1=c.getViewportCount();for(let q1=0;q1<Z1;q1++)K.sunShadowMatrix[M+q1]=c.getMatrix(q1),K.sunShadowCascade[M+q1]=c._cascadeData[q1];M+=Z1,O++}K.sun[N]=n,N++}else if(f.isDirectionalLight){let n=Z.get(f);if(n.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let c=f.shadow,i=$.get(f);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize=c.mapSize,K.directionalShadow[R]=i,K.directionalShadowMap[R]=h,K.directionalShadowMatrix[R]=f.shadow.matrix,k++}K.directional[R]=n,R++}else if(f.isSpotLight){let n=Z.get(f);n.position.setFromMatrixPosition(f.matrixWorld),n.color.copy(T).multiplyScalar(y),n.distance=s,n.coneCos=Math.cos(f.angle),n.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),n.decay=f.decay,K.spot[z]=n;let c=f.shadow;if(f.map){if(K.spotLightMap[V]=f.map,V++,c.updateMatrices(f),f.castShadow)A++}if(K.spotLightMatrix[z]=c.matrix,f.castShadow){let i=$.get(f);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize=c.mapSize,K.spotShadow[z]=i,K.spotShadowMap[z]=h,q++}z++}else if(f.isRectAreaLight){let n=Z.get(f);n.color.copy(T).multiplyScalar(y),n.halfWidth.set(f.width*0.5,0,0),n.halfHeight.set(0,f.height*0.5,0),K.rectArea[I]=n,I++}else if(f.isPointLight){let n=Z.get(f);if(n.color.copy(f.color).multiplyScalar(f.intensity),n.distance=f.distance,n.decay=f.decay,f.castShadow){let c=f.shadow,i=$.get(f);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize=c.mapSize,i.shadowCameraNear=c.camera.near,i.shadowCameraFar=c.camera.far,K.pointShadow[D]=i,K.pointShadowMap[D]=h,K.pointShadowMatrix[D]=f.shadow.matrix,B++}K.point[D]=n,D++}else if(f.isHemisphereLight){let n=Z.get(f);n.skyColor.copy(f.color).multiplyScalar(y),n.groundColor.copy(f.groundColor).multiplyScalar(y),K.hemi[L]=n,L++}}if(I>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=v1.LTC_FLOAT_1,K.rectAreaLTC2=v1.LTC_FLOAT_2;else K.rectAreaLTC1=v1.LTC_HALF_1,K.rectAreaLTC2=v1.LTC_HALF_2;K.ambient[0]=G,K.ambient[1]=E,K.ambient[2]=F;let j=K.hash;if(j.sunLength!==N||j.directionalLength!==R||j.pointLength!==D||j.spotLength!==z||j.rectAreaLength!==I||j.hemiLength!==L||j.numSunShadows!==O||j.numDirectionalShadows!==k||j.numPointShadows!==B||j.numSpotShadows!==q||j.numSpotMaps!==V)K.sun.length=N,K.directional.length=R,K.spot.length=z,K.rectArea.length=I,K.point.length=D,K.hemi.length=L,K.sunShadow.length=O,K.sunShadowMap.length=O,K.sunShadowMatrix.length=M,K.sunShadowCascade.length=M,K.directionalShadow.length=k,K.directionalShadowMap.length=k,K.directionalShadowMatrix.length=k,K.pointShadow.length=B,K.pointShadowMap.length=B,K.pointShadowMatrix.length=B,K.spotShadow.length=q,K.spotShadowMap.length=q,K.spotLightMatrix.length=q+V-A,K.spotLightMap.length=V,K.numSpotLightShadowsWithMaps=A,j.sunLength=N,j.directionalLength=R,j.pointLength=D,j.spotLength=z,j.rectAreaLength=I,j.hemiLength=L,j.numSunShadows=O,j.numDirectionalShadows=k,j.numPointShadows=B,j.numSpotShadows=q,j.numSpotMaps=V,K.version=qD++}function X(U,G){let E=0,F=0,N=0,O=0,M=0,R=0,D=G.matrixWorldInverse;for(let z=0,I=U.length;z<I;z++){let L=U[z];if(L.isSunLight){let k=K.sun[E];k.direction.setFromMatrixPosition(L.matrixWorld),k.direction.transformDirection(D),E++}else if(L.isDirectionalLight){let k=K.directional[F];k.direction.setFromMatrixPosition(L.matrixWorld),Q.setFromMatrixPosition(L.target.matrixWorld),k.direction.sub(Q),k.direction.transformDirection(D),F++}else if(L.isSpotLight){let k=K.spot[O];k.position.setFromMatrixPosition(L.matrixWorld),k.position.applyMatrix4(D),k.direction.setFromMatrixPosition(L.matrixWorld),Q.setFromMatrixPosition(L.target.matrixWorld),k.direction.sub(Q),k.direction.transformDirection(D),O++}else if(L.isRectAreaLight){let k=K.rectArea[M];k.position.setFromMatrixPosition(L.matrixWorld),k.position.applyMatrix4(D),H.identity(),W.copy(L.matrixWorld),W.premultiply(D),H.extractRotation(W),k.halfWidth.set(L.width*0.5,0,0),k.halfHeight.set(0,L.height*0.5,0),k.halfWidth.applyMatrix4(H),k.halfHeight.applyMatrix4(H),M++}else if(L.isPointLight){let k=K.point[N];k.position.setFromMatrixPosition(L.matrixWorld),k.position.applyMatrix4(D),N++}else if(L.isHemisphereLight){let k=K.hemi[R];k.direction.setFromMatrixPosition(L.matrixWorld),k.direction.transformDirection(D),R++}}}return{setup:Y,setupView:X,state:K}}function bH(J){let Z=new LD(J),$=[],K=[],Q=[];function W(E){G.camera=E,$.length=0,K.length=0,Q.length=0}function H(E){if(E.isLightProbeGrid)Q.push(E);else $.push(E)}function Y(E){K.push(E)}function X(){Z.setup($),Q.sort((E,F)=>E.priority-F.priority||E.id-F.id)}function U(E){Z.setupView($,E)}let G={lightsArray:$,shadowsArray:K,lightProbeGridArray:Q,camera:null,lights:Z,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:G,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function VD(J){let Z=new WeakMap;function $(Q,W=0){let H=Z.get(Q),Y;if(H===void 0)Y=new bH(J),Z.set(Q,[Y]);else if(W>=H.length)Y=new bH(J),H.push(Y);else Y=H[W];return Y}function K(){Z=new WeakMap}return{get:$,dispose:K}}var zD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ID=`uniform sampler2D shadow_pass;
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
}`,BD=[new g(1,0,0),new g(-1,0,0),new g(0,1,0),new g(0,-1,0),new g(0,0,1),new g(0,0,-1)],kD=[new g(0,-1,0),new g(0,-1,0),new g(0,0,1),new g(0,0,-1),new g(0,-1,0),new g(0,-1,0)],hH=new P0,H5=new g,OK=new g;function CD(J,Z,$){let K=new F7,Q=new U1,W=new U1,H=new j0,Y=new t$,X=new e$,U={},G=$.maxTextureSize,E={[W9]:K6,[K6]:W9,[X6]:X6},F=new i6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U1},radius:{value:4}},vertexShader:zD,fragmentShader:ID}),N=F.clone();N.defines.HORIZONTAL_PASS=1;let O=new Q6;O.setAttribute("position",new S6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new m0(O,F),R=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D7;let D=this.type;this.render=function(B,q,V){if(R.enabled===!1)return;if(R.autoUpdate===!1&&R.needsUpdate===!1)return;if(B.length===0)return;if(this.type===YW)J0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=D7;let A=J.getRenderTarget(),j=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),v=J.state;if(v.setBlending(O7),v.buffers.depth.getReversed()===!0)v.buffers.color.setClear(0,0,0,0);else v.buffers.color.setClear(1,1,1,1);v.buffers.depth.setTest(!0),v.setScissorTest(!1);let f=D!==this.type;if(f)q.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((y)=>y.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,y=B.length;T<y;T++){let s=B[T],h=s.shadow;if(h===void 0){J0("WebGLShadowMap:",s,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;Q.copy(h.mapSize);let n=h.getFrameExtents();if(Q.multiply(n),W.copy(h.mapSize),Q.x>G||Q.y>G){if(Q.x>G)W.x=Math.floor(G/n.x),Q.x=W.x*n.x,h.mapSize.x=W.x;if(Q.y>G)W.y=Math.floor(G/n.y),Q.y=W.y*n.y,h.mapSize.y=W.y}let c=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=c,h.map===null||f===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===Q9){if(s.isPointLight){J0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new v6(Q.x,Q.y,{format:L7,type:Y8,minFilter:j6,magFilter:j6,generateMipmaps:!1}),h.map.texture.name=s.name+".shadowMap",h.map.depthTexture=new e8(Q.x,Q.y,f6),h.map.depthTexture.name=s.name+".shadowMapDepth",h.map.depthTexture.format=M7,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=k6,h.map.depthTexture.magFilter=k6}else{if(s.isPointLight)h.map=new gJ(Q.x),h.map.depthTexture=new zJ(Q.x,r8);else h.map=new v6(Q.x,Q.y),h.map.depthTexture=new e8(Q.x,Q.y,r8);if(h.map.depthTexture.name=s.name+".shadowMap",h.map.depthTexture.format=M7,this.type===D7)h.map.depthTexture.compareFunction=c?y$:v$,h.map.depthTexture.minFilter=j6,h.map.depthTexture.magFilter=j6;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=k6,h.map.depthTexture.magFilter=k6}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==Q.x||h.map.height!==Q.y))h.map.setSize(Q.x,Q.y);let i=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(s.isPointLight!==!0)h.updateMatrices(s,V);let Z1=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:V.layers;for(let q1=0;q1<i;q1++){let J1=h.getCamera(q1);if(s.isPointLight){let{camera:X1,matrix:P1}=h,L1=s.distance||X1.far;if(L1!==X1.far)X1.far=L1,X1.updateProjectionMatrix();H5.setFromMatrixPosition(s.matrixWorld),X1.position.copy(H5),OK.copy(X1.position),OK.add(BD[q1]),X1.up.copy(kD[q1]),X1.lookAt(OK),X1.updateMatrixWorld(),P1.makeTranslation(-H5.x,-H5.y,-H5.z),hH.multiplyMatrices(X1.projectionMatrix,X1.matrixWorldInverse),h._frustum.setFromProjectionMatrix(hH,X1.coordinateSystem,X1.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,q1),J.clear();else{if(q1===0)J.setRenderTarget(h.map),J.clear();let X1=h.getViewport(q1);H.set(W.x*X1.x,W.y*X1.y,W.x*X1.z,W.y*X1.w),v.viewport(H)}K=h.getFrustum(q1),L(q,V,J1,s,Z1,this.type)}if(h.isPointLightShadow!==!0&&this.type===Q9)z(h,V);h.needsUpdate=!1}D=this.type,R.needsUpdate=!1,J.setRenderTarget(A,j,S)};function z(B,q){let V=Z.update(M);if(F.defines.VSM_SAMPLES!==B.blurSamples)F.defines.VSM_SAMPLES=B.blurSamples,N.defines.VSM_SAMPLES=B.blurSamples,F.needsUpdate=!0,N.needsUpdate=!0;if(B.mapPass===null)B.mapPass=new v6(Q.x,Q.y,{format:L7,type:Y8});else if(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)B.mapPass.setSize(B.map.width,B.map.height);F.uniforms.shadow_pass.value=B.map.depthTexture,F.uniforms.resolution.value.set(B.map.width,B.map.height),F.uniforms.radius.value=B.radius,J.setRenderTarget(B.mapPass),J.clear(),J.renderBufferDirect(q,null,V,F,M,null),N.uniforms.shadow_pass.value=B.mapPass.texture,N.uniforms.resolution.value.set(B.map.width,B.map.height),N.uniforms.radius.value=B.radius,J.setRenderTarget(B.map),J.clear(),J.renderBufferDirect(q,null,V,N,M,null)}function I(B,q,V,A){let j=null,S=V.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(S!==void 0)j=S;else if(j=V.isPointLight===!0?X:Y,J.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){let v=j.uuid,f=q.uuid,T=U[v];if(T===void 0)T={},U[v]=T;let y=T[f];if(y===void 0)y=j.clone(),T[f]=y,q.addEventListener("dispose",k);j=y}if(j.visible=q.visible,j.wireframe=q.wireframe,A===Q9)j.side=q.shadowSide!==null?q.shadowSide:q.side;else j.side=q.shadowSide!==null?q.shadowSide:E[q.side];if(j.alphaMap=q.alphaMap,j.alphaTest=q.alphaToCoverage===!0?0.5:q.alphaTest,j.map=q.map,j.clipShadows=q.clipShadows,j.clippingPlanes=q.clippingPlanes,j.clipIntersection=q.clipIntersection,j.displacementMap=q.displacementMap,j.displacementScale=q.displacementScale,j.displacementBias=q.displacementBias,j.wireframeLinewidth=q.wireframeLinewidth,j.linewidth=q.linewidth,V.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let v=J.properties.get(j);v.light=V}return j}function L(B,q,V,A,j,S){if(B.visible===!1)return;if(B.layers.test(j)&&(B.isMesh||B.isLine||B.isPoints)){if((B.castShadow||B.receiveShadow&&S===Q9)&&(!B.frustumCulled||B.intersectsFrustum(K))){B.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,B.matrixWorld);let T=Z.update(B),y=B.material;if(Array.isArray(y)){let s=T.groups;for(let h=0,n=s.length;h<n;h++){let c=s[h],i=y[c.materialIndex];if(i&&i.visible){let Z1=I(B,i,A,S);B.onBeforeShadow(J,B,q,V,T,Z1,c),J.renderBufferDirect(V,null,T,Z1,B,c),B.onAfterShadow(J,B,q,V,T,Z1,c)}}}else if(y.visible){let s=I(B,y,A,S);B.onBeforeShadow(J,B,q,V,T,s,null),J.renderBufferDirect(V,null,T,s,B,null),B.onAfterShadow(J,B,q,V,T,s,null)}}}let f=B.children;for(let T=0,y=f.length;T<y;T++)L(f[T],q,V,A,j,S)}function k(B){B.target.removeEventListener("dispose",k);for(let V in U){let A=U[V],j=B.target.uuid;if(j in A)A[j].dispose(),delete A[j]}}}function _D(J,Z){function $(){let b=!1,t=new j0,Q1=null,D1=new j0(0,0,0,0);return{setMask:function(A1){if(Q1!==A1&&!b)J.colorMask(A1,A1,A1,A1),Q1=A1},setLocked:function(A1){b=A1},setClear:function(A1,k1,y1,F1,Z0){if(Z0===!0)A1*=F1,k1*=F1,y1*=F1;if(t.set(A1,k1,y1,F1),D1.equals(t)===!1)J.clearColor(A1,k1,y1,F1),D1.copy(t)},reset:function(){b=!1,Q1=null,D1.set(-1,0,0,0)}}}function K(){let b=!1,t=!1,Q1=null,D1=null,A1=null;return{setReversed:function(k1){if(t!==k1){let y1=Z.get("EXT_clip_control");if(k1)y1.clipControlEXT(y1.LOWER_LEFT_EXT,y1.ZERO_TO_ONE_EXT);else y1.clipControlEXT(y1.LOWER_LEFT_EXT,y1.NEGATIVE_ONE_TO_ONE_EXT);t=k1;let F1=A1;A1=null,this.setClear(F1)}},getReversed:function(){return t},setTest:function(k1){if(k1)V1(J.DEPTH_TEST);else H0(J.DEPTH_TEST)},setMask:function(k1){if(Q1!==k1&&!b)J.depthMask(k1),Q1=k1},setFunc:function(k1){if(t)k1=$H[k1];if(D1!==k1){switch(k1){case AW:J.depthFunc(J.NEVER);break;case TW:J.depthFunc(J.ALWAYS);break;case wW:J.depthFunc(J.LESS);break;case mZ:J.depthFunc(J.LEQUAL);break;case SW:J.depthFunc(J.EQUAL);break;case jW:J.depthFunc(J.GEQUAL);break;case fW:J.depthFunc(J.GREATER);break;case vW:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}D1=k1}},setLocked:function(k1){b=k1},setClear:function(k1){if(A1!==k1){if(A1=k1,t)k1=1-k1;J.clearDepth(k1)}},reset:function(){b=!1,Q1=null,D1=null,A1=null,t=!1}}}function Q(){let b=!1,t=null,Q1=null,D1=null,A1=null,k1=null,y1=null,F1=null,Z0=null;return{setTest:function(p1){if(!b)if(p1)V1(J.STENCIL_TEST);else H0(J.STENCIL_TEST)},setMask:function(p1){if(t!==p1&&!b)J.stencilMask(p1),t=p1},setFunc:function(p1,w1,K0){if(Q1!==p1||D1!==w1||A1!==K0)J.stencilFunc(p1,w1,K0),Q1=p1,D1=w1,A1=K0},setOp:function(p1,w1,K0){if(k1!==p1||y1!==w1||F1!==K0)J.stencilOp(p1,w1,K0),k1=p1,y1=w1,F1=K0},setLocked:function(p1){b=p1},setClear:function(p1){if(Z0!==p1)J.clearStencil(p1),Z0=p1},reset:function(){b=!1,t=null,Q1=null,D1=null,A1=null,k1=null,y1=null,F1=null,Z0=null}}}let W=new $,H=new K,Y=new Q,X={},U=new WeakMap,G={},E={},F={},N=new WeakMap,O=[],M=null,R=!1,D=null,z=null,I=null,L=null,k=null,B=null,q=null,V=new U0(0,0,0),A=0,j=!1,S=null,v=null,f=null,T=null,y=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,n=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)n=parseFloat(/^WebGL (\d)/.exec(c)[1]),h=n>=1;else if(c.indexOf("OpenGL ES")!==-1)n=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),h=n>=2;let i=null,Z1={},q1=J.getParameter(J.SCISSOR_BOX),J1=J.getParameter(J.VIEWPORT),X1=new j0().fromArray(q1),P1=new j0().fromArray(J1);function L1(b,t,Q1,D1){let A1=new Uint8Array(4),k1=J.createTexture();J.bindTexture(b,k1),J.texParameteri(b,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(b,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let y1=0;y1<Q1;y1++)if(b===J.TEXTURE_3D||b===J.TEXTURE_2D_ARRAY)J.texImage3D(t,0,J.RGBA,1,1,D1,0,J.RGBA,J.UNSIGNED_BYTE,A1);else J.texImage2D(t+y1,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,A1);return k1}let T1={};T1[J.TEXTURE_2D]=L1(J.TEXTURE_2D,J.TEXTURE_2D,1),T1[J.TEXTURE_CUBE_MAP]=L1(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),T1[J.TEXTURE_2D_ARRAY]=L1(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),T1[J.TEXTURE_3D]=L1(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),V1(J.DEPTH_TEST),H.setFunc(mZ),s1(!1),c1(bZ),V1(J.CULL_FACE),f1(O7);function V1(b){if(G[b]!==!0)J.enable(b),G[b]=!0}function H0(b){if(G[b]!==!1)J.disable(b),G[b]=!1}function n1(b,t){if(b===J.FRAMEBUFFER){if(F[J.DRAW_FRAMEBUFFER]===t&&F[J.READ_FRAMEBUFFER]===t)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,t),F[J.DRAW_FRAMEBUFFER]=t,F[J.READ_FRAMEBUFFER]=t,!0}if(F[b]===t)return!1;return J.bindFramebuffer(b,t),F[b]=t,!0}function d1(b){if(b===J.FRAMEBUFFER)b=J.DRAW_FRAMEBUFFER;return F[b]||null}function F0(b,t){let Q1=O,D1=!1;if(b){if(Q1=N.get(t),Q1===void 0)Q1=[],N.set(t,Q1);let A1=b.textures;if(Q1.length!==A1.length||Q1[0]!==J.COLOR_ATTACHMENT0){for(let k1=0,y1=A1.length;k1<y1;k1++)Q1[k1]=J.COLOR_ATTACHMENT0+k1;Q1.length=A1.length,D1=!0}}else if(Q1[0]!==J.BACK)Q1[0]=J.BACK,D1=!0;if(D1)J.drawBuffers(Q1)}function K1(b){if(M!==b)return J.useProgram(b),M=b,!0;return!1}let N1={[H9]:J.FUNC_ADD,[UW]:J.FUNC_SUBTRACT,[GW]:J.FUNC_REVERSE_SUBTRACT};N1[EW]=J.MIN,N1[FW]=J.MAX;let E1={[NW]:J.ZERO,[DW]:J.ONE,[OW]:J.SRC_COLOR,[qW]:J.SRC_ALPHA,[BW]:J.SRC_ALPHA_SATURATE,[zW]:J.DST_COLOR,[LW]:J.DST_ALPHA,[RW]:J.ONE_MINUS_SRC_COLOR,[MW]:J.ONE_MINUS_SRC_ALPHA,[IW]:J.ONE_MINUS_DST_COLOR,[VW]:J.ONE_MINUS_DST_ALPHA,[kW]:J.CONSTANT_COLOR,[CW]:J.ONE_MINUS_CONSTANT_COLOR,[_W]:J.CONSTANT_ALPHA,[PW]:J.ONE_MINUS_CONSTANT_ALPHA};function f1(b,t,Q1,D1,A1,k1,y1,F1,Z0,p1){if(b===O7){if(R===!0)H0(J.BLEND),R=!1;return}if(R===!1)V1(J.BLEND),R=!0;if(b!==XW){if(b!==D||p1!==j){if(z!==H9||k!==H9)J.blendEquation(J.FUNC_ADD),z=H9,k=H9;if(p1)switch(b){case s9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case hZ:J.blendFunc(J.ONE,J.ONE);break;case gZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case pZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:t1("WebGLState: Invalid blending: ",b);break}else switch(b){case s9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case hZ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case gZ:t1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pZ:t1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:t1("WebGLState: Invalid blending: ",b);break}I=null,L=null,B=null,q=null,V.set(0,0,0),A=0,D=b,j=p1}return}if(A1=A1||t,k1=k1||Q1,y1=y1||D1,t!==z||A1!==k)J.blendEquationSeparate(N1[t],N1[A1]),z=t,k=A1;if(Q1!==I||D1!==L||k1!==B||y1!==q)J.blendFuncSeparate(E1[Q1],E1[D1],E1[k1],E1[y1]),I=Q1,L=D1,B=k1,q=y1;if(F1.equals(V)===!1||Z0!==A)J.blendColor(F1.r,F1.g,F1.b,Z0),V.copy(F1),A=Z0;D=b,j=!1}function S1(b,t){b.side===X6?H0(J.CULL_FACE):V1(J.CULL_FACE);let Q1=b.side===K6;if(t)Q1=!Q1;s1(Q1),b.blending===s9&&b.transparent===!1?f1(O7):f1(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),H.setFunc(b.depthFunc),H.setTest(b.depthTest),H.setMask(b.depthWrite),W.setMask(b.colorWrite);let D1=b.stencilWrite;if(Y.setTest(D1),D1)Y.setMask(b.stencilWriteMask),Y.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),Y.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass);Y0(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?V1(J.SAMPLE_ALPHA_TO_COVERAGE):H0(J.SAMPLE_ALPHA_TO_COVERAGE)}function s1(b){if(S!==b){if(b)J.frontFace(J.CW);else J.frontFace(J.CCW);S=b}}function c1(b){if(b!==WW){if(V1(J.CULL_FACE),b!==v)if(b===bZ)J.cullFace(J.BACK);else if(b===HW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else H0(J.CULL_FACE);v=b}function $0(b){if(b!==f){if(h)J.lineWidth(b);f=b}}function Y0(b,t,Q1){if(b){if(V1(J.POLYGON_OFFSET_FILL),T!==t||y!==Q1){if(T=t,y=Q1,H.getReversed())t=-t,Q1=-Q1;J.polygonOffset(t,Q1)}}else H0(J.POLYGON_OFFSET_FILL)}function z0(b){if(b)V1(J.SCISSOR_TEST);else H0(J.SCISSOR_TEST)}function m(b){if(b===void 0)b=J.TEXTURE0+s-1;if(i!==b)J.activeTexture(b),i=b}function I0(b,t,Q1){if(Q1===void 0)if(i===null)Q1=J.TEXTURE0+s-1;else Q1=i;let D1=Z1[Q1];if(D1===void 0)D1={type:void 0,texture:void 0},Z1[Q1]=D1;if(D1.type!==b||D1.texture!==t){if(i!==Q1)J.activeTexture(Q1),i=Q1;J.bindTexture(b,t||T1[b]),D1.type=b,D1.texture=t}}function e1(){let b=Z1[i];if(b!==void 0&&b.type!==void 0)J.bindTexture(b.type,null),b.type=void 0,b.texture=void 0}function w0(){try{J.compressedTexImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function G1(){try{J.compressedTexImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function B0(){try{J.texSubImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function o1(){try{J.texSubImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function r1(){try{J.compressedTexSubImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function b0(){try{J.compressedTexSubImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function w(){try{J.texStorage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function C(){try{J.texStorage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function u(){try{J.texImage2D(...arguments)}catch(b){t1("WebGLState:",b)}}function W1(){try{J.texImage3D(...arguments)}catch(b){t1("WebGLState:",b)}}function $1(b){if(E[b]!==void 0)return E[b];else return J.getParameter(b)}function M1(b,t){if(E[b]!==t)J.pixelStorei(b,t),E[b]=t}function B1(b){if(X1.equals(b)===!1)J.scissor(b.x,b.y,b.z,b.w),X1.copy(b)}function r(b){if(P1.equals(b)===!1)J.viewport(b.x,b.y,b.z,b.w),P1.copy(b)}function e(b,t){let Q1=U.get(t);if(Q1===void 0)Q1=new WeakMap,U.set(t,Q1);let D1=Q1.get(b);if(D1===void 0)D1=J.getUniformBlockIndex(t,b.name),J.uniformBlockBinding(t,D1,D1),Q1.set(b,D1)}function R1(b,t,Q1){let A1=U.get(t).get(b);if(X[A1]!==Q1)J.bindBufferBase(J.UNIFORM_BUFFER,A1,Q1),X[A1]=Q1}function i1(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},E={},i=null,Z1={},F={},X={},N=new WeakMap,O=[],M=null,R=!1,D=null,z=null,I=null,L=null,k=null,B=null,q=null,V=new U0(0,0,0),A=0,j=!1,S=null,v=null,f=null,T=null,y=null,X1.set(0,0,J.canvas.width,J.canvas.height),P1.set(0,0,J.canvas.width,J.canvas.height),W.reset(),H.reset(),Y.reset()}return{buffers:{color:W,depth:H,stencil:Y},enable:V1,disable:H0,bindFramebuffer:n1,getBoundFramebuffer:d1,drawBuffers:F0,useProgram:K1,setBlending:f1,setMaterial:S1,setFlipSided:s1,setCullFace:c1,setLineWidth:$0,setPolygonOffset:Y0,setScissorTest:z0,activeTexture:m,bindTexture:I0,unbindTexture:e1,compressedTexImage2D:w0,compressedTexImage3D:G1,texImage2D:u,texImage3D:W1,pixelStorei:M1,getParameter:$1,updateUBOMapping:e,uniformBlockBinding:R1,texStorage2D:w,texStorage3D:C,texSubImage2D:B0,texSubImage3D:o1,compressedTexSubImage2D:r1,compressedTexSubImage3D:b0,scissor:B1,viewport:r,reset:i1}}function PD(J,Z,$,K,Q,W,H){let Y=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new U1,G=new WeakMap,E=new Set,F,N=new WeakMap,O=new Set,M=new FinalizationRegistry((w)=>O.delete(w)),R=!1;try{R=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function D(w,C){return R?new OffscreenCanvas(w,C):l9("canvas")}function z(w,C,u){let W1=1,$1=b0(w);if($1.width>u||$1.height>u)W1=u/Math.max($1.width,$1.height);if(W1<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let M1=Math.floor(W1*$1.width),B1=Math.floor(W1*$1.height);if(F===void 0)F=D(M1,B1);let r=C?D(M1,B1):F;return r.width=M1,r.height=B1,r.getContext("2d").drawImage(w,0,0,M1,B1),J0("WebGLRenderer: Texture has been resized from ("+$1.width+"x"+$1.height+") to ("+M1+"x"+B1+")."),r}else{if("data"in w)J0("WebGLRenderer: Image in DataTexture is too big ("+$1.width+"x"+$1.height+").");return w}return w}function I(w){if(w.type===f6&&(Z.has("OES_texture_float_linear")===!1||Z.has("EXT_color_buffer_float")===!1))return!1;return w.generateMipmaps}function L(w){J.generateMipmap(w)}function k(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function B(w,C,u,W1,$1,M1=!1){if(w!==null){if(J[w]!==void 0)return J[w];J0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let B1;if(W1){if(B1=Z.get("EXT_texture_norm16"),!B1)J0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let r=C;if(C===J.RED){if(u===J.FLOAT)r=J.R32F;if(u===J.HALF_FLOAT)r=J.R16F;if(u===J.UNSIGNED_BYTE)r=J.R8;if(u===J.UNSIGNED_SHORT&&B1)r=B1.R16_EXT;if(u===J.SHORT&&B1)r=B1.R16_SNORM_EXT}if(C===J.RED_INTEGER){if(u===J.UNSIGNED_BYTE)r=J.R8UI;if(u===J.UNSIGNED_SHORT)r=J.R16UI;if(u===J.UNSIGNED_INT)r=J.R32UI;if(u===J.BYTE)r=J.R8I;if(u===J.SHORT)r=J.R16I;if(u===J.INT)r=J.R32I}if(C===J.RG){if(u===J.FLOAT)r=J.RG32F;if(u===J.HALF_FLOAT)r=J.RG16F;if(u===J.UNSIGNED_BYTE)r=J.RG8;if(u===J.UNSIGNED_SHORT&&B1)r=B1.RG16_EXT;if(u===J.SHORT&&B1)r=B1.RG16_SNORM_EXT}if(C===J.RG_INTEGER){if(u===J.UNSIGNED_BYTE)r=J.RG8UI;if(u===J.UNSIGNED_SHORT)r=J.RG16UI;if(u===J.UNSIGNED_INT)r=J.RG32UI;if(u===J.BYTE)r=J.RG8I;if(u===J.SHORT)r=J.RG16I;if(u===J.INT)r=J.RG32I}if(C===J.RGB_INTEGER){if(u===J.UNSIGNED_BYTE)r=J.RGB8UI;if(u===J.UNSIGNED_SHORT)r=J.RGB16UI;if(u===J.UNSIGNED_INT)r=J.RGB32UI;if(u===J.BYTE)r=J.RGB8I;if(u===J.SHORT)r=J.RGB16I;if(u===J.INT)r=J.RGB32I}if(C===J.RGBA_INTEGER){if(u===J.UNSIGNED_BYTE)r=J.RGBA8UI;if(u===J.UNSIGNED_SHORT)r=J.RGBA16UI;if(u===J.UNSIGNED_INT)r=J.RGBA32UI;if(u===J.BYTE)r=J.RGBA8I;if(u===J.SHORT)r=J.RGBA16I;if(u===J.INT)r=J.RGBA32I}if(C===J.RGB){if(u===J.UNSIGNED_SHORT&&B1)r=B1.RGB16_EXT;if(u===J.SHORT&&B1)r=B1.RGB16_SNORM_EXT;if(u===J.UNSIGNED_INT_5_9_9_9_REV)r=J.RGB9_E5;if(u===J.UNSIGNED_INT_10F_11F_11F_REV)r=J.R11F_G11F_B10F}if(C===J.RGBA){let e=M1?f$:q0.getTransfer($1);if(u===J.FLOAT)r=J.RGBA32F;if(u===J.HALF_FLOAT)r=J.RGBA16F;if(u===J.UNSIGNED_BYTE)r=e===T0?J.SRGB8_ALPHA8:J.RGBA8;if(u===J.UNSIGNED_SHORT&&B1)r=B1.RGBA16_EXT;if(u===J.SHORT&&B1)r=B1.RGBA16_SNORM_EXT;if(u===J.UNSIGNED_SHORT_4_4_4_4)r=J.RGBA4;if(u===J.UNSIGNED_SHORT_5_5_5_1)r=J.RGB5_A1}if(r===J.R16F||r===J.R32F||r===J.RG16F||r===J.RG32F||r===J.RGBA16F||r===J.RGBA32F)Z.get("EXT_color_buffer_float");return r}function q(w,C){let u;if(w){if(C===null||C===r8||C===q7)u=J.DEPTH24_STENCIL8;else if(C===f6)u=J.DEPTH32F_STENCIL8;else if(C===r9)u=J.DEPTH24_STENCIL8,J0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(C===null||C===r8||C===q7)u=J.DEPTH_COMPONENT24;else if(C===f6)u=J.DEPTH_COMPONENT32F;else if(C===r9)u=J.DEPTH_COMPONENT16;return u}function V(w,C){if(I(w)===!0||w.isFramebufferTexture&&w.minFilter!==k6&&w.minFilter!==j6)return Math.log2(Math.max(C.width,C.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return C.mipmaps.length;else return 1}function A(w){let C=new WeakRef(w);K.get(w).__ref=C,O.add(C),M.register(w,C,C)}function j(w){let C=K.get(w).__ref;if(C===void 0)return;O.delete(C),M.unregister(C)}function S(w){f(w.target)}function v(w){T(w.target)}function f(w){if(w.removeEventListener("dispose",S),j(w),s(w),w.isVideoTexture)G.delete(w);if(w.isHTMLTexture)E.delete(w)}function T(w){w.removeEventListener("dispose",v),j(w),n(w)}function y(){for(let w of O){let C=w.deref();if(C===void 0)continue;if(C.isRenderTarget===!0)T(C);else f(C)}O.clear(),E.clear()}function s(w){let C=K.get(w);if(C.__webglInit===void 0)return;let u=w.source,W1=N.get(u);if(W1){let $1=W1[C.__cacheKey];if($1.usedTimes--,$1.usedTimes===0)h(w);if(Object.keys(W1).length===0)N.delete(u)}K.remove(w)}function h(w){let C=K.get(w);J.deleteTexture(C.__webglTexture);let u=w.source,W1=N.get(u);delete W1[C.__cacheKey],H.memory.textures--}function n(w){let C=K.get(w);if(C.__depthDisposeCallback)C.__depthDisposeCallback();let u=w.depthTexture;if(u&&u.renderTarget===w)f(u);if(w.isWebGLCubeRenderTarget)for(let $1=0;$1<6;$1++){if(Array.isArray(C.__webglFramebuffer[$1]))for(let M1=0;M1<C.__webglFramebuffer[$1].length;M1++)J.deleteFramebuffer(C.__webglFramebuffer[$1][M1]);else J.deleteFramebuffer(C.__webglFramebuffer[$1]);if(C.__webglDepthbuffer)J.deleteRenderbuffer(C.__webglDepthbuffer[$1])}else{if(Array.isArray(C.__webglFramebuffer))for(let $1=0;$1<C.__webglFramebuffer.length;$1++)J.deleteFramebuffer(C.__webglFramebuffer[$1]);else J.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer)J.deleteRenderbuffer(C.__webglDepthbuffer);if(C.__webglMultisampledFramebuffer)J.deleteFramebuffer(C.__webglMultisampledFramebuffer);if(C.__webglColorRenderbuffer){for(let $1=0;$1<C.__webglColorRenderbuffer.length;$1++)if(C.__webglColorRenderbuffer[$1])J.deleteRenderbuffer(C.__webglColorRenderbuffer[$1])}if(C.__webglDepthRenderbuffer)J.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W1=w.textures;for(let $1=0,M1=W1.length;$1<M1;$1++){let B1=K.get(W1[$1]);if(B1.__webglTexture)J.deleteTexture(B1.__webglTexture),H.memory.textures--;K.remove(W1[$1])}K.remove(w)}let c=0;function i(){c=0}function Z1(){return c}function q1(w){c=w}function J1(){let w=c;if(w>=Q.maxTextures)J0("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+Q.maxTextures);return c+=1,w}function X1(w){let C=[];return C.push(w.wrapS),C.push(w.wrapT),C.push(w.wrapR||0),C.push(w.magFilter),C.push(w.minFilter),C.push(w.anisotropy),C.push(w.internalFormat),C.push(w.format),C.push(w.type),C.push(w.generateMipmaps),C.push(w.mipmapsAutoUpdate),C.push(w.premultiplyAlpha),C.push(w.flipY),C.push(w.unpackAlignment),C.push(w.colorSpace),C.join()}function P1(w,C){let u=K.get(w);if(w.isVideoTexture)o1(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&u.__version!==w.version){let W1=w.image;if(W1===null)J0("WebGLRenderer: Texture marked for update but no image data found.");else if(W1.complete===!1)J0("WebGLRenderer: Texture marked for update but image is incomplete");else{f1(u,w,C);return}}else if(w.isExternalTexture)u.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,u.__webglTexture,J.TEXTURE0+C)}function L1(w,C){let u=K.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&u.__version!==w.version){f1(u,w,C);return}else if(w.isExternalTexture)u.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,u.__webglTexture,J.TEXTURE0+C)}function T1(w,C){let u=K.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&u.__version!==w.version){f1(u,w,C);return}$.bindTexture(J.TEXTURE_3D,u.__webglTexture,J.TEXTURE0+C)}function V1(w,C){let u=K.get(w);if(w.version>0&&u.__version!==w.version){S1(u,w,C);return}$.bindTexture(J.TEXTURE_CUBE_MAP,u.__webglTexture,J.TEXTURE0+C)}let H0={[QJ]:J.REPEAT,[WJ]:J.CLAMP_TO_EDGE,[hW]:J.MIRRORED_REPEAT},n1={[k6]:J.NEAREST,[HJ]:J.NEAREST_MIPMAP_NEAREST,[iZ]:J.NEAREST_MIPMAP_LINEAR,[j6]:J.LINEAR,[gW]:J.LINEAR_MIPMAP_NEAREST,[Y9]:J.LINEAR_MIPMAP_LINEAR},d1={[iW]:J.NEVER,[x$]:J.ALWAYS,[oW]:J.LESS,[v$]:J.LEQUAL,[aW]:J.EQUAL,[y$]:J.GEQUAL,[rW]:J.GREATER,[tW]:J.NOTEQUAL};function F0(w,C){let{magFilter:u,minFilter:W1}=C;if(C.type===f6&&C.format!==M7&&C.format!==P8&&Z.has("OES_texture_float_linear")===!1){if(u!==k6||W1!==k6&&W1!==HJ)w6("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");u=k6,W1=W1!==k6&&W1!==j6&&C.mipmaps.length>0?HJ:k6}if(J.texParameteri(w,J.TEXTURE_WRAP_S,H0[C.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,H0[C.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,H0[C.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,n1[u]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,n1[W1]),C.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,d1[C.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===k6)return;if(C.minFilter!==iZ&&C.minFilter!==Y9)return;if(C.type===f6&&Z.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||K.get(C).__currentAnisotropy){let $1=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(w,$1.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,Q.getMaxAnisotropy())),K.get(C).__currentAnisotropy=C.anisotropy}}}function K1(w,C){let u=!1;if(w.__webglInit===void 0)w.__webglInit=!0,C.addEventListener("dispose",S),A(C);let W1=C.source,$1=N.get(W1);if($1===void 0)$1={},N.set(W1,$1);let M1=X1(C);if(M1!==w.__cacheKey){if($1[M1]===void 0)$1[M1]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,u=!0;$1[M1].usedTimes++;let B1=$1[w.__cacheKey];if(B1!==void 0){if($1[w.__cacheKey].usedTimes--,B1.usedTimes===0)h(C)}w.__cacheKey=M1,w.__webglTexture=$1[M1].texture}return u}function N1(w,C,u){return Math.floor(Math.floor(w/u)/C)}function E1(w,C,u,W1){let M1=w.updateRanges;if(M1.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,C.width,C.height,u,W1,C.data);else{M1.sort((i1,b)=>i1.start-b.start);let B1=0;for(let i1=1;i1<M1.length;i1++){let b=M1[B1],t=M1[i1],Q1=b.start+b.count,D1=N1(t.start,C.width,4),A1=N1(b.start,C.width,4);if(t.start<=Q1+1&&D1===A1&&N1(t.start+t.count-1,C.width,4)===D1)b.count=Math.max(b.count,t.start+t.count-b.start);else++B1,M1[B1]=t}M1.length=B1+1;let r=$.getParameter(J.UNPACK_ROW_LENGTH),e=$.getParameter(J.UNPACK_SKIP_PIXELS),R1=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,C.width);for(let i1=0,b=M1.length;i1<b;i1++){let t=M1[i1],Q1=Math.floor(t.start/4),D1=Math.ceil(t.count/4),A1=Q1%C.width,k1=Math.floor(Q1/C.width),y1=D1,F1=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,A1),$.pixelStorei(J.UNPACK_SKIP_ROWS,k1),$.texSubImage2D(J.TEXTURE_2D,0,A1,k1,y1,1,u,W1,C.data)}w.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,r),$.pixelStorei(J.UNPACK_SKIP_PIXELS,e),$.pixelStorei(J.UNPACK_SKIP_ROWS,R1)}}function f1(w,C,u){let W1=J.TEXTURE_2D;if(C.isDataArrayTexture||C.isCompressedArrayTexture)W1=J.TEXTURE_2D_ARRAY;if(C.isData3DTexture)W1=J.TEXTURE_3D;let $1=K1(w,C),M1=C.source;$.bindTexture(W1,w.__webglTexture,J.TEXTURE0+u);let B1=K.get(M1);if(M1.version!==B1.__version||$1===!0){if($.activeTexture(J.TEXTURE0+u),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let F1=q0.getPrimaries(q0.workingColorSpace),Z0=C.colorSpace===V7?null:q0.getPrimaries(C.colorSpace),p1=C.colorSpace===V7||F1===Z0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,C.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,p1)}$.pixelStorei(J.UNPACK_ALIGNMENT,C.unpackAlignment);let e=z(C.image,!1,Q.maxTextureSize);e=r1(C,e);let R1=W.convert(C.format,C.colorSpace),i1=W.convert(C.type),b=B(C.internalFormat,R1,i1,C.normalized,C.colorSpace,C.isVideoTexture);F0(W1,C);let t,Q1=C.mipmaps,D1=C.isVideoTexture!==!0,A1=B1.__version===void 0||$1===!0,k1=M1.dataReady,y1=V(C,e);if(C.isDepthTexture){if(b=q(C.format===P8,C.type),A1)if(D1)$.texStorage2D(J.TEXTURE_2D,1,b,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,b,e.width,e.height,0,R1,i1,null)}else if(C.isDataTexture)if(Q1.length>0){if(D1&&A1)$.texStorage2D(J.TEXTURE_2D,y1,b,Q1[0].width,Q1[0].height);for(let F1=0,Z0=Q1.length;F1<Z0;F1++)if(t=Q1[F1],D1){if(k1)$.texSubImage2D(J.TEXTURE_2D,F1,0,0,t.width,t.height,R1,i1,t.data)}else $.texImage2D(J.TEXTURE_2D,F1,b,t.width,t.height,0,R1,i1,t.data);C.generateMipmaps=!1}else if(D1){if(A1)$.texStorage2D(J.TEXTURE_2D,y1,b,e.width,e.height);if(k1)E1(C,e,R1,i1)}else $.texImage2D(J.TEXTURE_2D,0,b,e.width,e.height,0,R1,i1,e.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){if(D1&&A1)$.texStorage3D(J.TEXTURE_2D_ARRAY,y1,b,Q1[0].width,Q1[0].height,e.depth);for(let F1=0,Z0=Q1.length;F1<Z0;F1++)if(t=Q1[F1],C.format!==_8)if(R1!==null)if(D1){if(k1)if(C.layerUpdates.size>0){let p1=NK(t.width,t.height,C.format,C.type);for(let w1 of C.layerUpdates){let K0=t.data.subarray(w1*p1/t.data.BYTES_PER_ELEMENT,(w1+1)*p1/t.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F1,0,0,w1,t.width,t.height,1,R1,K0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F1,0,0,0,t.width,t.height,e.depth,R1,t.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,F1,b,t.width,t.height,e.depth,0,t.data,0,0);else J0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(D1){if(k1)$.texSubImage3D(J.TEXTURE_2D_ARRAY,F1,0,0,0,t.width,t.height,e.depth,R1,i1,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,F1,b,t.width,t.height,e.depth,0,R1,i1,t.data);if(C.layerUpdates.size>0)C.clearLayerUpdates()}else{if(D1&&A1)$.texStorage2D(J.TEXTURE_2D,y1,b,Q1[0].width,Q1[0].height);for(let F1=0,Z0=Q1.length;F1<Z0;F1++)if(t=Q1[F1],C.format!==_8)if(R1!==null)if(D1){if(k1)$.compressedTexSubImage2D(J.TEXTURE_2D,F1,0,0,t.width,t.height,R1,t.data)}else $.compressedTexImage2D(J.TEXTURE_2D,F1,b,t.width,t.height,0,t.data);else J0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(D1){if(k1)$.texSubImage2D(J.TEXTURE_2D,F1,0,0,t.width,t.height,R1,i1,t.data)}else $.texImage2D(J.TEXTURE_2D,F1,b,t.width,t.height,0,R1,i1,t.data)}else if(C.isDataArrayTexture)if(D1){if(A1)$.texStorage3D(J.TEXTURE_2D_ARRAY,y1,b,e.width,e.height,e.depth);if(k1)if(C.layerUpdates.size>0){let F1=NK(e.width,e.height,C.format,C.type);for(let Z0 of C.layerUpdates){let p1=e.data.subarray(Z0*F1/e.data.BYTES_PER_ELEMENT,(Z0+1)*F1/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,Z0,e.width,e.height,1,R1,i1,p1)}C.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,R1,i1,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,b,e.width,e.height,e.depth,0,R1,i1,e.data);else if(C.isData3DTexture)if(D1){if(A1)$.texStorage3D(J.TEXTURE_3D,y1,b,e.width,e.height,e.depth);if(k1)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,R1,i1,e.data)}else $.texImage3D(J.TEXTURE_3D,0,b,e.width,e.height,e.depth,0,R1,i1,e.data);else if(C.isFramebufferTexture){if(A1)if(D1)$.texStorage2D(J.TEXTURE_2D,y1,b,e.width,e.height);else{let{width:F1,height:Z0}=e;for(let p1=0;p1<y1;p1++)$.texImage2D(J.TEXTURE_2D,p1,b,F1,Z0,0,R1,i1,null),F1>>=1,Z0>>=1}}else if(C.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let F1=J.canvas;if(F1.getAttribute("content")!=="drawable")F1.setAttribute("content","drawable");if(!e.hasAttribute("drawable"))e.setAttribute("drawable","");if(e.parentNode!==F1){F1.appendChild(e),E.add(C),F1.onpaint=(K0)=>{let g0=K0.changedElements;for(let W6 of E)if(g0.includes(W6.image))W6.needsUpdate=!0},F1.requestPaint();return}let Z0;try{Z0=F1.getElementImageDefaultSize(e)}catch(K0){if(K0.name!=="InvalidStateError")throw K0;F1.requestPaint();return}let p1=Math.ceil(Z0.width),w1=Math.ceil(Z0.height);if(p1===0||w1===0)return;if(A1||w.__width!==p1||w.__height!==w1)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,p1,w1,0,J.RGBA,J.UNSIGNED_BYTE,null),w.__width=p1,w.__height=w1;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,e,{width:p1,height:w1}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Q1.length>0){if(D1&&A1){let F1=b0(Q1[0]);$.texStorage2D(J.TEXTURE_2D,y1,b,F1.width,F1.height)}for(let F1=0,Z0=Q1.length;F1<Z0;F1++)if(t=Q1[F1],D1){if(k1)$.texSubImage2D(J.TEXTURE_2D,F1,0,0,R1,i1,t)}else $.texImage2D(J.TEXTURE_2D,F1,b,R1,i1,t);C.generateMipmaps=!1}else if(D1){if(A1){let F1=b0(e);$.texStorage2D(J.TEXTURE_2D,y1,b,F1.width,F1.height)}if(k1)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R1,i1,e)}else $.texImage2D(J.TEXTURE_2D,0,b,R1,i1,e);if(I(C)&&C.mipmapsAutoUpdate===!0)L(W1);if(B1.__version=M1.version,C.onUpdate)C.onUpdate(C)}w.__version=C.version}function S1(w,C,u){if(C.image.length!==6)return;let W1=K1(w,C),$1=C.source;$.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+u);let M1=K.get($1);if($1.version!==M1.__version||W1===!0){$.activeTexture(J.TEXTURE0+u);let B1=q0.getPrimaries(q0.workingColorSpace),r=C.colorSpace===V7?null:q0.getPrimaries(C.colorSpace),e=C.colorSpace===V7||B1===r?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,C.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,C.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let R1=C.isCompressedTexture||C.image[0].isCompressedTexture,i1=C.image[0]&&C.image[0].isDataTexture,b=[];for(let w1=0;w1<6;w1++){if(!R1&&!i1)b[w1]=z(C.image[w1],!0,Q.maxCubemapSize);else b[w1]=i1?C.image[w1].image:C.image[w1];b[w1]=r1(C,b[w1])}let t=b[0],Q1=W.convert(C.format,C.colorSpace),D1=W.convert(C.type),A1=B(C.internalFormat,Q1,D1,C.normalized,C.colorSpace),k1=C.isVideoTexture!==!0,y1=M1.__version===void 0||W1===!0,F1=$1.dataReady,Z0=V(C,t);F0(J.TEXTURE_CUBE_MAP,C);let p1;if(C.isDepthTexture){if(A1=q(C.format===P8,C.type),y1)if(k1)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,A1,t.width,t.height);else for(let w1=0;w1<6;w1++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,0,A1,t.width,t.height,0,Q1,D1,null)}else if(R1){if(k1&&y1)$.texStorage2D(J.TEXTURE_CUBE_MAP,Z0,A1,t.width,t.height);for(let w1=0;w1<6;w1++){p1=b[w1].mipmaps;for(let K0=0;K0<p1.length;K0++){let g0=p1[K0];if(C.format!==_8)if(Q1!==null)if(k1){if(F1)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0,0,0,g0.width,g0.height,Q1,g0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0,A1,g0.width,g0.height,0,g0.data);else J0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(k1){if(F1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0,0,0,g0.width,g0.height,Q1,D1,g0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0,A1,g0.width,g0.height,0,Q1,D1,g0.data)}}}else{if(p1=C.mipmaps,k1&&y1){if(p1.length>0)Z0++;let w1=b0(b[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,Z0,A1,w1.width,w1.height)}for(let w1=0;w1<6;w1++)if(i1){if(k1){if(F1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,0,0,0,b[w1].width,b[w1].height,Q1,D1,b[w1].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,0,A1,b[w1].width,b[w1].height,0,Q1,D1,b[w1].data);for(let K0=0;K0<p1.length;K0++){let W6=p1[K0].image[w1].image;if(k1){if(F1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0+1,0,0,W6.width,W6.height,Q1,D1,W6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0+1,A1,W6.width,W6.height,0,Q1,D1,W6.data)}}else{if(k1){if(F1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,0,0,0,Q1,D1,b[w1])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,0,A1,Q1,D1,b[w1]);for(let K0=0;K0<p1.length;K0++){let g0=p1[K0];if(k1){if(F1)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0+1,0,0,Q1,D1,g0.image[w1])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+w1,K0+1,A1,Q1,D1,g0.image[w1])}}}if(I(C)&&C.mipmapsAutoUpdate===!0)L(J.TEXTURE_CUBE_MAP);if(M1.__version=$1.version,C.onUpdate)C.onUpdate(C)}w.__version=C.version}function s1(w,C,u,W1,$1,M1){let B1=W.convert(u.format,u.colorSpace),r=W.convert(u.type),e=B(u.internalFormat,B1,r,u.normalized,u.colorSpace),R1=K.get(C),i1=K.get(u);if(i1.__renderTarget=C,!R1.__hasExternalTextures){let b=Math.max(1,C.width>>M1),t=Math.max(1,C.height>>M1);if($1===J.TEXTURE_3D||$1===J.TEXTURE_2D_ARRAY)$.texImage3D($1,M1,e,b,t,C.depth,0,B1,r,null);else $.texImage2D($1,M1,e,b,t,0,B1,r,null)}if($.bindFramebuffer(J.FRAMEBUFFER,w),B0(C))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,W1,$1,i1.__webglTexture,0,G1(C));else if($1===J.TEXTURE_2D||$1>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&$1<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,W1,$1,i1.__webglTexture,M1);$.bindFramebuffer(J.FRAMEBUFFER,null)}function c1(w,C,u){if(J.bindRenderbuffer(J.RENDERBUFFER,w),C.depthBuffer){let W1=C.depthTexture,$1=W1&&W1.isDepthTexture?W1.type:null,M1=q(C.stencilBuffer,$1),B1=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(B0(C))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G1(C),M1,C.width,C.height);else if(u)J.renderbufferStorageMultisample(J.RENDERBUFFER,G1(C),M1,C.width,C.height);else J.renderbufferStorage(J.RENDERBUFFER,M1,C.width,C.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,B1,J.RENDERBUFFER,w)}else{let W1=C.textures;for(let $1=0;$1<W1.length;$1++){let M1=W1[$1],B1=W.convert(M1.format,M1.colorSpace),r=W.convert(M1.type),e=B(M1.internalFormat,B1,r,M1.normalized,M1.colorSpace);if(B0(C))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G1(C),e,C.width,C.height);else if(u)J.renderbufferStorageMultisample(J.RENDERBUFFER,G1(C),e,C.width,C.height);else J.renderbufferStorage(J.RENDERBUFFER,e,C.width,C.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function $0(w,C,u){let W1=C.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,w),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $1=K.get(C.depthTexture);$1.__renderTarget=C;let M1=W1?C.depthTexture.image[0]:C.depthTexture.image;if(!$1.__webglTexture||M1.width!==C.width||M1.height!==C.height)M1.width=C.width,M1.height=C.height,C.depthTexture.needsUpdate=!0;if(W1)V1(C.depthTexture,0);else P1(C.depthTexture,0);let B1=$1.__webglTexture,r=G1(C),e=W1?J.TEXTURE_CUBE_MAP_POSITIVE_X+u:J.TEXTURE_2D,R1=C.depthTexture.format===P8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(C.depthTexture.format===M7)if(B0(C))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,R1,e,B1,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,R1,e,B1,0);else if(C.depthTexture.format===P8)if(B0(C))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,R1,e,B1,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,R1,e,B1,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y0(w){let C=K.get(w),u=w.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==w.depthTexture){let W1=w.depthTexture;if(C.__depthDisposeCallback)C.__depthDisposeCallback();if(W1){let $1=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,W1.removeEventListener("dispose",$1)};W1.addEventListener("dispose",$1),C.__depthDisposeCallback=$1}C.__boundDepthTexture=W1}if(w.depthTexture&&!C.__autoAllocateDepthBuffer)if(u)for(let W1=0;W1<6;W1++)$0(C.__webglFramebuffer[W1],w,W1);else if(w.texture.mipmaps.length>0)$0(C.__webglFramebuffer[0],w,0);else $0(C.__webglFramebuffer,w,0);else if(u){C.__webglDepthbuffer=[];for(let W1=0;W1<6;W1++)if($.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer[W1]),C.__webglDepthbuffer[W1]===void 0)C.__webglDepthbuffer[W1]=J.createRenderbuffer(),c1(C.__webglDepthbuffer[W1],w,!1);else{let $1=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,M1=C.__webglDepthbuffer[W1];J.bindRenderbuffer(J.RENDERBUFFER,M1),J.framebufferRenderbuffer(J.FRAMEBUFFER,$1,J.RENDERBUFFER,M1)}}else{if(w.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer);if(C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=J.createRenderbuffer(),c1(C.__webglDepthbuffer,w,!1);else{let $1=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,M1=C.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,M1),J.framebufferRenderbuffer(J.FRAMEBUFFER,$1,J.RENDERBUFFER,M1)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function z0(w,C,u){let W1=K.get(w);if(C!==void 0)s1(W1.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(u!==void 0)Y0(w)}function m(w){let C=w.texture,u=K.get(w),W1=K.get(C);w.addEventListener("dispose",v),A(w);let $1=w.textures,M1=w.isWebGLCubeRenderTarget===!0,B1=$1.length>1;if(!B1){if(W1.__webglTexture===void 0)W1.__webglTexture=J.createTexture();W1.__version=C.version,H.memory.textures++}if(M1){u.__webglFramebuffer=[];for(let r=0;r<6;r++)if(C.mipmaps.length>0){u.__webglFramebuffer[r]=[];for(let e=0;e<C.mipmaps.length;e++)u.__webglFramebuffer[r][e]=J.createFramebuffer()}else u.__webglFramebuffer[r]=J.createFramebuffer()}else{if(C.mipmaps.length>0){u.__webglFramebuffer=[];for(let r=0;r<C.mipmaps.length;r++)u.__webglFramebuffer[r]=J.createFramebuffer()}else u.__webglFramebuffer=J.createFramebuffer();if(B1)for(let r=0,e=$1.length;r<e;r++){let R1=K.get($1[r]);if(R1.__webglTexture===void 0)R1.__webglTexture=J.createTexture(),H.memory.textures++}if(w.samples>0&&B0(w)===!1){u.__webglMultisampledFramebuffer=J.createFramebuffer(),u.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,u.__webglMultisampledFramebuffer);for(let r=0;r<$1.length;r++){let e=$1[r];u.__webglColorRenderbuffer[r]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let R1=W.convert(e.format,e.colorSpace),i1=W.convert(e.type),b=B(e.internalFormat,R1,i1,e.normalized,e.colorSpace,w.isXRRenderTarget===!0),t=G1(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,t,b,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+r,J.RENDERBUFFER,u.__webglColorRenderbuffer[r])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)u.__webglDepthRenderbuffer=J.createRenderbuffer(),c1(u.__webglDepthRenderbuffer,w,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(M1){$.bindTexture(J.TEXTURE_CUBE_MAP,W1.__webglTexture),F0(J.TEXTURE_CUBE_MAP,C);for(let r=0;r<6;r++)if(C.mipmaps.length>0)for(let e=0;e<C.mipmaps.length;e++)s1(u.__webglFramebuffer[r][e],w,C,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+r,e);else s1(u.__webglFramebuffer[r],w,C,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);if(I(C))L(J.TEXTURE_CUBE_MAP);else if(C.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,C.mipmaps.length-1);$.unbindTexture()}else if(B1){for(let r=0,e=$1.length;r<e;r++){let R1=$1[r],i1=K.get(R1),b=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)b=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(b,i1.__webglTexture),F0(b,R1),s1(u.__webglFramebuffer,w,R1,J.COLOR_ATTACHMENT0+r,b,0),I(R1))L(b)}$.unbindTexture()}else{let r=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)r=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(r,W1.__webglTexture),F0(r,C),C.mipmaps.length>0)for(let e=0;e<C.mipmaps.length;e++)s1(u.__webglFramebuffer[e],w,C,J.COLOR_ATTACHMENT0,r,e);else s1(u.__webglFramebuffer,w,C,J.COLOR_ATTACHMENT0,r,0);if(I(C))L(r);else if(C.mipmaps.length>0)J.texParameteri(r,J.TEXTURE_MAX_LEVEL,C.mipmaps.length-1);$.unbindTexture()}if(w.depthBuffer)Y0(w)}function I0(w){let C=w.textures;for(let u=0,W1=C.length;u<W1;u++){let $1=C[u];if(I($1)&&$1.mipmapsAutoUpdate===!0){let M1=k(w),B1=K.get($1).__webglTexture;$.bindTexture(M1,B1),L(M1),$.unbindTexture()}}}let e1=[];function w0(w){if(w.samples>0){if(B0(w)===!1){let{textures:C,width:u,height:W1}=w,$1=J.COLOR_BUFFER_BIT,M1=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,B1=K.get(w),r=C.length>1;if(r)for(let R1=0;R1<C.length;R1++)$.bindFramebuffer(J.FRAMEBUFFER,B1.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+R1,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,B1.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+R1,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,B1.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,B1.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,B1.__webglFramebuffer);for(let R1=0;R1<C.length;R1++){if(w.resolveDepthBuffer){if(w.depthBuffer)$1|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)$1|=J.STENCIL_BUFFER_BIT}if(r){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,B1.__webglColorRenderbuffer[R1]);let i1=K.get(C[R1]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,i1,0)}if(J.blitFramebuffer(0,0,u,W1,0,0,u,W1,$1,J.NEAREST),X===!0){if(e1.length=0,e1.push(J.COLOR_ATTACHMENT0+R1),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)e1.push(M1);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,e1)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),r)for(let R1=0;R1<C.length;R1++){$.bindFramebuffer(J.FRAMEBUFFER,B1.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+R1,J.RENDERBUFFER,B1.__webglColorRenderbuffer[R1]);let i1=K.get(C[R1]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,B1.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+R1,J.TEXTURE_2D,i1,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,B1.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&X){let C=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[C])}}}function G1(w){return Math.min(Q.maxSamples,w.samples)}function B0(w){let C=K.get(w);return w.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function o1(w){let C=H.render.frame;if(G.get(w)!==C)G.set(w,C),w.update()}function r1(w,C){let{colorSpace:u,format:W1,type:$1}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return C;if(u!==j$&&u!==V7)if(q0.getTransfer(u)===T0){if(W1!==_8||$1!==n6)J0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else t1("WebGLTextures: Unsupported texture color space:",u);return C}function b0(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)U.width=w.naturalWidth||w.width,U.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)U.width=w.displayWidth,U.height=w.displayHeight;else U.width=w.width,U.height=w.height;return U}this.allocateTextureUnit=J1,this.resetTextureUnits=i,this.getTextureUnits=Z1,this.setTextureUnits=q1,this.setTexture2D=P1,this.setTexture2DArray=L1,this.setTexture3D=T1,this.setTextureCube=V1,this.rebindTextures=z0,this.setupRenderTarget=m,this.updateRenderTargetMipmap=I0,this.updateMultisampleRenderTarget=w0,this.setupDepthRenderbuffer=Y0,this.setupFrameBufferTexture=s1,this.useMultisampledRTT=B0,this.dispose=y}function AD(J,Z){function $(K,Q=V7){let W,H=q0.getTransfer(Q);if(K===n6)return J.UNSIGNED_BYTE;if(K===aZ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===rZ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===lW)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===uW)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===pW)return J.BYTE;if(K===mW)return J.SHORT;if(K===r9)return J.UNSIGNED_SHORT;if(K===oZ)return J.INT;if(K===r8)return J.UNSIGNED_INT;if(K===f6)return J.FLOAT;if(K===Y8)return J.HALF_FLOAT;if(K===dW)return J.ALPHA;if(K===cW)return J.RGB;if(K===_8)return J.RGBA;if(K===M7)return J.DEPTH_COMPONENT;if(K===P8)return J.DEPTH_STENCIL;if(K===nW)return J.RED;if(K===tZ)return J.RED_INTEGER;if(K===L7)return J.RG;if(K===eZ)return J.RG_INTEGER;if(K===J$)return J.RGBA_INTEGER;if(K===YJ||K===XJ||K===UJ||K===GJ)if(H===T0)if(W=Z.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(K===YJ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===XJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===UJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===GJ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Z.get("WEBGL_compressed_texture_s3tc"),W!==null){if(K===YJ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===XJ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===UJ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===GJ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===Z$||K===$$||K===K$||K===Q$)if(W=Z.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(K===Z$)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===$$)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===K$)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===Q$)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===W$||K===H$||K===Y$||K===X$||K===U$||K===EJ||K===G$)if(W=Z.get("WEBGL_compressed_texture_etc"),W!==null){if(K===W$||K===H$)return H===T0?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(K===Y$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(K===X$)return W.COMPRESSED_R11_EAC;if(K===U$)return W.COMPRESSED_SIGNED_R11_EAC;if(K===EJ)return W.COMPRESSED_RG11_EAC;if(K===G$)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===E$||K===F$||K===N$||K===D$||K===O$||K===R$||K===q$||K===M$||K===L$||K===V$||K===z$||K===I$||K===B$||K===k$)if(W=Z.get("WEBGL_compressed_texture_astc"),W!==null){if(K===E$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===F$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===N$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===D$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===O$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===R$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===q$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===M$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===L$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===V$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===z$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===I$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===B$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===k$)return H===T0?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===C$||K===_$||K===P$)if(W=Z.get("EXT_texture_compression_bptc"),W!==null){if(K===C$)return H===T0?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===_$)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===P$)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===A$||K===T$||K===FJ||K===w$)if(W=Z.get("EXT_texture_compression_rgtc"),W!==null){if(K===A$)return W.COMPRESSED_RED_RGTC1_EXT;if(K===T$)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===FJ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===w$)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===q7)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var TD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wD=`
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

}`;class ZY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z){if(this.texture===null){let $=new IJ(J.texture);if(J.depthNear!==Z.depthNear||J.depthFar!==Z.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,$=new i6({vertexShader:TD,fragmentShader:wD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new m0(new n0(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $Y extends A8{constructor(J,Z){super();let $=this,K=null,Q=1,W=null,H="local-floor",Y=1,X=null,U=null,G=null,E=null,F=null,N=null,O=typeof XRWebGLBinding<"u",M=new ZY,R={},D=Z.getContextAttributes(),z=null,I=null,L=[],k=[],B=new U1,q=null,V=null,A=new q6;A.viewport=new j0;let j=new q6;j.viewport=new j0;let S=[A,j],v=new GK,f=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J1){let X1=L[J1];if(X1===void 0)X1=new Z5,L[J1]=X1;return X1.getTargetRaySpace()},this.getControllerGrip=function(J1){let X1=L[J1];if(X1===void 0)X1=new Z5,L[J1]=X1;return X1.getGripSpace()},this.getHand=function(J1){let X1=L[J1];if(X1===void 0)X1=new Z5,L[J1]=X1;return X1.getHandSpace()};function y(J1){let X1=k.indexOf(J1.inputSource);if(X1===-1)return;let P1=L[X1];if(P1!==void 0)P1.update(J1.inputSource,J1.frame,X||W),P1.dispatchEvent({type:J1.type,data:J1.inputSource})}function s(){K.removeEventListener("select",y),K.removeEventListener("selectstart",y),K.removeEventListener("selectend",y),K.removeEventListener("squeeze",y),K.removeEventListener("squeezestart",y),K.removeEventListener("squeezeend",y),K.removeEventListener("end",s),K.removeEventListener("inputsourceschange",h);for(let J1=0;J1<L.length;J1++){let X1=k[J1];if(X1===null)continue;k[J1]=null,L[J1].disconnect(X1)}f=null,T=null,M.reset();for(let J1 in R)delete R[J1];if(J.setRenderTarget(z),F=null,E=null,G=null,K=null,I=null,q1.stop(),$.isPresenting=!1,J.setPixelRatio(q),J.setSize(B.width,B.height,!1),V!==null){let J1=V.camera;J1.fov=V.fov,J1.zoom=V.zoom,J1.updateProjectionMatrix(),V=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J1){if(Q=J1,$.isPresenting===!0)J0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J1){if(H=J1,$.isPresenting===!0)J0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||W},this.setReferenceSpace=function(J1){X=J1},this.getBaseLayer=function(){return E!==null?E:F},this.getBinding=function(){if(G===null&&O)G=new XRWebGLBinding(K,Z);return G},this.getFrame=function(){return N},this.getSession=function(){return K},this.setSession=async function(J1){if(K=J1,K!==null){if(z=J.getRenderTarget(),K.addEventListener("select",y),K.addEventListener("selectstart",y),K.addEventListener("selectend",y),K.addEventListener("squeeze",y),K.addEventListener("squeezestart",y),K.addEventListener("squeezeend",y),K.addEventListener("end",s),K.addEventListener("inputsourceschange",h),D.xrCompatible!==!0)await Z.makeXRCompatible();if(q=J.getPixelRatio(),J.getSize(B),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let P1={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:Q};F=new XRWebGLLayer(K,Z,P1),K.updateRenderState({baseLayer:F}),J.setPixelRatio(1),J.setSize(F.framebufferWidth,F.framebufferHeight,!1),I=new v6(F.framebufferWidth,F.framebufferHeight,{format:_8,type:n6,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let P1=null,L1=null,T1=null;if(D.depth)T1=D.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,P1=D.stencil?P8:M7,L1=D.stencil?q7:r8;let V1={colorFormat:Z.RGBA8,depthFormat:T1,scaleFactor:Q};G=this.getBinding(),E=G.createProjectionLayer(V1),K.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),I=new v6(E.textureWidth,E.textureHeight,{format:_8,type:n6,depthTexture:new e8(E.textureWidth,E.textureHeight,L1,void 0,void 0,void 0,void 0,void 0,void 0,P1),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(Y),X=null,W=await K.requestReferenceSpace(H),q1.setContext(K),q1.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function h(J1){for(let X1=0;X1<J1.removed.length;X1++){let P1=J1.removed[X1],L1=k.indexOf(P1);if(L1>=0)k[L1]=null,L[L1].disconnect(P1)}for(let X1=0;X1<J1.added.length;X1++){let P1=J1.added[X1],L1=k.indexOf(P1);if(L1===-1){for(let V1=0;V1<L.length;V1++)if(V1>=k.length){k.push(P1),L1=V1;break}else if(k[V1]===null){k[V1]=P1,L1=V1;break}if(L1===-1)break}let T1=L[L1];if(T1)T1.connect(P1)}}function n(J1,X1){if(X1===null)J1.matrixWorld.copy(J1.matrix);else J1.matrixWorld.multiplyMatrices(X1.matrixWorld,J1.matrix);J1.matrixWorldInverse.copy(J1.matrixWorld).invert()}this.updateCamera=function(J1){if(K===null)return;let{near:X1,far:P1}=J1;if(M.texture!==null){if(M.depthNear>0)X1=M.depthNear;if(M.depthFar>0)P1=M.depthFar}if(v.near=j.near=A.near=X1,v.far=j.far=A.far=P1,f!==v.near||T!==v.far)K.updateRenderState({depthNear:v.near,depthFar:v.far}),f=v.near,T=v.far;v.layers.mask=J1.layers.mask|6,A.layers.mask=v.layers.mask&-5,j.layers.mask=v.layers.mask&-3;let L1=J1.parent,T1=v.cameras;n(v,L1);for(let V1=0;V1<T1.length;V1++)n(T1[V1],L1);if(v.projectionMatrix.copy(A.projectionMatrix),v.projectionMatrixInverse.copy(A.projectionMatrixInverse),V===null&&J1.isPerspectiveCamera)V={camera:J1,fov:J1.fov,zoom:J1.zoom};c(J1,v,L1)};function c(J1,X1,P1){if(P1===null)J1.matrix.copy(X1.matrixWorld);else J1.matrix.copy(P1.matrixWorld),J1.matrix.invert(),J1.matrix.multiply(X1.matrixWorld);if(J1.matrix.decompose(J1.position,J1.quaternion,J1.scale),J1.updateMatrixWorld(!0),J1.projectionMatrix.copy(X1.projectionMatrix),J1.projectionMatrixInverse.copy(X1.projectionMatrixInverse),J1.isPerspectiveCamera)J1.fov=$9*2*Math.atan(1/J1.projectionMatrix.elements[5]),J1.zoom=1}this.getCamera=function(){return v},this.getFoveation=function(){if(E===null&&F===null)return;return Y},this.setFoveation=function(J1){if(Y=J1,E!==null)E.fixedFoveation=J1;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=J1},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(v)},this.getCameraTexture=function(J1){return R[J1]};let i=null;function Z1(J1,X1){if(U=X1.getViewerPose(X||W),N=X1,U!==null){let P1=U.views;if(F!==null)J.setRenderTargetFramebuffer(I,F.framebuffer),J.setRenderTarget(I);let L1=!1;if(P1.length!==v.cameras.length)v.cameras.length=0,L1=!0;for(let n1=0;n1<P1.length;n1++){let d1=P1[n1],F0=null;if(F!==null)F0=F.getViewport(d1);else{let N1=G.getViewSubImage(E,d1);if(F0=N1.viewport,n1===0)J.setRenderTargetTextures(I,N1.colorTexture,N1.depthStencilTexture),J.setRenderTarget(I)}let K1=S[n1];if(K1===void 0)K1=new q6,K1.layers.enable(n1),K1.viewport=new j0,S[n1]=K1;if(K1.matrix.fromArray(d1.transform.matrix),K1.matrix.decompose(K1.position,K1.quaternion,K1.scale),K1.projectionMatrix.fromArray(d1.projectionMatrix),K1.projectionMatrixInverse.copy(K1.projectionMatrix).invert(),K1.viewport.set(F0.x,F0.y,F0.width,F0.height),n1===0)v.matrix.copy(K1.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale);if(L1===!0)v.cameras.push(K1)}let T1=K.enabledFeatures;if(T1&&T1.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&O){G=$.getBinding();let n1=G.getDepthInformation(P1[0]);if(n1&&n1.isValid&&n1.texture)M.init(n1,K.renderState)}if(T1&&T1.includes("camera-access")&&O){J.state.unbindTexture(),G=$.getBinding();for(let n1=0;n1<P1.length;n1++){let d1=P1[n1].camera;if(d1){let F0=R[d1];if(!F0)F0=new IJ,R[d1]=F0;let K1=G.getCameraImage(d1);F0.sourceTexture=K1}}}}for(let P1=0;P1<L.length;P1++){let L1=k[P1],T1=L[P1];if(L1!==null&&T1!==void 0)T1.update(L1,X1,X||W)}if(i)i(J1,X1);if(X1.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X1});N=null}let q1=new gH;q1.setAnimationLoop(Z1),this.setAnimationLoop=function(J1){i=J1},this.dispose=function(){}}}var SD=new P0,KY=new W0;KY.set(-1,0,0,0,1,0,0,0,1);function jD(J,Z){function $(R,D){if(R.matrixAutoUpdate===!0)R.updateMatrix();D.value.copy(R.matrix)}function K(R,D){if(D.color.getRGB(R.fogColor.value,a$(J)),D.isFog)R.fogNear.value=D.near,R.fogFar.value=D.far;else if(D.isFogExp2)R.fogDensity.value=D.density}function Q(R,D,z,I,L){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)W(R,D);else if(D.isMeshLambertMaterial){if(W(R,D),D.envMap)R.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)W(R,D),E(R,D);else if(D.isMeshPhongMaterial){if(W(R,D),G(R,D),D.envMap)R.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(W(R,D),F(R,D),D.isMeshPhysicalMaterial)N(R,D,L)}else if(D.isMeshMatcapMaterial)W(R,D),O(R,D);else if(D.isMeshDepthMaterial)W(R,D);else if(D.isMeshDistanceMaterial)W(R,D),M(R,D);else if(D.isMeshNormalMaterial)W(R,D);else if(D.isLineBasicMaterial){if(H(R,D),D.isLineDashedMaterial)Y(R,D)}else if(D.isPointsMaterial)X(R,D,z,I);else if(D.isSpriteMaterial)U(R,D);else if(D.isShadowMaterial)R.color.value.copy(D.color),R.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(R,D){if(R.opacity.value=D.opacity,D.color)R.diffuse.value.copy(D.color);if(D.emissive)R.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)R.map.value=D.map,$(D.map,R.mapTransform);if(D.alphaMap)R.alphaMap.value=D.alphaMap,$(D.alphaMap,R.alphaMapTransform);if(D.bumpMap){if(R.bumpMap.value=D.bumpMap,$(D.bumpMap,R.bumpMapTransform),R.bumpScale.value=D.bumpScale,D.side===K6)R.bumpScale.value*=-1}if(D.normalMap){if(R.normalMap.value=D.normalMap,$(D.normalMap,R.normalMapTransform),R.normalScale.value.copy(D.normalScale),D.side===K6)R.normalScale.value.negate()}if(D.displacementMap)R.displacementMap.value=D.displacementMap,$(D.displacementMap,R.displacementMapTransform),R.displacementScale.value=D.displacementScale,R.displacementBias.value=D.displacementBias;if(D.emissiveMap)R.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,R.emissiveMapTransform);if(D.specularMap)R.specularMap.value=D.specularMap,$(D.specularMap,R.specularMapTransform);if(D.alphaTest>0)R.alphaTest.value=D.alphaTest;let z=Z.get(D),I=z.envMap,L=z.envMapRotation;if(I){if(R.envMap.value=I,R.envMapRotation.value.setFromMatrix4(SD.makeRotationFromEuler(L)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)R.envMapRotation.value.premultiply(KY);R.reflectivity.value=D.reflectivity,R.ior.value=D.ior,R.refractionRatio.value=D.refractionRatio}if(D.lightMap)R.lightMap.value=D.lightMap,R.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,R.lightMapTransform);if(D.aoMap)R.aoMap.value=D.aoMap,R.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,R.aoMapTransform)}function H(R,D){if(R.diffuse.value.copy(D.color),R.opacity.value=D.opacity,D.map)R.map.value=D.map,$(D.map,R.mapTransform)}function Y(R,D){R.dashSize.value=D.dashSize,R.totalSize.value=D.dashSize+D.gapSize,R.scale.value=D.scale}function X(R,D,z,I){if(R.diffuse.value.copy(D.color),R.opacity.value=D.opacity,R.size.value=D.size*z,R.scale.value=I*0.5,D.map)R.map.value=D.map,$(D.map,R.uvTransform);if(D.alphaMap)R.alphaMap.value=D.alphaMap,$(D.alphaMap,R.alphaMapTransform);if(D.alphaTest>0)R.alphaTest.value=D.alphaTest}function U(R,D){if(R.diffuse.value.copy(D.color),R.opacity.value=D.opacity,R.rotation.value=D.rotation,D.map)R.map.value=D.map,$(D.map,R.mapTransform);if(D.alphaMap)R.alphaMap.value=D.alphaMap,$(D.alphaMap,R.alphaMapTransform);if(D.alphaTest>0)R.alphaTest.value=D.alphaTest}function G(R,D){R.specular.value.copy(D.specular),R.shininess.value=Math.max(D.shininess,0.0001)}function E(R,D){if(D.gradientMap)R.gradientMap.value=D.gradientMap}function F(R,D){if(R.metalness.value=D.metalness,D.metalnessMap)R.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,R.metalnessMapTransform);if(R.roughness.value=D.roughness,D.roughnessMap)R.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,R.roughnessMapTransform);if(D.envMap)R.envMapIntensity.value=D.envMapIntensity}function N(R,D,z){if(R.ior.value=D.ior,D.diffuseRoughness>0){if(R.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)R.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,R.diffuseRoughnessMapTransform)}if(D.sheen>0){if(R.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),R.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)R.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,R.sheenColorMapTransform);if(D.sheenRoughnessMap)R.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,R.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(R.clearcoat.value=D.clearcoat,R.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)R.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,R.clearcoatMapTransform);if(D.clearcoatRoughnessMap)R.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,R.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(R.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,R.clearcoatNormalMapTransform),R.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===K6)R.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)R.dispersion.value=D.dispersion;if(D.retroreflectivity>0)R.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(R.iridescence.value=D.iridescence,R.iridescenceIOR.value=D.iridescenceIOR,R.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,R.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)R.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,R.iridescenceMapTransform);if(D.iridescenceThicknessMap)R.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,R.iridescenceThicknessMapTransform)}if(D.transmission>0){if(R.transmission.value=D.transmission,R.transmissionSamplerMap.value=z.texture,R.transmissionSamplerSize.value.set(z.width,z.height),D.transmissionMap)R.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,R.transmissionMapTransform);if(R.thickness.value=D.thickness,D.thicknessMap)R.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,R.thicknessMapTransform);R.attenuationDistance.value=D.attenuationDistance,R.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(R.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)R.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,R.anisotropyMapTransform)}if(R.specularIntensity.value=D.specularIntensity,R.specularColor.value.copy(D.specularColor),D.specularColorMap)R.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,R.specularColorMapTransform);if(D.specularIntensityMap)R.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,R.specularIntensityMapTransform)}function O(R,D){if(D.matcap)R.matcap.value=D.matcap}function M(R,D){let z=Z.get(D).light;R.referencePosition.value.setFromMatrixPosition(z.matrixWorld),R.nearDistance.value=z.shadow.camera.near,R.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Q}}function fD(J,Z,$,K){let Q={},W={};function H(z,I){let L=I.program;K.uniformBlockBinding(z,L,Q[z.id])}function Y(z,I){let L=Q[z.id];if(L===void 0)O(z),L=X(z),Q[z.id]=L,z.addEventListener("dispose",R);let k=I.program;K.updateUBOMapping(z,k);let B=Z.render.frame;if(W[z.id]!==B)U(z),W[z.id]=B}function X(z){let I=J.createBuffer(),L=z.__size,k=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,L,k),J.bindBuffer(J.UNIFORM_BUFFER,null),I}function U(z){let I=Q[z.id],L=z.uniforms,k=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,I);for(let B=0,q=L.length;B<q;B++){let V=L[B];if(Array.isArray(V))for(let A=0,j=V.length;A<j;A++)G(V[A],B,A,k);else G(V,B,0,k)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(z,I,L,k){if(F(z,I,L,k)===!0){let{__offset:B,value:q}=z;if(Array.isArray(q)){let V=0;for(let A=0;A<q.length;A++){let j=q[A],S=M(j,!0);E(j,z.__data,V),V+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else E(q,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,B,z.__data)}}function E(z,I,L){if(typeof z==="number"||typeof z==="boolean")I[L]=z;else if(z.isMatrix3)I[L]=z.elements[0],I[L+1]=z.elements[1],I[L+2]=z.elements[2],I[L+3]=0,I[L+4]=z.elements[3],I[L+5]=z.elements[4],I[L+6]=z.elements[5],I[L+7]=0,I[L+8]=z.elements[6],I[L+9]=z.elements[7],I[L+10]=z.elements[8],I[L+11]=0;else if(ArrayBuffer.isView(z))I.set(z.subarray(0,I.length-L),L);else z.toArray(I,L)}function F(z,I,L,k){let B=z.value,q=I+"_"+L;if(Array.isArray(B)){if(k[q]===void 0)k[q]=[];let V=k[q],A=!1;for(let j=0;j<B.length;j++)if(N(B[j],V,j)===!0)A=!0;return A}return N(B,k,q)}function N(z,I,L){if(I[L]===void 0){if(typeof z==="number"||typeof z==="boolean")I[L]=z;else if(ArrayBuffer.isView(z))I[L]=z.slice();else I[L]=z.clone();return!0}else{let k=I[L];if(typeof z==="number"||typeof z==="boolean"){if(k!==z)return I[L]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(k.equals(z)===!1)return k.copy(z),!0}return!1}function O(z){let I=z.uniforms,L=0,k=16;for(let q=0,V=I.length;q<V;q++){let A=Array.isArray(I[q])?I[q]:[I[q]];for(let j=0,S=A.length;j<S;j++){let v=A[j],f=Array.isArray(v.value)?v.value:[v.value],T=Array.isArray(I[q])||Array.isArray(v.value),y=L;for(let h=0,n=f.length;h<n;h++){let c=f[h],i=M(c,T),Z1=L%k,q1=Z1%i.boundary,J1=Z1+q1;if(L+=q1,J1!==0&&k-J1<i.storage)L+=k-J1;if(h===0)y=L;L+=i.storage}let s=v.type==="int"?Int32Array:v.type==="uint"?Uint32Array:Float32Array;v.__data=new s((L-y)/Float32Array.BYTES_PER_ELEMENT),v.__offset=y}}let B=L%k;if(B>0)L+=k-B;return z.__size=L,z.__cache={},this}function M(z,I){let L={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")L.boundary=4,L.storage=4;else if(z.isVector2)L.boundary=8,L.storage=8;else if(z.isVector3||z.isColor)L.boundary=16,L.storage=12;else if(z.isVector4)L.boundary=16,L.storage=16;else if(z.isMatrix3)L.boundary=16,L.storage=48;else if(z.isMatrix4)L.boundary=16,L.storage=64;else if(z.isTexture)J0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))L.boundary=16,L.storage=z.byteLength;else J0("WebGLRenderer: Unsupported uniform value type.",z);if(I===!0)L.boundary=16,L.storage=Math.ceil(L.storage/16)*16;return L}function R(z){let I=z.target;I.removeEventListener("dispose",R),J.deleteBuffer(Q[I.id]),delete Q[I.id],delete W[I.id]}function D(){for(let z in Q)J.deleteBuffer(Q[z]);Q={},W={}}return{bind:H,update:Y,dispose:D}}var vD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),X8=null;function yD(){if(X8===null)X8=new RJ(vD,16,16,L7,Y8),X8.name="DFG_LUT",X8.minFilter=j6,X8.magFilter=j6,X8.wrapS=WJ,X8.wrapT=WJ,X8.generateMipmaps=!1,X8.needsUpdate=!0;return X8}class MK{constructor(J={}){let{canvas:Z=eW(),context:$=null,depth:K=!0,stencil:Q=!1,alpha:W=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:F=n6}=J;this.isWebGLRenderer=!0;let N;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=$.getContextAttributes().alpha}else N=W;let O=F,M=new Set([J$,eZ,tZ]),R=new Set([n6,r8,r9,q7,aZ,rZ]),D=new Uint32Array(4),z=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,k=null,B=[],q=[],V=null;this.domElement=Z,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=H8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,S=null,v=null,f=null,T=null;this._outputColorSpace=NJ;let y=0,s=0,h=null,n=-1,c=null,i=new j0,Z1=new j0,q1=null,J1=new U0(0),X1=0,P1=Z.width,L1=Z.height,T1=1,V1=null,H0=null,n1=new j0(0,0,P1,L1),d1=new j0(0,0,P1,L1),F0=!1,K1=new F7,N1=new MJ,E1=!1,f1=!1,S1=new P0,s1=new g,c1=new j0,$0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y0=!1;function z0(){return h===null?T1:1}let m=$;function I0(P,p){return Z.getContext(P,p)}let e1,w0,G1,B0,o1,r1,b0,w,C,u,W1,$1,M1,B1,r,e,R1,i1,b,t,Q1,D1,A1;try{let P={alpha:!0,depth:K,stencil:Q,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Z)Z.setAttribute("data-engine",`three.js r${QW}`);if(Z.addEventListener("webglcontextlost",F1,!1),Z.addEventListener("webglcontextrestored",Z0,!1),Z.addEventListener("webglcontextcreationerror",p1,!1),m===null){if(m=I0("webgl2",P),m===null)if(I0("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}k1()}catch(P){throw Z.removeEventListener("webglcontextlost",F1,!1),Z.removeEventListener("webglcontextrestored",Z0,!1),Z.removeEventListener("webglcontextcreationerror",p1,!1),t1("WebGLRenderer: "+P.message),P}function k1(){if(e1=new nF(m),e1.init(),Q1=new AD(m,e1),w0=new yF(m,e1,J,Q1),G1=new _D(m,e1),w0.reversedDepthBuffer&&E)G1.buffers.depth.setReversed(!0);v=m.createFramebuffer(),f=m.createFramebuffer(),T=m.createFramebuffer(),B0=new oF(m),o1=new FD,r1=new PD(m,e1,G1,o1,w0,Q1,B0),b0=new cF(A),w=new iU(m),D1=new fF(m,w),C=new sF(m,w,B0,D1),u=new rF(m,C,w,D1,B0),i1=new aF(m,w0,r1),r=new xF(o1),W1=new ED(A,b0,e1,w0,D1,r),$1=new jD(A,o1),M1=new DD,B1=new VD(e1),R1=new jF(A,b0,G1,u,N,Y),e=new CD(A,u,w0),A1=new fD(m,B0,w0,G1),b=new vF(m,e1,B0),t=new iF(m,e1,B0),B0.programs=W1.programs,A.capabilities=w0,A.extensions=e1,A.properties=o1,A.renderLists=M1,A.shadowMap=e,A.state=G1,A.info=B0}if(O!==n6)V=new eF(O,Z.width,Z.height,H,K,Q);let y1=new $Y(A,m);this.xr=y1,this.getContext=function(){return m},this.getContextAttributes=function(){return m.getContextAttributes()},this.forceContextLoss=function(){let P=e1.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=e1.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return T1},this.setPixelRatio=function(P){if(P===void 0||P===T1)return;T1=P,this.setSize(P1,L1,!1)},this.getSize=function(P){return P.set(P1,L1)},this.setSize=function(P,p,a=!0){if(y1.isPresenting){J0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(P1=P,L1=p,Z.width=Math.floor(P*T1),Z.height=Math.floor(p*T1),a===!0)Z.style.width=P+"px",Z.style.height=p+"px";if(V!==null)V.setSize(Z.width,Z.height);this.setViewport(0,0,P,p)},this.getDrawingBufferSize=function(P){return P.set(P1*T1,L1*T1).floor()},this.setDrawingBufferSize=function(P,p,a){if(P1=P,L1=p,T1=a,Z.width=Math.floor(P*a),Z.height=Math.floor(p*a),V!==null)V.setSize(Z.width,Z.height);this.setViewport(0,0,P,p)},this.setEffects=function(P){if(O===n6){t1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let p=0;p<P.length;p++)if(P[p].isOutputPass===!0){J0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(i)},this.getViewport=function(P){return P.copy(n1)},this.setViewport=function(P,p,a,d){if(P.isVector4)n1.set(P.x,P.y,P.z,P.w);else n1.set(P,p,a,d);G1.viewport(i.copy(n1).multiplyScalar(z0()).round())},this.getScissor=function(P){return P.copy(d1)},this.setScissor=function(P,p,a,d){if(P.isVector4)d1.set(P.x,P.y,P.z,P.w);else d1.set(P,p,a,d);G1.scissor(Z1.copy(d1).multiplyScalar(z0()).round())},this.getScissorTest=function(){return F0},this.setScissorTest=function(P){G1.setScissorTest(F0=P)},this.setOpaqueSort=function(P){V1=P},this.setTransparentSort=function(P){H0=P},this.getClearColor=function(P){return P.copy(R1.getClearColor())},this.setClearColor=function(){R1.setClearColor(...arguments)},this.getClearAlpha=function(){return R1.getClearAlpha()},this.setClearAlpha=function(){R1.setClearAlpha(...arguments)},this.clear=function(P=!0,p=!0,a=!0){let d=0;if(P){let l=!1;if(h!==null){let z1=h.texture.format;l=M.has(z1)}if(l){let z1=h.texture.type,b1=R.has(z1),I1=R1.getClearColor(),j1=R1.getClearAlpha(),u1=I1.r,a1=I1.g,X0=I1.b;if(b1)D[0]=u1,D[1]=a1,D[2]=X0,D[3]=j1,m.clearBufferuiv(m.COLOR,0,D);else z[0]=u1,z[1]=a1,z[2]=X0,z[3]=j1,m.clearBufferiv(m.COLOR,0,z)}else d|=m.COLOR_BUFFER_BIT}if(p)d|=m.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(a)d|=m.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(d!==0)m.clear(d)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),S=P},this.dispose=function(){if(Z.removeEventListener("webglcontextlost",F1,!1),Z.removeEventListener("webglcontextrestored",Z0,!1),Z.removeEventListener("webglcontextcreationerror",p1,!1),V!==null)V.dispose();R1.dispose(),M1.dispose(),B1.dispose(),r1.dispose(),o1.dispose(),b0.dispose(),u.dispose(),C.dispose(),D1.dispose(),A1.dispose(),W1.dispose(),y1.dispose(),y1.removeEventListener("sessionstart",k5),y1.removeEventListener("sessionend",C5),O8.stop()};function F1(P){P.preventDefault(),g$("WebGLRenderer: Context Lost."),j=!0}function Z0(){g$("WebGLRenderer: Context Restored."),j=!1;let P=B0.autoReset,p=e.enabled,a=e.autoUpdate,d=e.needsUpdate,l=e.type;k1(),B0.autoReset=P,e.enabled=p,e.autoUpdate=a,e.needsUpdate=d,e.type=l}function p1(P){t1("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function w1(P){let p=P.target;p.removeEventListener("dispose",w1),K0(p)}function K0(P){g0(P),o1.remove(P)}function g0(P){let p=o1.get(P).programs;if(p!==void 0){if(p.forEach(function(a){W1.releaseProgram(a)}),P.isShaderMaterial||P.isNodeMaterial)W1.releaseShaderCache(P)}}this.renderBufferDirect=function(P,p,a,d,l,z1){if(p===null)p=$0;let b1=l.isMesh&&l.matrixWorld.determinantAffine()<0,I1=HZ(P,p,a,d,l);G1.setMaterial(d,b1);let j1=a.index,u1=1;if(d.wireframe===!0){if(j1=C.getWireframeAttribute(a),j1===void 0)return;u1=2}let a1=a.drawRange,X0=a.attributes.position,m1=a1.start*u1,G0=(a1.start+a1.count)*u1;if(z1!==null)m1=Math.max(m1,z1.start*u1),G0=Math.min(G0,(z1.start+z1.count)*u1);if(j1!==null)m1=Math.max(m1,0),G0=Math.min(G0,j1.count);else if(X0!==void 0&&X0!==null)m1=Math.max(m1,0),G0=Math.min(G0,X0.count);let S0=G0-m1;if(S0<0||S0===1/0)return;D1.setup(l,d,I1,a,j1);let C0,M0=b;if(j1!==null)C0=w.get(j1),M0=t,M0.setIndex(C0);if(l.isMesh)if(d.wireframe===!0)G1.setLineWidth(d.wireframeLinewidth*z0()),M0.setMode(m.LINES);else M0.setMode(m.TRIANGLES);else if(l.isLine){let x0=d.linewidth;if(x0===void 0)x0=1;if(G1.setLineWidth(x0*z0()),l.isLineSegments)M0.setMode(m.LINES);else if(l.isLineLoop)M0.setMode(m.LINE_LOOP);else M0.setMode(m.LINE_STRIP)}else if(l.isPoints)M0.setMode(m.POINTS);else if(l.isSprite)M0.setMode(m.TRIANGLES);if(l.isBatchedMesh)if(!e1.get("WEBGL_multi_draw")){let{_multiDrawStarts:x0,_multiDrawCounts:h1,_multiDrawCount:a0}=l,V0=j1?w.get(j1).bytesPerElement:1,K8=o1.get(d).currentProgram.getUniforms();for(let p0=0;p0<a0;p0++)K8.setValue(m,"_gl_DrawID",p0),M0.render(x0[p0]/V0,h1[p0])}else M0.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)M0.renderInstances(m1,S0,l.count);else if(a.isInstancedBufferGeometry){let x0=a._maxInstanceCount!==void 0?a._maxInstanceCount:1/0,h1=Math.min(a.instanceCount,x0);M0.renderInstances(m1,S0,h1)}else M0.render(m1,S0)};function W6(P,p,a,d){if(S!==null&&P.isNodeMaterial)S.setObject(d,P);if(E1===!0)r.setState(P,a,!1);if(P.transparent===!0&&P.side===X6&&P.forceSinglePass===!1)P.side=K6,P.needsUpdate=!0,q8(P,p,d),P.side=W9,P.needsUpdate=!0,q8(P,p,d),P.side=X6;else q8(P,p,d)}this.compile=function(P,p,a=null){if(a===null)a=P;if(S!==null)S.renderStart(P,p,a);if(k=B1.get(a),k.init(p),q.push(k),a.traverseVisible(function(l){if(l.isLight&&l.layers.test(p.layers)){if(k.pushLight(l),l.castShadow)k.pushShadow(l)}}),P!==a)P.traverseVisible(function(l){if(l.isLight&&l.layers.test(p.layers)){if(k.pushLight(l),l.castShadow)k.pushShadow(l)}});if(k.setupLights(),S!==null)S.updateLights(k.state.lightsArray);if(f1=this.localClippingEnabled,E1=r.init(this.clippingPlanes,f1),E1===!0)r.setGlobalState(this.clippingPlanes,p);if(S!==null)e.render(k.state.shadowsArray,a,p);let d=new Set;if(P.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let z1=l.material;if(z1)if(Array.isArray(z1))for(let b1=0;b1<z1.length;b1++){let I1=z1[b1];W6(I1,a,p,l),d.add(I1)}else W6(z1,a,p,l),d.add(z1)}),k=q.pop(),S!==null)S.renderEnd();return d},this.compileAsync=function(P,p,a=null){let d=this.compile(P,p,a);return new Promise((l)=>{function z1(){if(d.forEach(function(b1){let j1=o1.get(b1).currentProgram;if(j1===void 0||j1.isReady())d.delete(b1)}),d.size===0){l(P);return}setTimeout(z1,10)}if(e1.get("KHR_parallel_shader_compile")!==null)z1();else setTimeout(z1,10)})};let D8=null;function u8(P){if(D8)D8(P)}function k5(){O8.stop()}function C5(){O8.start()}let O8=new gH;if(O8.setAnimationLoop(u8),typeof self<"u")O8.setContext(self);this.setAnimationLoop=function(P){D8=P,y1.setAnimationLoop(P),P===null?O8.stop():O8.start()},y1.addEventListener("sessionstart",k5),y1.addEventListener("sessionend",C5),this.render=function(P,p){if(p!==void 0&&p.isCamera!==!0){t1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(S!==null)S.renderStart(P,p);let a=y1.enabled===!0&&y1.isPresenting===!0,d=V!==null&&(h===null||a)&&V.begin(A,h);if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(p.parent===null&&p.matrixWorldAutoUpdate===!0)p.updateMatrixWorld();if(y1.enabled===!0&&y1.isPresenting===!0&&(V===null||V.isCompositing()===!1)){if(y1.cameraAutoUpdate===!0)y1.updateCamera(p);p=y1.getCamera()}if(P.isScene===!0)P.onBeforeRender(A,P,p,h);if(k=B1.get(P,q.length),k.init(p),k.state.textureUnits=r1.getTextureUnits(),q.push(k),S1.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),p.isArrayCamera)N1.setFromArrayCamera(p);else K1.setFromProjectionMatrix(S1,h$,p.reversedDepth);if(f1=this.localClippingEnabled,E1=r.init(this.clippingPlanes,f1),L=M1.get(P,B.length),L.init(),B.push(L),this.info.render.frame++,y1.enabled===!0&&y1.isPresenting===!0){let b1=A.xr.getDepthSensingMesh();if(b1!==null)R8(b1,p,-1/0,A.sortObjects)}if(R8(P,p,0,A.sortObjects),L.finish(),S!==null)S.updateLights(k.state.lightsArray);if(A.sortObjects===!0)L.sort(V1,H0);if(Y0=y1.enabled===!1||y1.isPresenting===!1||y1.hasDepthSensing()===!1,Y0)R1.addToRenderList(L,P);if(this.info.autoReset===!0)this.info.reset();if(E1===!0)r.beginShadows();let l=k.state.shadowsArray;if(e.render(l,P,p),E1===!0)r.endShadows();if((d&&V.hasRenderPass())===!1){let{opaque:b1,transmissive:I1}=L;if(k.setupLights(),p.isArrayCamera){let j1=p.cameras;if(I1.length>0)for(let u1=0,a1=j1.length;u1<a1;u1++){let X0=j1[u1];o0(b1,I1,P,X0)}if(Y0)R1.render(P);for(let u1=0,a1=j1.length;u1<a1;u1++){let X0=j1[u1];d0(L,P,X0,X0.viewport)}}else{if(I1.length>0)o0(b1,I1,P,p);if(Y0)R1.render(P);d0(L,P,p)}}if(h!==null&&s===0)r1.updateMultisampleRenderTarget(h),r1.updateRenderTargetMipmap(h);if(d)V.end(A);if(P.isScene===!0)P.onAfterRender(A,P,p);if(D1.resetDefaultState(),n=-1,c=null,q.pop(),q.length>0){if(k=q[q.length-1],r1.setTextureUnits(k.state.textureUnits),E1===!0)r.setGlobalState(A.clippingPlanes,k.state.camera)}else k=null;if(B.pop(),B.length>0)L=B[B.length-1];else L=null;if(S!==null)S.renderEnd()};function R8(P,p,a,d){if(P.visible===!1)return;if(P.layers.test(p.layers)){if(P.isGroup)a=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(p)}else if(P.isLight){if(k.pushLight(P),P.castShadow)k.pushShadow(P)}else if(P.isSprite){let b1=p.isArrayCamera?N1:K1;if(!P.frustumCulled||P.intersectsFrustum(b1)){if(d)c1.setFromMatrixPosition(P.matrixWorld).applyMatrix4(S1);let I1=u.update(P),j1=P.material;if(j1.visible)L.push(P,I1,j1,a,c1.z,null,p)}}else if(P.isMesh||P.isLine||P.isPoints){let b1=p.isArrayCamera?N1:K1;if(!P.frustumCulled||P.intersectsFrustum(b1)){let I1=u.update(P),j1=P.material;if(d){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();c1.copy(P.boundingSphere.center)}else{if(I1.boundingSphere===null)I1.computeBoundingSphere();c1.copy(I1.boundingSphere.center)}c1.applyMatrix4(P.matrixWorld).applyMatrix4(S1)}if(Array.isArray(j1)){let u1=I1.groups;for(let a1=0,X0=u1.length;a1<X0;a1++){let m1=u1[a1],G0=j1[m1.materialIndex];if(G0&&G0.visible)L.push(P,I1,G0,a,c1.z,m1,p)}}else if(j1.visible)L.push(P,I1,j1,a,c1.z,null,p)}}}let z1=P.children;for(let b1=0,I1=z1.length;b1<I1;b1++)R8(z1[b1],p,a,d)}function d0(P,p,a,d){let{opaque:l,transmissive:z1,transparent:b1}=P;if(k.setupLightsView(a),E1===!0)r.setGlobalState(A.clippingPlanes,a);if(d)G1.viewport(i.copy(d));if(l.length>0)Q7(l,p,a);if(z1.length>0)Q7(z1,p,a);if(b1.length>0)Q7(b1,p,a);G1.buffers.depth.setTest(!0),G1.buffers.depth.setMask(!0),G1.buffers.color.setMask(!0),G1.setPolygonOffset(!1)}function o0(P,p,a,d){if((a.isScene===!0?a.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[d.id]===void 0){let m1=e1.has("EXT_color_buffer_half_float")||e1.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[d.id]=new v6(1,1,{generateMipmaps:!0,type:m1?Y8:n6,minFilter:Y9,samples:Math.max(4,w0.samples),stencilBuffer:Q,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q0.workingColorSpace})}let z1=k.state.transmissionRenderTarget[d.id],b1=d.viewport||i;z1.setSize(b1.z*A.transmissionResolutionScale,b1.w*A.transmissionResolutionScale);let I1=A.getRenderTarget(),j1=A.getActiveCubeFace(),u1=A.getActiveMipmapLevel();if(A.setRenderTarget(z1),A.getClearColor(J1),X1=A.getClearAlpha(),X1<1)A.setClearColor(16777215,0.5);if(A.clear(),Y0)R1.render(a);let a1=A.toneMapping;A.toneMapping=H8;let X0=d.viewport;if(d.viewport!==void 0)d.viewport=void 0;if(k.setupLightsView(d),E1===!0)r.setGlobalState(A.clippingPlanes,d);if(Q7(P,a,d),r1.updateMultisampleRenderTarget(z1),r1.updateRenderTargetMipmap(z1),e1.has("WEBGL_multisampled_render_to_texture")===!1){let m1=!1;for(let G0=0,S0=p.length;G0<S0;G0++){let C0=p[G0],{object:M0,geometry:x0,material:h1,group:a0}=C0;if(h1.side===X6&&M0.layers.test(d.layers)){let V0=h1.side;h1.side=K6,h1.needsUpdate=!0,d8(M0,a,d,x0,h1,a0),h1.side=V0,h1.needsUpdate=!0,m1=!0}}if(m1===!0)r1.updateMultisampleRenderTarget(z1),r1.updateRenderTargetMipmap(z1)}if(A.setRenderTarget(I1,j1,u1),A.setClearColor(J1,X1),X0!==void 0)d.viewport=X0;A.toneMapping=a1}function Q7(P,p,a){let d=p.isScene===!0?p.overrideMaterial:null;for(let l=0,z1=P.length;l<z1;l++){let b1=P[l],{object:I1,geometry:j1,group:u1}=b1,a1=b1.material;if(a1.allowOverride===!0&&d!==null)a1=d;if(I1.layers.test(a.layers))d8(I1,p,a,j1,a1,u1)}}function d8(P,p,a,d,l,z1){if(S!==null&&l.isNodeMaterial)S.setObject(P,l);if(P.onBeforeRender(A,p,a,d,l,z1),P.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),l.onBeforeRender(A,p,a,d,P,z1),l.transparent===!0&&l.side===X6&&l.forceSinglePass===!1)l.side=K6,l.needsUpdate=!0,A.renderBufferDirect(a,p,d,l,P,z1),l.side=W9,l.needsUpdate=!0,A.renderBufferDirect(a,p,d,l,P,z1),l.side=X6;else A.renderBufferDirect(a,p,d,l,P,z1);P.onAfterRender(A,p,a,d,l,z1)}function g7(P){let p=0;for(let a of P)if(a.texture!==null)p++;return p}function q8(P,p,a){if(p.isScene!==!0)p=$0;let d=o1.get(P),l=k.state.lights,z1=k.state.shadowsArray,b1=l.state.version,I1=W1.getParameters(P,l.state,z1,p,a,k.state.lightProbeGridArray),j1=W1.getProgramCacheKey(I1),u1=d.programs;d.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?p.environment:null,d.fog=p.fog;let a1=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;if(d.envMap=b0.get(P.envMap||d.environment,a1),d.envMapRotation=d.environment!==null&&P.envMap===null?p.environmentRotation:P.envMapRotation,u1===void 0)P.addEventListener("dispose",w1),u1=new Map,d.programs=u1,d.programVariants=new Map;let X0=u1.get(j1);if(X0!==void 0){if(d.currentProgram===X0&&d.lightsStateVersion===b1)return P5(P,I1),X0}else{if(I1.uniforms=W1.getUniforms(P),S!==null&&P.isNodeMaterial)S.build(P,a,I1);P.onBeforeCompile(I1,A),X0=W1.acquireProgram(I1,j1),u1.set(j1,X0),d.uniforms=I1.uniforms}let m1=d.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)m1.clippingPlanes=r.uniform;if(P5(P,I1),d.needsLights=YZ(P),d.lightsStateVersion=b1,d.needsLights)m1.ambientLightColor.value=l.state.ambient,m1.sunLights.value=l.state.sun,m1.sunLightShadows.value=l.state.sunShadow,m1.directionalLights.value=l.state.directional,m1.directionalLightShadows.value=l.state.directionalShadow,m1.spotLights.value=l.state.spot,m1.spotLightShadows.value=l.state.spotShadow,m1.rectAreaLights.value=l.state.rectArea,m1.ltc_1.value=l.state.rectAreaLTC1,m1.ltc_2.value=l.state.rectAreaLTC2,m1.pointLights.value=l.state.point,m1.pointLightShadows.value=l.state.pointShadow,m1.hemisphereLights.value=l.state.hemi,m1.sunShadowMatrix.value=l.state.sunShadowMatrix,m1.sunShadowCascade.value=l.state.sunShadowCascade,m1.directionalShadowMatrix.value=l.state.directionalShadowMatrix,m1.spotLightMatrix.value=l.state.spotLightMatrix,m1.spotLightMap.value=l.state.spotLightMap,m1.pointShadowMatrix.value=l.state.pointShadowMatrix;return d.numLightProbeGrids=g7(k.state.lightProbeGridArray),d.currentProgram=X0,d.uniformsList=null,X0}function _5(P,p,a,d,l){let z1=o1.get(P),b1=z1.currentProgram.id+","+d+","+l,I1=z1.programVariants.get(b1);if(I1===void 0)I1=q8(P,p,a),z1.programVariants.set(b1,I1);else z1.currentProgram=I1,z1.uniformsList=null,z1.outputColorSpace=d,z1.toneMapping=l;return I1}function C9(P){if(P.uniformsList===null){let p=P.currentProgram.getUniforms();P.uniformsList=X5.seqWithValue(p.seq,P.uniforms)}return P.uniformsList}function P5(P,p){let a=o1.get(P);a.outputColorSpace=p.outputColorSpace,a.batching=p.batching,a.batchingColor=p.batchingColor,a.instancing=p.instancing,a.instancingColor=p.instancingColor,a.instancingMorph=p.instancingMorph,a.skinning=p.skinning,a.morphTargets=p.morphTargets,a.morphNormals=p.morphNormals,a.morphColors=p.morphColors,a.morphTargetsCount=p.morphTargetsCount,a.numClippingPlanes=p.numClippingPlanes,a.numIntersection=p.numClipIntersection,a.vertexAlphas=p.vertexAlphas,a.vertexTangents=p.vertexTangents,a.toneMapping=p.toneMapping}function HZ(P,p,a,d,l){if(p.isScene!==!0)p=$0;r1.resetTextureUnits();let z1=p.fog,b1=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?p.environment:null,I1=h===null?A.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:q0.workingColorSpace,j1=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,u1=b0.get(d.envMap||b1,j1),a1=d.vertexColors===!0&&!!a.attributes.color&&a.attributes.color.itemSize===4,X0=!!a.attributes.tangent&&(!!d.normalMap||d.anisotropy>0),m1=!!a.morphAttributes.position,G0=!!a.morphAttributes.normal,S0=!!a.morphAttributes.color,C0=H8;if(d.toneMapped){if(h===null||h.isXRRenderTarget===!0)C0=A.toneMapping}let M0=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,x0=M0!==void 0?M0.length:0,h1=o1.get(d),a0=k.state.lights;if(E1===!0){if(f1===!0||P!==c){let O1=P===c&&d.id===n;r.setState(d,P,O1)}}let V0=!1,K8=!1;if(d.version===h1.__version){if(h1.needsLights&&h1.lightsStateVersion!==a0.state.version)V0=!0;else if(l.isBatchedMesh&&h1.batching===!1)V0=!0;else if(!l.isBatchedMesh&&h1.batching===!0)V0=!0;else if(l.isBatchedMesh&&h1.batchingColor===!0&&l._colorsTexture===null)V0=!0;else if(l.isBatchedMesh&&h1.batchingColor===!1&&l._colorsTexture!==null)V0=!0;else if(l.isInstancedMesh&&h1.instancing===!1)V0=!0;else if(!l.isInstancedMesh&&h1.instancing===!0)V0=!0;else if(l.isSkinnedMesh&&h1.skinning===!1)V0=!0;else if(!l.isSkinnedMesh&&h1.skinning===!0)V0=!0;else if(l.isInstancedMesh&&h1.instancingColor===!0&&l.instanceColor===null)V0=!0;else if(l.isInstancedMesh&&h1.instancingColor===!1&&l.instanceColor!==null)V0=!0;else if(l.isInstancedMesh&&h1.instancingMorph===!0&&l.morphTexture===null)V0=!0;else if(l.isInstancedMesh&&h1.instancingMorph===!1&&l.morphTexture!==null)V0=!0;else if(h1.envMap!==u1)V0=!0;else if(d.fog===!0&&h1.fog!==z1)V0=!0;else if(h1.numClippingPlanes!==void 0&&(h1.numClippingPlanes!==r.numPlanes||h1.numIntersection!==r.numIntersection))V0=!0;else if(h1.vertexAlphas!==a1)V0=!0;else if(h1.vertexTangents!==X0)V0=!0;else if(h1.morphTargets!==m1)V0=!0;else if(h1.morphNormals!==G0)V0=!0;else if(h1.morphColors!==S0)V0=!0;else if(h1.morphTargetsCount!==x0)V0=!0;else if(h1.numLightProbeGrids!==g7(k.state.lightProbeGridArray))V0=!0;else if(h1.outputColorSpace!==I1||h1.toneMapping!==C0)K8=!0}else V0=!0,h1.__version=d.version;let p0=h1.currentProgram;if(V0===!0||K8===!0){if(p0=K8===!0?_5(d,p,l,I1,C0):q8(d,p,l),S&&d.isNodeMaterial)S.onUpdateProgram(d,p0,h1)}let W7=!1,A6=!1,M8=!1,x=p0.getUniforms(),o=h1.uniforms;if(G1.useProgram(p0.program))W7=!0,A6=!0,M8=!0;if(d.id!==n)n=d.id,A6=!0;if(W7||c!==P){if(G1.buffers.depth.getReversed()&&P.reversedDepth!==!0)P._reversedDepth=!0,P.updateProjectionMatrix();x.setValue(m,"projectionMatrix",P.projectionMatrix),x.setValue(m,"viewMatrix",P.matrixWorldInverse);let l1=x.map.cameraPosition;if(l1!==void 0)l1.setValue(m,s1.setFromMatrixPosition(P.matrixWorld));if(w0.logarithmicDepthBuffer)x.setValue(m,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(d.isMeshPhongMaterial||d.isMeshToonMaterial||d.isMeshLambertMaterial||d.isMeshBasicMaterial||d.isMeshStandardMaterial||d.isShaderMaterial)x.setValue(m,"isOrthographic",P.isOrthographicCamera===!0);if(c!==P)c=P,A6=!0,M8=!0}if(h1.needsLights){if(a0.state.sunShadowMap.length>0)x.setValue(m,"sunShadowMap",a0.state.sunShadowMap,r1);if(a0.state.directionalShadowMap.length>0)x.setValue(m,"directionalShadowMap",a0.state.directionalShadowMap,r1);if(a0.state.spotShadowMap.length>0)x.setValue(m,"spotShadowMap",a0.state.spotShadowMap,r1);if(a0.state.pointShadowMap.length>0)x.setValue(m,"pointShadowMap",a0.state.pointShadowMap,r1)}if(l.isSkinnedMesh){x.setOptional(m,l,"bindMatrix"),x.setOptional(m,l,"bindMatrixInverse");let O1=l.skeleton;if(O1){if(O1.boneTexture===null)O1.computeBoneTexture();x.setValue(m,"boneTexture",O1.boneTexture,r1)}}if(l.isBatchedMesh){if(x.setOptional(m,l,"batchingTexture"),x.setValue(m,"batchingTexture",l._matricesTexture,r1),x.setOptional(m,l,"batchingIdTexture"),x.setValue(m,"batchingIdTexture",l._indirectTexture,r1),x.setOptional(m,l,"batchingColorTexture"),l._colorsTexture!==null)x.setValue(m,"batchingColorTexture",l._colorsTexture,r1)}let Y1=a.morphAttributes;if(Y1.position!==void 0||Y1.normal!==void 0||Y1.color!==void 0)i1.update(l,a,p0);if(A6||h1.receiveShadow!==l.receiveShadow)h1.receiveShadow=l.receiveShadow,x.setValue(m,"receiveShadow",l.receiveShadow);if((d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial)&&d.envMap===null&&p.environment!==null)o.envMapIntensity.value=p.environmentIntensity;if(o.dfgLUT!==void 0)o.dfgLUT.value=yD();if(A6){if(x.setValue(m,"toneMappingExposure",A.toneMappingExposure),h1.needsLights)_9(o,M8);if(z1&&d.fog===!0)$1.refreshFogUniforms(o,z1);if($1.refreshMaterialUniforms(o,d,T1,L1,k.state.transmissionRenderTarget[P.id]),h1.needsLights&&h1.numLightProbeGrids>0){let O1=I,l1=0;for(let D0 of k.state.lightProbeGridArray){if(D0.texture===null)continue;O1.textures[l1]=D0.texture,O1.min[l1]=D0.boundingBox.min,O1.max[l1]=D0.boundingBox.max,O1.resolution[l1]=D0.resolution,O1.intensity[l1]=D0.intensity,l1++}for(let D0 in O1)O1[D0].length=l1;o.probesSH.value=O1.textures,o.probesMin.value=O1.min,o.probesMax.value=O1.max,o.probesResolution.value=O1.resolution,o.probesIntensity.value=O1.intensity}X5.upload(m,C9(h1),o,r1)}if(d.isShaderMaterial&&d.uniformsNeedUpdate===!0)X5.upload(m,C9(h1),o,r1),d.uniformsNeedUpdate=!1;if(d.isSpriteMaterial)x.setValue(m,"center",l.center);if(x.setValue(m,"modelViewMatrix",l.modelViewMatrix),x.setValue(m,"normalMatrix",l.normalMatrix),x.setValue(m,"modelMatrix",l.matrixWorld),d.uniformsGroups!==void 0){let O1=d.uniformsGroups;for(let l1=0,D0=O1.length;l1<D0;l1++){let C1=O1[l1];A1.update(C1,p0),A1.bind(C1,p0)}}return p0}function _9(P,p){P.ambientLightColor.needsUpdate=p,P.sunLights.needsUpdate=p,P.sunLightShadows.needsUpdate=p,P.directionalLights.needsUpdate=p,P.directionalLightShadows.needsUpdate=p,P.pointLights.needsUpdate=p,P.pointLightShadows.needsUpdate=p,P.spotLights.needsUpdate=p,P.spotLightShadows.needsUpdate=p,P.rectAreaLights.needsUpdate=p,P.hemisphereLights.needsUpdate=p}function YZ(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return s},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(P,p,a){let d=o1.get(P);if(d.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,d.__autoAllocateDepthBuffer===!1)d.__useRenderToTexture=!1;o1.get(P.texture).__webglTexture=p,o1.get(P.depthTexture).__webglTexture=d.__autoAllocateDepthBuffer?void 0:a,d.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,p){let a=o1.get(P);a.__webglFramebuffer=p,a.__useDefaultFramebuffer=p===void 0},this.setRenderTarget=function(P,p=0,a=0){h=P,y=p,s=a;let d=null,l=!1,z1=!1;if(P){let I1=o1.get(P);if(I1.__useDefaultFramebuffer!==void 0){G1.bindFramebuffer(m.FRAMEBUFFER,I1.__webglFramebuffer),i.copy(P.viewport),Z1.copy(P.scissor),q1=P.scissorTest,G1.viewport(i),G1.scissor(Z1),G1.setScissorTest(q1),n=-1;return}else if(I1.__webglFramebuffer===void 0)r1.setupRenderTarget(P);else if(I1.__hasExternalTextures)r1.rebindTextures(P,o1.get(P.texture).__webglTexture,o1.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let a1=P.depthTexture;if(I1.__boundDepthTexture!==a1){if(a1!==null&&o1.has(a1)&&(P.width!==a1.image.width||P.height!==a1.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");r1.setupDepthRenderbuffer(P)}}let j1=P.texture;if(j1.isData3DTexture||j1.isDataArrayTexture||j1.isCompressedArrayTexture)z1=!0;let u1=o1.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(u1[p]))d=u1[p][a];else d=u1[p];l=!0}else if(P.samples>0&&r1.useMultisampledRTT(P)===!1)d=o1.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(u1))d=u1[a];else d=u1;i.copy(P.viewport),Z1.copy(P.scissor),q1=P.scissorTest}else i.copy(n1).multiplyScalar(T1).round(),Z1.copy(d1).multiplyScalar(T1).round(),q1=F0;if(a!==0)d=v;if(G1.bindFramebuffer(m.FRAMEBUFFER,d))G1.drawBuffers(P,d);if(G1.viewport(i),G1.scissor(Z1),G1.setScissorTest(q1),l){let I1=o1.get(P.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_CUBE_MAP_POSITIVE_X+p,I1.__webglTexture,a)}else if(z1){let I1=p;for(let j1=0;j1<P.textures.length;j1++){let u1=o1.get(P.textures[j1]);m.framebufferTextureLayer(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0+j1,u1.__webglTexture,a,I1)}}else if(P!==null&&a!==0){let I1=o1.get(P.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,I1.__webglTexture,a)}n=-1};function P9(P){let p=o1.get(P);if(p.__readFormat!==P.format||p.__readType!==P.type)p.__readFormat=P.format,p.__readType=P.type,p.__formatReadable=w0.textureFormatReadable(P.format),p.__typeReadable=w0.textureTypeReadable(P.type);return p}if(this.readRenderTargetPixels=function(P,p,a,d,l,z1,b1,I1=0){if(!(P&&P.isWebGLRenderTarget)){t1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j1=o1.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&b1!==void 0)j1=j1[b1];if(Array.isArray(j1))j1=j1[0];if(j1){let u1=G1.getBoundFramebuffer(m.READ_FRAMEBUFFER);G1.bindFramebuffer(m.READ_FRAMEBUFFER,j1);try{let a1=P.textures[I1],X0=a1.format,m1=a1.type;if(P.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+I1);let G0=P9(a1);if(G0.__formatReadable===!1){t1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(G0.__typeReadable===!1){t1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(p>=0&&p<=P.width-d&&(a>=0&&a<=P.height-l))m.readPixels(p,a,d,l,Q1.convert(X0),Q1.convert(m1),z1)}finally{G1.bindFramebuffer(m.READ_FRAMEBUFFER,u1)}}},this.readRenderTargetPixelsAsync=async function(P,p,a,d,l,z1,b1,I1=0){if(!(P&&P.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j1=o1.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&b1!==void 0)j1=j1[b1];if(Array.isArray(j1))j1=j1[0];if(j1)if(p>=0&&p<=P.width-d&&(a>=0&&a<=P.height-l)){let u1=G1.getBoundFramebuffer(m.READ_FRAMEBUFFER);G1.bindFramebuffer(m.READ_FRAMEBUFFER,j1);let a1=P.textures[I1],X0=a1.format,m1=a1.type;if(P.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+I1);let G0=P9(a1);if(G0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(G0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let S0=m.createBuffer();m.bindBuffer(m.PIXEL_PACK_BUFFER,S0),m.bufferData(m.PIXEL_PACK_BUFFER,z1.byteLength,m.STREAM_READ),m.readPixels(p,a,d,l,Q1.convert(X0),Q1.convert(m1),0),m.bindBuffer(m.PIXEL_PACK_BUFFER,null),G1.bindFramebuffer(m.READ_FRAMEBUFFER,u1);let C0=m.fenceSync(m.SYNC_GPU_COMMANDS_COMPLETE,0);return m.flush(),await ZH(m,C0,4),m.bindBuffer(m.PIXEL_PACK_BUFFER,S0),m.getBufferSubData(m.PIXEL_PACK_BUFFER,0,z1),m.bindBuffer(m.PIXEL_PACK_BUFFER,null),m.deleteBuffer(S0),m.deleteSync(C0),z1}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,p=null,a=0){let d=Math.pow(2,-a),l=Math.floor(P.image.width*d),z1=Math.floor(P.image.height*d),b1=p!==null?p.x:0,I1=p!==null?p.y:0;r1.setTexture2D(P,0),G1.activeTexture(m.TEXTURE0),m.copyTexSubImage2D(m.TEXTURE_2D,a,0,0,b1,I1,l,z1),G1.unbindTexture()},this.copyTextureToTexture=function(P,p,a=null,d=null,l=0,z1=0){let b1,I1,j1,u1,a1,X0,m1,G0,S0,C0=P.isCompressedTexture?P.mipmaps[z1]:P.image;if(a!==null)b1=a.max.x-a.min.x,I1=a.max.y-a.min.y,j1=a.isBox3?a.max.z-a.min.z:1,u1=a.min.x,a1=a.min.y,X0=a.isBox3?a.min.z:0;else{let x=Math.pow(2,-l);if(b1=Math.floor(P.width*x),I1=Math.floor(P.height*x),P.isDataArrayTexture)j1=C0.depth;else if(P.isData3DTexture)j1=Math.floor(C0.depth*x);else j1=1;u1=0,a1=0,X0=0}if(d!==null)m1=d.x,G0=d.y,S0=d.z;else m1=0,G0=0,S0=0;let M0=Q1.convert(p.format),x0=Q1.convert(p.type),h1;if(p.isData3DTexture)r1.setTexture3D(p,0),h1=m.TEXTURE_3D;else if(p.isDataArrayTexture||p.isCompressedArrayTexture)r1.setTexture2DArray(p,0),h1=m.TEXTURE_2D_ARRAY;else r1.setTexture2D(p,0),h1=m.TEXTURE_2D;G1.activeTexture(m.TEXTURE0),G1.pixelStorei(m.UNPACK_FLIP_Y_WEBGL,p.flipY),G1.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),G1.pixelStorei(m.UNPACK_ALIGNMENT,p.unpackAlignment);let a0=G1.getParameter(m.UNPACK_ROW_LENGTH),V0=G1.getParameter(m.UNPACK_IMAGE_HEIGHT),K8=G1.getParameter(m.UNPACK_SKIP_PIXELS),p0=G1.getParameter(m.UNPACK_SKIP_ROWS),W7=G1.getParameter(m.UNPACK_SKIP_IMAGES);G1.pixelStorei(m.UNPACK_ROW_LENGTH,C0.width),G1.pixelStorei(m.UNPACK_IMAGE_HEIGHT,C0.height),G1.pixelStorei(m.UNPACK_SKIP_PIXELS,u1),G1.pixelStorei(m.UNPACK_SKIP_ROWS,a1),G1.pixelStorei(m.UNPACK_SKIP_IMAGES,X0);let A6=P.isDataArrayTexture||P.isData3DTexture,M8=p.isDataArrayTexture||p.isData3DTexture;if(P.isDepthTexture){let x=o1.get(P),o=o1.get(p),Y1=o1.get(x.__renderTarget),O1=o1.get(o.__renderTarget);G1.bindFramebuffer(m.READ_FRAMEBUFFER,Y1.__webglFramebuffer),G1.bindFramebuffer(m.DRAW_FRAMEBUFFER,O1.__webglFramebuffer);for(let l1=0;l1<j1;l1++){if(A6)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,o1.get(P).__webglTexture,l,X0+l1),m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,o1.get(p).__webglTexture,z1,S0+l1);m.blitFramebuffer(u1,a1,u1+b1,a1+I1,m1,G0,m1+b1,G0+I1,m.DEPTH_BUFFER_BIT,m.NEAREST)}G1.bindFramebuffer(m.READ_FRAMEBUFFER,null),G1.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(l!==0||P.isRenderTargetTexture||o1.has(P)){let x=o1.get(P),o=o1.get(p);G1.bindFramebuffer(m.READ_FRAMEBUFFER,f),G1.bindFramebuffer(m.DRAW_FRAMEBUFFER,T);for(let Y1=0;Y1<j1;Y1++){if(A6)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,x.__webglTexture,l,X0+Y1);else m.framebufferTexture2D(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,x.__webglTexture,l);if(M8)m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,o.__webglTexture,z1,S0+Y1);else m.framebufferTexture2D(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,o.__webglTexture,z1);if(l!==0)m.blitFramebuffer(u1,a1,u1+b1,a1+I1,m1,G0,m1+b1,G0+I1,m.COLOR_BUFFER_BIT,m.NEAREST);else if(M8)m.copyTexSubImage3D(h1,z1,m1,G0,S0+Y1,u1,a1,b1,I1);else m.copyTexSubImage2D(h1,z1,m1,G0,u1,a1,b1,I1)}G1.bindFramebuffer(m.READ_FRAMEBUFFER,null),G1.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(M8)if(P.isDataTexture||P.isData3DTexture)m.texSubImage3D(h1,z1,m1,G0,S0,b1,I1,j1,M0,x0,C0.data);else if(p.isCompressedArrayTexture)m.compressedTexSubImage3D(h1,z1,m1,G0,S0,C0.width,C0.height,j1,M0,C0.data);else m.texSubImage3D(h1,z1,m1,G0,S0,b1,I1,j1,M0,x0,C0);else if(P.isDataTexture)m.texSubImage2D(m.TEXTURE_2D,z1,m1,G0,b1,I1,M0,x0,C0.data);else if(P.isCompressedTexture)m.compressedTexSubImage2D(m.TEXTURE_2D,z1,m1,G0,C0.width,C0.height,M0,C0.data);else m.texSubImage2D(m.TEXTURE_2D,z1,m1,G0,b1,I1,M0,x0,C0);if(G1.pixelStorei(m.UNPACK_ROW_LENGTH,a0),G1.pixelStorei(m.UNPACK_IMAGE_HEIGHT,V0),G1.pixelStorei(m.UNPACK_SKIP_PIXELS,K8),G1.pixelStorei(m.UNPACK_SKIP_ROWS,p0),G1.pixelStorei(m.UNPACK_SKIP_IMAGES,W7),z1===0&&p.generateMipmaps===!0&&p.mipmapsAutoUpdate===!0)m.generateMipmap(h1);G1.unbindTexture()},this.initRenderTarget=function(P){if(o1.get(P).__webglFramebuffer===void 0)r1.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)r1.setTextureCube(P,0);else if(P.isData3DTexture)r1.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)r1.setTexture2DArray(P,0);else r1.setTexture2D(P,0);G1.unbindTexture()},this.resetState=function(){y=0,s=0,h=null,G1.reset(),D1.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return h$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorSpace=q0._getDrawingBufferColorSpace(J),Z.unpackColorSpace=q0._getUnpackColorSpace()}}class LK extends X9{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let J=new y6;J.deleteAttribute("uv");let Z=new j8({side:K6}),$=new j8,K=new w7(16777215,900,28,2);K.position.set(0.418,16.199,0.3),this.add(K);let Q=new m0(J,Z);Q.position.set(-0.757,13.219,0.717),Q.scale.set(31.713,28.305,28.591),this.add(Q);let W=new qJ(J,$,6),H=new F6;H.position.set(-10.906,2.009,1.846),H.rotation.set(0,-0.195,0),H.scale.set(2.328,7.905,4.651),H.updateMatrix(),W.setMatrixAt(0,H.matrix),H.position.set(-5.607,-0.754,-0.758),H.rotation.set(0,0.994,0),H.scale.set(1.97,1.534,3.955),H.updateMatrix(),W.setMatrixAt(1,H.matrix),H.position.set(6.167,0.857,7.803),H.rotation.set(0,0.561,0),H.scale.set(3.927,6.285,3.687),H.updateMatrix(),W.setMatrixAt(2,H.matrix),H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),H.updateMatrix(),W.setMatrixAt(3,H.matrix),H.position.set(2.291,-0.756,-2.621),H.rotation.set(0,-0.286,0),H.scale.set(1.546,1.552,1.496),H.updateMatrix(),W.setMatrixAt(4,H.matrix),H.position.set(-2.193,-0.369,-5.547),H.rotation.set(0,0.516,0),H.scale.set(3.875,3.487,2.986),H.updateMatrix(),W.setMatrixAt(5,H.matrix),this.add(W);let Y=new m0(J,q9(50));Y.position.set(-16.116,14.37,8.208),Y.scale.set(0.1,2.428,2.739),this.add(Y);let X=new m0(J,q9(50));X.position.set(-16.109,18.021,-8.207),X.scale.set(0.1,2.425,2.751),this.add(X);let U=new m0(J,q9(17));U.position.set(14.904,12.198,-1.832),U.scale.set(0.15,4.265,6.331),this.add(U);let G=new m0(J,q9(43));G.position.set(-0.462,8.89,14.52),G.scale.set(4.38,5.441,0.088),this.add(G);let E=new m0(J,q9(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,0.1),this.add(E);let F=new m0(J,q9(100));F.position.set(0,20,0),F.scale.set(1,0.1,1),this.add(F)}dispose(){super.dispose();let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function q9(J){return new AJ({color:0,emissive:16777215,emissiveIntensity:J})}class a6{constructor(J){if(J===void 0)J=[0,0,0,0,0,0,0,0,0];this.elements=J}identity(){let J=this.elements;J[0]=1,J[1]=0,J[2]=0,J[3]=0,J[4]=1,J[5]=0,J[6]=0,J[7]=0,J[8]=1}setZero(){let J=this.elements;J[0]=0,J[1]=0,J[2]=0,J[3]=0,J[4]=0,J[5]=0,J[6]=0,J[7]=0,J[8]=0}setTrace(J){let Z=this.elements;Z[0]=J.x,Z[4]=J.y,Z[8]=J.z}getTrace(J){if(J===void 0)J=new _;let Z=this.elements;return J.x=Z[0],J.y=Z[4],J.z=Z[8],J}vmult(J,Z){if(Z===void 0)Z=new _;let $=this.elements,K=J.x,Q=J.y,W=J.z;return Z.x=$[0]*K+$[1]*Q+$[2]*W,Z.y=$[3]*K+$[4]*Q+$[5]*W,Z.z=$[6]*K+$[7]*Q+$[8]*W,Z}smult(J){for(let Z=0;Z<this.elements.length;Z++)this.elements[Z]*=J}mmult(J,Z){if(Z===void 0)Z=new a6;let $=this.elements,K=J.elements,Q=Z.elements,W=$[0],H=$[1],Y=$[2],X=$[3],U=$[4],G=$[5],E=$[6],F=$[7],N=$[8],O=K[0],M=K[1],R=K[2],D=K[3],z=K[4],I=K[5],L=K[6],k=K[7],B=K[8];return Q[0]=W*O+H*D+Y*L,Q[1]=W*M+H*z+Y*k,Q[2]=W*R+H*I+Y*B,Q[3]=X*O+U*D+G*L,Q[4]=X*M+U*z+G*k,Q[5]=X*R+U*I+G*B,Q[6]=E*O+F*D+N*L,Q[7]=E*M+F*z+N*k,Q[8]=E*R+F*I+N*B,Z}scale(J,Z){if(Z===void 0)Z=new a6;let $=this.elements,K=Z.elements;for(let Q=0;Q!==3;Q++)K[3*Q+0]=J.x*$[3*Q+0],K[3*Q+1]=J.y*$[3*Q+1],K[3*Q+2]=J.z*$[3*Q+2];return Z}solve(J,Z){if(Z===void 0)Z=new _;let $=3,K=4,Q=[],W,H;for(W=0;W<$*K;W++)Q.push(0);for(W=0;W<3;W++)for(H=0;H<3;H++)Q[W+K*H]=this.elements[W+3*H];Q[3]=J.x,Q[7]=J.y,Q[11]=J.z;let Y=3,X=Y,U,G=4,E;do{if(W=X-Y,Q[W+K*W]===0){for(H=W+1;H<X;H++)if(Q[W+K*H]!==0){U=G;do E=G-U,Q[E+K*W]+=Q[E+K*H];while(--U);break}}if(Q[W+K*W]!==0)for(H=W+1;H<X;H++){let F=Q[W+K*H]/Q[W+K*W];U=G;do E=G-U,Q[E+K*H]=E<=W?0:Q[E+K*H]-Q[E+K*W]*F;while(--U)}}while(--Y);if(Z.z=Q[2*K+3]/Q[2*K+2],Z.y=(Q[1*K+3]-Q[1*K+2]*Z.z)/Q[1*K+1],Z.x=(Q[0*K+3]-Q[0*K+2]*Z.z-Q[0*K+1]*Z.y)/Q[0*K+0],isNaN(Z.x)||isNaN(Z.y)||isNaN(Z.z)||Z.x===1/0||Z.y===1/0||Z.z===1/0)throw`Could not solve equation! Got x=[${Z.toString()}], b=[${J.toString()}], A=[${this.toString()}]`;return Z}e(J,Z,$){if($===void 0)return this.elements[Z+3*J];else this.elements[Z+3*J]=$}copy(J){for(let Z=0;Z<J.elements.length;Z++)this.elements[Z]=J.elements[Z];return this}toString(){let J="",Z=",";for(let $=0;$<9;$++)J+=this.elements[$]+Z;return J}reverse(J){if(J===void 0)J=new a6;let Z=3,$=6,K=xD,Q,W;for(Q=0;Q<3;Q++)for(W=0;W<3;W++)K[Q+$*W]=this.elements[Q+3*W];K[3]=1,K[9]=0,K[15]=0,K[4]=0,K[10]=1,K[16]=0,K[5]=0,K[11]=0,K[17]=1;let H=3,Y=H,X,U=$,G;do{if(Q=Y-H,K[Q+$*Q]===0){for(W=Q+1;W<Y;W++)if(K[Q+$*W]!==0){X=U;do G=U-X,K[G+$*Q]+=K[G+$*W];while(--X);break}}if(K[Q+$*Q]!==0)for(W=Q+1;W<Y;W++){let E=K[Q+$*W]/K[Q+$*Q];X=U;do G=U-X,K[G+$*W]=G<=Q?0:K[G+$*W]-K[G+$*Q]*E;while(--X)}}while(--H);Q=2;do{W=Q-1;do{let E=K[Q+$*W]/K[Q+$*Q];X=$;do G=$-X,K[G+$*W]=K[G+$*W]-K[G+$*Q]*E;while(--X)}while(W--)}while(--Q);Q=2;do{let E=1/K[Q+$*Q];X=$;do G=$-X,K[G+$*Q]=K[G+$*Q]*E;while(--X)}while(Q--);Q=2;do{W=2;do{if(G=K[Z+W+$*Q],isNaN(G)||G===1/0)throw`Could not reverse! A=[${this.toString()}]`;J.e(Q,W,G)}while(W--)}while(Q--);return J}setRotationFromQuaternion(J){let{x:Z,y:$,z:K,w:Q}=J,W=Z+Z,H=$+$,Y=K+K,X=Z*W,U=Z*H,G=Z*Y,E=$*H,F=$*Y,N=K*Y,O=Q*W,M=Q*H,R=Q*Y,D=this.elements;return D[0]=1-(E+N),D[1]=U-R,D[2]=G+M,D[3]=U+R,D[4]=1-(X+N),D[5]=F-O,D[6]=G-M,D[7]=F+O,D[8]=1-(X+E),this}transpose(J){if(J===void 0)J=new a6;let Z=this.elements,$=J.elements,K;return $[0]=Z[0],$[4]=Z[4],$[8]=Z[8],K=Z[1],$[1]=Z[3],$[3]=K,K=Z[2],$[2]=Z[6],$[6]=K,K=Z[5],$[5]=Z[7],$[7]=K,J}}var xD=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class _{constructor(J,Z,$){if(J===void 0)J=0;if(Z===void 0)Z=0;if($===void 0)$=0;this.x=J,this.y=Z,this.z=$}cross(J,Z){if(Z===void 0)Z=new _;let{x:$,y:K,z:Q}=J,W=this.x,H=this.y,Y=this.z;return Z.x=H*Q-Y*K,Z.y=Y*$-W*Q,Z.z=W*K-H*$,Z}set(J,Z,$){return this.x=J,this.y=Z,this.z=$,this}setZero(){this.x=this.y=this.z=0}vadd(J,Z){if(Z)Z.x=J.x+this.x,Z.y=J.y+this.y,Z.z=J.z+this.z;else return new _(this.x+J.x,this.y+J.y,this.z+J.z)}vsub(J,Z){if(Z)Z.x=this.x-J.x,Z.y=this.y-J.y,Z.z=this.z-J.z;else return new _(this.x-J.x,this.y-J.y,this.z-J.z)}crossmat(){return new a6([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let J=this.x,Z=this.y,$=this.z,K=Math.sqrt(J*J+Z*Z+$*$);if(K>0){let Q=1/K;this.x*=Q,this.y*=Q,this.z*=Q}else this.x=0,this.y=0,this.z=0;return K}unit(J){if(J===void 0)J=new _;let Z=this.x,$=this.y,K=this.z,Q=Math.sqrt(Z*Z+$*$+K*K);if(Q>0)Q=1/Q,J.x=Z*Q,J.y=$*Q,J.z=K*Q;else J.x=1,J.y=0,J.z=0;return J}length(){let J=this.x,Z=this.y,$=this.z;return Math.sqrt(J*J+Z*Z+$*$)}lengthSquared(){return this.dot(this)}distanceTo(J){let Z=this.x,$=this.y,K=this.z,Q=J.x,W=J.y,H=J.z;return Math.sqrt((Q-Z)*(Q-Z)+(W-$)*(W-$)+(H-K)*(H-K))}distanceSquared(J){let Z=this.x,$=this.y,K=this.z,Q=J.x,W=J.y,H=J.z;return(Q-Z)*(Q-Z)+(W-$)*(W-$)+(H-K)*(H-K)}scale(J,Z){if(Z===void 0)Z=new _;let $=this.x,K=this.y,Q=this.z;return Z.x=J*$,Z.y=J*K,Z.z=J*Q,Z}vmul(J,Z){if(Z===void 0)Z=new _;return Z.x=J.x*this.x,Z.y=J.y*this.y,Z.z=J.z*this.z,Z}addScaledVector(J,Z,$){if($===void 0)$=new _;return $.x=this.x+J*Z.x,$.y=this.y+J*Z.y,$.z=this.z+J*Z.z,$}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(J){if(J===void 0)J=new _;return J.x=-this.x,J.y=-this.y,J.z=-this.z,J}tangents(J,Z){let $=this.length();if($>0){let K=bD,Q=1/$;K.set(this.x*Q,this.y*Q,this.z*Q);let W=hD;if(Math.abs(K.x)<0.9)W.set(1,0,0),K.cross(W,J);else W.set(0,1,0),K.cross(W,J);K.cross(J,Z)}else J.set(1,0,0),Z.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}lerp(J,Z,$){let K=this.x,Q=this.y,W=this.z;$.x=K+(J.x-K)*Z,$.y=Q+(J.y-Q)*Z,$.z=W+(J.z-W)*Z}almostEquals(J,Z){if(Z===void 0)Z=0.000001;if(Math.abs(this.x-J.x)>Z||Math.abs(this.y-J.y)>Z||Math.abs(this.z-J.z)>Z)return!1;return!0}almostZero(J){if(J===void 0)J=0.000001;if(Math.abs(this.x)>J||Math.abs(this.y)>J||Math.abs(this.z)>J)return!1;return!0}isAntiparallelTo(J,Z){return this.negate(QY),QY.almostEquals(J,Z)}clone(){return new _(this.x,this.y,this.z)}}_.ZERO=new _(0,0,0);_.UNIT_X=new _(1,0,0);_.UNIT_Y=new _(0,1,0);_.UNIT_Z=new _(0,0,1);var bD=new _,hD=new _,QY=new _;class C6{constructor(J){if(J===void 0)J={};if(this.lowerBound=new _,this.upperBound=new _,J.lowerBound)this.lowerBound.copy(J.lowerBound);if(J.upperBound)this.upperBound.copy(J.upperBound)}setFromPoints(J,Z,$,K){let Q=this.lowerBound,W=this.upperBound,H=$;if(Q.copy(J[0]),H)H.vmult(Q,Q);W.copy(Q);for(let Y=1;Y<J.length;Y++){let X=J[Y];if(H)H.vmult(X,WY),X=WY;if(X.x>W.x)W.x=X.x;if(X.x<Q.x)Q.x=X.x;if(X.y>W.y)W.y=X.y;if(X.y<Q.y)Q.y=X.y;if(X.z>W.z)W.z=X.z;if(X.z<Q.z)Q.z=X.z}if(Z)Z.vadd(Q,Q),Z.vadd(W,W);if(K)Q.x-=K,Q.y-=K,Q.z-=K,W.x+=K,W.y+=K,W.z+=K;return this}copy(J){return this.lowerBound.copy(J.lowerBound),this.upperBound.copy(J.upperBound),this}clone(){return new C6().copy(this)}extend(J){this.lowerBound.x=Math.min(this.lowerBound.x,J.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,J.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,J.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,J.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,J.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,J.upperBound.z)}overlaps(J){let Z=this.lowerBound,$=this.upperBound,K=J.lowerBound,Q=J.upperBound,W=K.x<=$.x&&$.x<=Q.x||Z.x<=Q.x&&Q.x<=$.x,H=K.y<=$.y&&$.y<=Q.y||Z.y<=Q.y&&Q.y<=$.y,Y=K.z<=$.z&&$.z<=Q.z||Z.z<=Q.z&&Q.z<=$.z;return W&&H&&Y}volume(){let J=this.lowerBound,Z=this.upperBound;return(Z.x-J.x)*(Z.y-J.y)*(Z.z-J.z)}contains(J){let Z=this.lowerBound,$=this.upperBound,K=J.lowerBound,Q=J.upperBound;return Z.x<=K.x&&$.x>=Q.x&&Z.y<=K.y&&$.y>=Q.y&&Z.z<=K.z&&$.z>=Q.z}getCorners(J,Z,$,K,Q,W,H,Y){let X=this.lowerBound,U=this.upperBound;J.copy(X),Z.set(U.x,X.y,X.z),$.set(U.x,U.y,X.z),K.set(X.x,U.y,U.z),Q.set(U.x,X.y,U.z),W.set(X.x,U.y,X.z),H.set(X.x,X.y,U.z),Y.copy(U)}toLocalFrame(J,Z){let $=HY,K=$[0],Q=$[1],W=$[2],H=$[3],Y=$[4],X=$[5],U=$[6],G=$[7];this.getCorners(K,Q,W,H,Y,X,U,G);for(let E=0;E!==8;E++){let F=$[E];J.pointToLocal(F,F)}return Z.setFromPoints($)}toWorldFrame(J,Z){let $=HY,K=$[0],Q=$[1],W=$[2],H=$[3],Y=$[4],X=$[5],U=$[6],G=$[7];this.getCorners(K,Q,W,H,Y,X,U,G);for(let E=0;E!==8;E++){let F=$[E];J.pointToWorld(F,F)}return Z.setFromPoints($)}overlapsRay(J){let{direction:Z,from:$}=J,K=1/Z.x,Q=1/Z.y,W=1/Z.z,H=(this.lowerBound.x-$.x)*K,Y=(this.upperBound.x-$.x)*K,X=(this.lowerBound.y-$.y)*Q,U=(this.upperBound.y-$.y)*Q,G=(this.lowerBound.z-$.z)*W,E=(this.upperBound.z-$.z)*W,F=Math.max(Math.max(Math.min(H,Y),Math.min(X,U)),Math.min(G,E)),N=Math.min(Math.min(Math.max(H,Y),Math.max(X,U)),Math.max(G,E));if(N<0)return!1;if(F>N)return!1;return!0}}var WY=new _,HY=[new _,new _,new _,new _,new _,new _,new _,new _];class _K{constructor(){this.matrix=[]}get(J,Z){let{index:$}=J,{index:K}=Z;if(K>$){let Q=K;K=$,$=Q}return this.matrix[($*($+1)>>1)+K-1]}set(J,Z,$){let{index:K}=J,{index:Q}=Z;if(Q>K){let W=Q;Q=K,K=W}this.matrix[(K*(K+1)>>1)+Q-1]=$?1:0}reset(){for(let J=0,Z=this.matrix.length;J!==Z;J++)this.matrix[J]=0}setNumObjects(J){this.matrix.length=J*(J-1)>>1}}class wK{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if(!$[J].includes(Z))$[J].push(Z);return this}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let $=this._listeners;if($[J]!==void 0&&$[J].includes(Z))return!0;return!1}hasAnyEventListener(J){if(this._listeners===void 0)return!1;return this._listeners[J]!==void 0}removeEventListener(J,Z){if(this._listeners===void 0)return this;let $=this._listeners;if($[J]===void 0)return this;let K=$[J].indexOf(Z);if(K!==-1)$[J].splice(K,1);return this}dispatchEvent(J){if(this._listeners===void 0)return this;let $=this._listeners[J.type];if($!==void 0){J.target=this;for(let K=0,Q=$.length;K<Q;K++)$[K].call(this,J)}return this}}class i0{constructor(J,Z,$,K){if(J===void 0)J=0;if(Z===void 0)Z=0;if($===void 0)$=0;if(K===void 0)K=1;this.x=J,this.y=Z,this.z=$,this.w=K}set(J,Z,$,K){return this.x=J,this.y=Z,this.z=$,this.w=K,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(J,Z){let $=Math.sin(Z*0.5);return this.x=J.x*$,this.y=J.y*$,this.z=J.z*$,this.w=Math.cos(Z*0.5),this}toAxisAngle(J){if(J===void 0)J=new _;this.normalize();let Z=2*Math.acos(this.w),$=Math.sqrt(1-this.w*this.w);if($<0.001)J.x=this.x,J.y=this.y,J.z=this.z;else J.x=this.x/$,J.y=this.y/$,J.z=this.z/$;return[J,Z]}setFromVectors(J,Z){if(J.isAntiparallelTo(Z)){let $=gD,K=pD;J.tangents($,K),this.setFromAxisAngle($,Math.PI)}else{let $=J.cross(Z);this.x=$.x,this.y=$.y,this.z=$.z,this.w=Math.sqrt(J.length()**2*Z.length()**2)+J.dot(Z),this.normalize()}return this}mult(J,Z){if(Z===void 0)Z=new i0;let $=this.x,K=this.y,Q=this.z,W=this.w,H=J.x,Y=J.y,X=J.z,U=J.w;return Z.x=$*U+W*H+K*X-Q*Y,Z.y=K*U+W*Y+Q*H-$*X,Z.z=Q*U+W*X+$*Y-K*H,Z.w=W*U-$*H-K*Y-Q*X,Z}inverse(J){if(J===void 0)J=new i0;let Z=this.x,$=this.y,K=this.z,Q=this.w;this.conjugate(J);let W=1/(Z*Z+$*$+K*K+Q*Q);return J.x*=W,J.y*=W,J.z*=W,J.w*=W,J}conjugate(J){if(J===void 0)J=new i0;return J.x=-this.x,J.y=-this.y,J.z=-this.z,J.w=this.w,J}normalize(){let J=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);if(J===0)this.x=0,this.y=0,this.z=0,this.w=0;else J=1/J,this.x*=J,this.y*=J,this.z*=J,this.w*=J;return this}normalizeFast(){let J=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;if(J===0)this.x=0,this.y=0,this.z=0,this.w=0;else this.x*=J,this.y*=J,this.z*=J,this.w*=J;return this}vmult(J,Z){if(Z===void 0)Z=new _;let{x:$,y:K,z:Q}=J,W=this.x,H=this.y,Y=this.z,X=this.w,U=X*$+H*Q-Y*K,G=X*K+Y*$-W*Q,E=X*Q+W*K-H*$,F=-W*$-H*K-Y*Q;return Z.x=U*X+F*-W+G*-Y-E*-H,Z.y=G*X+F*-H+E*-W-U*-Y,Z.z=E*X+F*-Y+U*-H-G*-W,Z}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w,this}toEuler(J,Z){if(Z===void 0)Z="YZX";let $,K,Q,W=this.x,H=this.y,Y=this.z,X=this.w;switch(Z){case"YZX":let U=W*H+Y*X;if(U>0.499)$=2*Math.atan2(W,X),K=Math.PI/2,Q=0;if(U<-0.499)$=-2*Math.atan2(W,X),K=-Math.PI/2,Q=0;if($===void 0){let G=W*W,E=H*H,F=Y*Y;$=Math.atan2(2*H*X-2*W*Y,1-2*E-2*F),K=Math.asin(2*U),Q=Math.atan2(2*W*X-2*H*Y,1-2*G-2*F)}break;default:throw Error(`Euler order ${Z} not supported yet.`)}J.y=$,J.z=K,J.x=Q}setFromEuler(J,Z,$,K){if(K===void 0)K="XYZ";let Q=Math.cos(J/2),W=Math.cos(Z/2),H=Math.cos($/2),Y=Math.sin(J/2),X=Math.sin(Z/2),U=Math.sin($/2);if(K==="XYZ")this.x=Y*W*H+Q*X*U,this.y=Q*X*H-Y*W*U,this.z=Q*W*U+Y*X*H,this.w=Q*W*H-Y*X*U;else if(K==="YXZ")this.x=Y*W*H+Q*X*U,this.y=Q*X*H-Y*W*U,this.z=Q*W*U-Y*X*H,this.w=Q*W*H+Y*X*U;else if(K==="ZXY")this.x=Y*W*H-Q*X*U,this.y=Q*X*H+Y*W*U,this.z=Q*W*U+Y*X*H,this.w=Q*W*H-Y*X*U;else if(K==="ZYX")this.x=Y*W*H-Q*X*U,this.y=Q*X*H+Y*W*U,this.z=Q*W*U-Y*X*H,this.w=Q*W*H+Y*X*U;else if(K==="YZX")this.x=Y*W*H+Q*X*U,this.y=Q*X*H+Y*W*U,this.z=Q*W*U-Y*X*H,this.w=Q*W*H-Y*X*U;else if(K==="XZY")this.x=Y*W*H-Q*X*U,this.y=Q*X*H-Y*W*U,this.z=Q*W*U+Y*X*H,this.w=Q*W*H+Y*X*U;return this}clone(){return new i0(this.x,this.y,this.z,this.w)}slerp(J,Z,$){if($===void 0)$=new i0;let K=this.x,Q=this.y,W=this.z,H=this.w,Y=J.x,X=J.y,U=J.z,G=J.w,E,F,N,O,M;if(F=K*Y+Q*X+W*U+H*G,F<0)F=-F,Y=-Y,X=-X,U=-U,G=-G;if(1-F>0.000001)E=Math.acos(F),N=Math.sin(E),O=Math.sin((1-Z)*E)/N,M=Math.sin(Z*E)/N;else O=1-Z,M=Z;return $.x=O*K+M*Y,$.y=O*Q+M*X,$.z=O*W+M*U,$.w=O*H+M*G,$}integrate(J,Z,$,K){if(K===void 0)K=new i0;let Q=J.x*$.x,W=J.y*$.y,H=J.z*$.z,Y=this.x,X=this.y,U=this.z,G=this.w,E=Z*0.5;return K.x+=E*(Q*G+W*U-H*X),K.y+=E*(W*G+H*Y-Q*U),K.z+=E*(H*G+Q*X-W*Y),K.w+=E*(-Q*Y-W*X-H*U),K}}var gD=new _,pD=new _,mD={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class g1{constructor(J){if(J===void 0)J={};this.id=g1.idCounter++,this.type=J.type||0,this.boundingSphereRadius=0,this.collisionResponse=J.collisionResponse?J.collisionResponse:!0,this.collisionFilterGroup=J.collisionFilterGroup!==void 0?J.collisionFilterGroup:1,this.collisionFilterMask=J.collisionFilterMask!==void 0?J.collisionFilterMask:-1,this.material=J.material?J.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(J,Z){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(J,Z,$,K){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}g1.idCounter=0;g1.types=mD;class k0{constructor(J){if(J===void 0)J={};if(this.position=new _,this.quaternion=new i0,J.position)this.position.copy(J.position);if(J.quaternion)this.quaternion.copy(J.quaternion)}pointToLocal(J,Z){return k0.pointToLocalFrame(this.position,this.quaternion,J,Z)}pointToWorld(J,Z){return k0.pointToWorldFrame(this.position,this.quaternion,J,Z)}vectorToWorldFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.vmult(J,Z),Z}static pointToLocalFrame(J,Z,$,K){if(K===void 0)K=new _;return $.vsub(J,K),Z.conjugate(YY),YY.vmult(K,K),K}static pointToWorldFrame(J,Z,$,K){if(K===void 0)K=new _;return Z.vmult($,K),K.vadd(J,K),K}static vectorToWorldFrame(J,Z,$){if($===void 0)$=new _;return J.vmult(Z,$),$}static vectorToLocalFrame(J,Z,$,K){if(K===void 0)K=new _;return Z.w*=-1,Z.vmult($,K),Z.w*=-1,K}}var YY=new i0;class V9 extends g1{constructor(J){if(J===void 0)J={};let{vertices:Z=[],faces:$=[],normals:K=[],axes:Q,boundingSphereRadius:W}=J;super({type:g1.types.CONVEXPOLYHEDRON});if(this.vertices=Z,this.faces=$,this.faceNormals=K,this.faceNormals.length===0)this.computeNormals();if(!W)this.updateBoundingSphereRadius();else this.boundingSphereRadius=W;this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=Q?Q.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let J=this.faces,Z=this.vertices,$=this.uniqueEdges;$.length=0;let K=new _;for(let Q=0;Q!==J.length;Q++){let W=J[Q],H=W.length;for(let Y=0;Y!==H;Y++){let X=(Y+1)%H;Z[W[Y]].vsub(Z[W[X]],K),K.normalize();let U=!1;for(let G=0;G!==$.length;G++)if($[G].almostEquals(K)||$[G].almostEquals(K)){U=!0;break}if(!U)$.push(K.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let J=0;J<this.faces.length;J++){for(let K=0;K<this.faces[J].length;K++)if(!this.vertices[this.faces[J][K]])throw Error(`Vertex ${this.faces[J][K]} not found!`);let Z=this.faceNormals[J]||new _;this.getFaceNormal(J,Z),Z.negate(Z),this.faceNormals[J]=Z;let $=this.vertices[this.faces[J][0]];if(Z.dot($)<0){console.error(`.faceNormals[${J}] = Vec3(${Z.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let K=0;K<this.faces[J].length;K++)console.warn(`.vertices[${this.faces[J][K]}] = Vec3(${this.vertices[this.faces[J][K]].toString()})`)}}}getFaceNormal(J,Z){let $=this.faces[J],K=this.vertices[$[0]],Q=this.vertices[$[1]],W=this.vertices[$[2]];V9.computeNormal(K,Q,W,Z)}static computeNormal(J,Z,$,K){let Q=new _,W=new _;if(Z.vsub(J,W),$.vsub(Z,Q),Q.cross(W,K),!K.isZero())K.normalize()}clipAgainstHull(J,Z,$,K,Q,W,H,Y,X){let U=new _,G=-1,E=-Number.MAX_VALUE;for(let N=0;N<$.faces.length;N++){U.copy($.faceNormals[N]),Q.vmult(U,U);let O=U.dot(W);if(O>E)E=O,G=N}let F=[];for(let N=0;N<$.faces[G].length;N++){let O=$.vertices[$.faces[G][N]],M=new _;M.copy(O),Q.vmult(M,M),K.vadd(M,M),F.push(M)}if(G>=0)this.clipFaceAgainstHull(W,J,Z,F,H,Y,X)}findSeparatingAxis(J,Z,$,K,Q,W,H,Y){let X=new _,U=new _,G=new _,E=new _,F=new _,N=new _,O=Number.MAX_VALUE,M=this;if(!M.uniqueAxes){let R=H?H.length:M.faces.length;for(let D=0;D<R;D++){let z=H?H[D]:D;X.copy(M.faceNormals[z]),$.vmult(X,X);let I=M.testSepAxis(X,J,Z,$,K,Q);if(I===!1)return!1;if(I<O)O=I,W.copy(X)}}else for(let R=0;R!==M.uniqueAxes.length;R++){$.vmult(M.uniqueAxes[R],X);let D=M.testSepAxis(X,J,Z,$,K,Q);if(D===!1)return!1;if(D<O)O=D,W.copy(X)}if(!J.uniqueAxes){let R=Y?Y.length:J.faces.length;for(let D=0;D<R;D++){let z=Y?Y[D]:D;U.copy(J.faceNormals[z]),Q.vmult(U,U);let I=M.testSepAxis(U,J,Z,$,K,Q);if(I===!1)return!1;if(I<O)O=I,W.copy(U)}}else for(let R=0;R!==J.uniqueAxes.length;R++){Q.vmult(J.uniqueAxes[R],U);let D=M.testSepAxis(U,J,Z,$,K,Q);if(D===!1)return!1;if(D<O)O=D,W.copy(U)}for(let R=0;R!==M.uniqueEdges.length;R++){$.vmult(M.uniqueEdges[R],E);for(let D=0;D!==J.uniqueEdges.length;D++)if(Q.vmult(J.uniqueEdges[D],F),E.cross(F,N),!N.almostZero()){N.normalize();let z=M.testSepAxis(N,J,Z,$,K,Q);if(z===!1)return!1;if(z<O)O=z,W.copy(N)}}if(K.vsub(Z,G),G.dot(W)>0)W.negate(W);return!0}testSepAxis(J,Z,$,K,Q,W){let H=this;V9.project(H,J,$,K,VK),V9.project(Z,J,Q,W,zK);let Y=VK[0],X=VK[1],U=zK[0],G=zK[1];if(Y<G||U<X)return!1;let E=Y-G,F=U-X;return E<F?E:F}calculateLocalInertia(J,Z){let $=new _,K=new _;this.computeLocalAABB(K,$);let Q=$.x-K.x,W=$.y-K.y,H=$.z-K.z;Z.x=0.08333333333333333*J*(2*W*2*W+2*H*2*H),Z.y=0.08333333333333333*J*(2*Q*2*Q+2*H*2*H),Z.z=0.08333333333333333*J*(2*W*2*W+2*Q*2*Q)}getPlaneConstantOfFace(J){let Z=this.faces[J],$=this.faceNormals[J],K=this.vertices[Z[0]];return-$.dot(K)}clipFaceAgainstHull(J,Z,$,K,Q,W,H){let Y=new _,X=new _,U=new _,G=new _,E=new _,F=new _,N=new _,O=new _,M=this,R=[],D=K,z=R,I=-1,L=Number.MAX_VALUE;for(let A=0;A<M.faces.length;A++){Y.copy(M.faceNormals[A]),$.vmult(Y,Y);let j=Y.dot(J);if(j<L)L=j,I=A}if(I<0)return;let k=M.faces[I];k.connectedFaces=[];for(let A=0;A<M.faces.length;A++)for(let j=0;j<M.faces[A].length;j++)if(k.indexOf(M.faces[A][j])!==-1&&A!==I&&k.connectedFaces.indexOf(A)===-1)k.connectedFaces.push(A);let B=k.length;for(let A=0;A<B;A++){let j=M.vertices[k[A]],S=M.vertices[k[(A+1)%B]];j.vsub(S,X),U.copy(X),$.vmult(U,U),Z.vadd(U,U),G.copy(this.faceNormals[I]),$.vmult(G,G),Z.vadd(G,G),U.cross(G,E),E.negate(E),F.copy(j),$.vmult(F,F),Z.vadd(F,F);let v=k.connectedFaces[A];N.copy(this.faceNormals[v]);let f=this.getPlaneConstantOfFace(v);O.copy(N),$.vmult(O,O);let T=f-O.dot(Z);this.clipFaceAgainstPlane(D,z,O,T);while(D.length)D.shift();while(z.length)D.push(z.shift())}N.copy(this.faceNormals[I]);let q=this.getPlaneConstantOfFace(I);O.copy(N),$.vmult(O,O);let V=q-O.dot(Z);for(let A=0;A<D.length;A++){let j=O.dot(D[A])+V;if(j<=Q)console.log(`clamped: depth=${j} to minDist=${Q}`),j=Q;if(j<=W){let S=D[A];if(j<=0.000001){let v={point:S,normal:O,depth:j};H.push(v)}}}}clipFaceAgainstPlane(J,Z,$,K){let Q,W,H=J.length;if(H<2)return Z;let Y=J[J.length-1],X=J[0];Q=$.dot(Y)+K;for(let U=0;U<H;U++){if(X=J[U],W=$.dot(X)+K,Q<0)if(W<0){let G=new _;G.copy(X),Z.push(G)}else{let G=new _;Y.lerp(X,Q/(Q-W),G),Z.push(G)}else if(W<0){let G=new _;Y.lerp(X,Q/(Q-W),G),Z.push(G),Z.push(X)}Y=X,Q=W}return Z}computeWorldVertices(J,Z){while(this.worldVertices.length<this.vertices.length)this.worldVertices.push(new _);let $=this.vertices,K=this.worldVertices;for(let Q=0;Q!==this.vertices.length;Q++)Z.vmult($[Q],K[Q]),J.vadd(K[Q],K[Q]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(J,Z){let $=this.vertices;J.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),Z.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let K=0;K<this.vertices.length;K++){let Q=$[K];if(Q.x<J.x)J.x=Q.x;else if(Q.x>Z.x)Z.x=Q.x;if(Q.y<J.y)J.y=Q.y;else if(Q.y>Z.y)Z.y=Q.y;if(Q.z<J.z)J.z=Q.z;else if(Q.z>Z.z)Z.z=Q.z}}computeWorldFaceNormals(J){let Z=this.faceNormals.length;while(this.worldFaceNormals.length<Z)this.worldFaceNormals.push(new _);let $=this.faceNormals,K=this.worldFaceNormals;for(let Q=0;Q!==Z;Q++)J.vmult($[Q],K[Q]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let J=0,Z=this.vertices;for(let $=0;$!==Z.length;$++){let K=Z[$].lengthSquared();if(K>J)J=K}this.boundingSphereRadius=Math.sqrt(J)}calculateWorldAABB(J,Z,$,K){let Q=this.vertices,W,H,Y,X,U,G,E=new _;for(let F=0;F<Q.length;F++){E.copy(Q[F]),Z.vmult(E,E),J.vadd(E,E);let N=E;if(W===void 0||N.x<W)W=N.x;if(X===void 0||N.x>X)X=N.x;if(H===void 0||N.y<H)H=N.y;if(U===void 0||N.y>U)U=N.y;if(Y===void 0||N.z<Y)Y=N.z;if(G===void 0||N.z>G)G=N.z}$.set(W,H,Y),K.set(X,U,G)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(J){if(J===void 0)J=new _;let Z=this.vertices;for(let $=0;$<Z.length;$++)J.vadd(Z[$],J);return J.scale(1/Z.length,J),J}transformAllPoints(J,Z){let $=this.vertices.length,K=this.vertices;if(Z){for(let Q=0;Q<$;Q++){let W=K[Q];Z.vmult(W,W)}for(let Q=0;Q<this.faceNormals.length;Q++){let W=this.faceNormals[Q];Z.vmult(W,W)}}if(J)for(let Q=0;Q<$;Q++){let W=K[Q];W.vadd(J,W)}}pointIsInside(J){let Z=this.vertices,$=this.faces,K=this.faceNormals,Q=null,W=new _;this.getAveragePointLocal(W);for(let H=0;H<this.faces.length;H++){let Y=K[H],X=Z[$[H][0]],U=new _;J.vsub(X,U);let G=Y.dot(U),E=new _;W.vsub(X,E);let F=Y.dot(E);if(G<0&&F>0||G>0&&F<0)return!1}return-1}static project(J,Z,$,K,Q){let W=J.vertices.length,H=uD,Y=0,X=0,U=dD,G=J.vertices;U.setZero(),k0.vectorToLocalFrame($,K,Z,H),k0.pointToLocalFrame($,K,U,U);let E=U.dot(H);X=Y=G[0].dot(H);for(let F=1;F<W;F++){let N=G[F].dot(H);if(N>Y)Y=N;if(N<X)X=N}if(X-=E,Y-=E,X>Y){let F=X;X=Y,Y=F}Q[0]=Y,Q[1]=X}}var VK=[],zK=[],lD=new _,uD=new _,dD=new _;class _6 extends g1{constructor(J){super({type:g1.types.BOX});this.halfExtents=J,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let J=this.halfExtents.x,Z=this.halfExtents.y,$=this.halfExtents.z,K=_,Q=[new K(-J,-Z,-$),new K(J,-Z,-$),new K(J,Z,-$),new K(-J,Z,-$),new K(-J,-Z,$),new K(J,-Z,$),new K(J,Z,$),new K(-J,Z,$)],W=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],H=[new K(0,0,1),new K(0,1,0),new K(1,0,0)],Y=new V9({vertices:Q,faces:W,axes:H});this.convexPolyhedronRepresentation=Y,Y.material=this.material}calculateLocalInertia(J,Z){if(Z===void 0)Z=new _;return _6.calculateInertia(this.halfExtents,J,Z),Z}static calculateInertia(J,Z,$){let K=J;$.x=0.08333333333333333*Z*(2*K.y*2*K.y+2*K.z*2*K.z),$.y=0.08333333333333333*Z*(2*K.x*2*K.x+2*K.z*2*K.z),$.z=0.08333333333333333*Z*(2*K.y*2*K.y+2*K.x*2*K.x)}getSideNormals(J,Z){let $=J,K=this.halfExtents;if($[0].set(K.x,0,0),$[1].set(0,K.y,0),$[2].set(0,0,K.z),$[3].set(-K.x,0,0),$[4].set(0,-K.y,0),$[5].set(0,0,-K.z),Z!==void 0)for(let Q=0;Q!==$.length;Q++)Z.vmult($[Q],$[Q]);return $}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(J,Z,$){let K=this.halfExtents,Q=[[K.x,K.y,K.z],[-K.x,K.y,K.z],[-K.x,-K.y,K.z],[-K.x,-K.y,-K.z],[K.x,-K.y,-K.z],[K.x,K.y,-K.z],[-K.x,K.y,-K.z],[K.x,-K.y,K.z]];for(let W=0;W<Q.length;W++)J7.set(Q[W][0],Q[W][1],Q[W][2]),Z.vmult(J7,J7),J.vadd(J7,J7),$(J7.x,J7.y,J7.z)}calculateWorldAABB(J,Z,$,K){let Q=this.halfExtents;G8[0].set(Q.x,Q.y,Q.z),G8[1].set(-Q.x,Q.y,Q.z),G8[2].set(-Q.x,-Q.y,Q.z),G8[3].set(-Q.x,-Q.y,-Q.z),G8[4].set(Q.x,-Q.y,-Q.z),G8[5].set(Q.x,Q.y,-Q.z),G8[6].set(-Q.x,Q.y,-Q.z),G8[7].set(Q.x,-Q.y,Q.z);let W=G8[0];Z.vmult(W,W),J.vadd(W,W),K.copy(W),$.copy(W);for(let H=1;H<8;H++){let Y=G8[H];Z.vmult(Y,Y),J.vadd(Y,Y);let{x:X,y:U,z:G}=Y;if(X>K.x)K.x=X;if(U>K.y)K.y=U;if(G>K.z)K.z=G;if(X<$.x)$.x=X;if(U<$.y)$.y=U;if(G<$.z)$.z=G}}}var J7=new _,G8=[new _,new _,new _,new _,new _,new _,new _,new _],SK={DYNAMIC:1,STATIC:2,KINEMATIC:4},jK={AWAKE:0,SLEEPY:1,SLEEPING:2};class x1 extends wK{constructor(J){if(J===void 0)J={};super();if(this.id=x1.idCounter++,this.index=-1,this.world=null,this.vlambda=new _,this.collisionFilterGroup=typeof J.collisionFilterGroup==="number"?J.collisionFilterGroup:1,this.collisionFilterMask=typeof J.collisionFilterMask==="number"?J.collisionFilterMask:-1,this.collisionResponse=typeof J.collisionResponse==="boolean"?J.collisionResponse:!0,this.position=new _,this.previousPosition=new _,this.interpolatedPosition=new _,this.initPosition=new _,J.position)this.position.copy(J.position),this.previousPosition.copy(J.position),this.interpolatedPosition.copy(J.position),this.initPosition.copy(J.position);if(this.velocity=new _,J.velocity)this.velocity.copy(J.velocity);this.initVelocity=new _,this.force=new _;let Z=typeof J.mass==="number"?J.mass:0;if(this.mass=Z,this.invMass=Z>0?1/Z:0,this.material=J.material||null,this.linearDamping=typeof J.linearDamping==="number"?J.linearDamping:0.01,this.type=Z<=0?x1.STATIC:x1.DYNAMIC,typeof J.type===typeof x1.STATIC)this.type=J.type;if(this.allowSleep=typeof J.allowSleep<"u"?J.allowSleep:!0,this.sleepState=x1.AWAKE,this.sleepSpeedLimit=typeof J.sleepSpeedLimit<"u"?J.sleepSpeedLimit:0.1,this.sleepTimeLimit=typeof J.sleepTimeLimit<"u"?J.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new _,this.quaternion=new i0,this.initQuaternion=new i0,this.previousQuaternion=new i0,this.interpolatedQuaternion=new i0,J.quaternion)this.quaternion.copy(J.quaternion),this.initQuaternion.copy(J.quaternion),this.previousQuaternion.copy(J.quaternion),this.interpolatedQuaternion.copy(J.quaternion);if(this.angularVelocity=new _,J.angularVelocity)this.angularVelocity.copy(J.angularVelocity);if(this.initAngularVelocity=new _,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new _,this.invInertia=new _,this.invInertiaWorld=new a6,this.invMassSolve=0,this.invInertiaSolve=new _,this.invInertiaWorldSolve=new a6,this.fixedRotation=typeof J.fixedRotation<"u"?J.fixedRotation:!1,this.angularDamping=typeof J.angularDamping<"u"?J.angularDamping:0.01,this.linearFactor=new _(1,1,1),J.linearFactor)this.linearFactor.copy(J.linearFactor);if(this.angularFactor=new _(1,1,1),J.angularFactor)this.angularFactor.copy(J.angularFactor);if(this.aabb=new C6,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new _,this.isTrigger=Boolean(J.isTrigger),J.shape)this.addShape(J.shape);this.updateMassProperties()}wakeUp(){let J=this.sleepState;if(this.sleepState=x1.AWAKE,this.wakeUpAfterNarrowphase=!1,J===x1.SLEEPING)this.dispatchEvent(x1.wakeupEvent)}sleep(){this.sleepState=x1.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(J){if(this.allowSleep){let Z=this.sleepState,$=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),K=this.sleepSpeedLimit**2;if(Z===x1.AWAKE&&$<K)this.sleepState=x1.SLEEPY,this.timeLastSleepy=J,this.dispatchEvent(x1.sleepyEvent);else if(Z===x1.SLEEPY&&$>K)this.wakeUp();else if(Z===x1.SLEEPY&&J-this.timeLastSleepy>this.sleepTimeLimit)this.sleep(),this.dispatchEvent(x1.sleepEvent)}}updateSolveMassProperties(){if(this.sleepState===x1.SLEEPING||this.type===x1.KINEMATIC)this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero();else this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld)}pointToLocalFrame(J,Z){if(Z===void 0)Z=new _;return J.vsub(this.position,Z),this.quaternion.conjugate().vmult(Z,Z),Z}vectorToLocalFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.conjugate().vmult(J,Z),Z}pointToWorldFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.vmult(J,Z),Z.vadd(this.position,Z),Z}vectorToWorldFrame(J,Z){if(Z===void 0)Z=new _;return this.quaternion.vmult(J,Z),Z}addShape(J,Z,$){let K=new _,Q=new i0;if(Z)K.copy(Z);if($)Q.copy($);return this.shapes.push(J),this.shapeOffsets.push(K),this.shapeOrientations.push(Q),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,J.body=this,this}removeShape(J){let Z=this.shapes.indexOf(J);if(Z===-1)return console.warn("Shape does not belong to the body"),this;return this.shapes.splice(Z,1),this.shapeOffsets.splice(Z,1),this.shapeOrientations.splice(Z,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,J.body=null,this}updateBoundingRadius(){let J=this.shapes,Z=this.shapeOffsets,$=J.length,K=0;for(let Q=0;Q!==$;Q++){let W=J[Q];W.updateBoundingSphereRadius();let H=Z[Q].length(),Y=W.boundingSphereRadius;if(H+Y>K)K=H+Y}this.boundingRadius=K}updateAABB(){let J=this.shapes,Z=this.shapeOffsets,$=this.shapeOrientations,K=J.length,Q=cD,W=nD,H=this.quaternion,Y=this.aabb,X=sD;for(let U=0;U!==K;U++){let G=J[U];if(H.vmult(Z[U],Q),Q.vadd(this.position,Q),H.mult($[U],W),G.calculateWorldAABB(Q,W,X.lowerBound,X.upperBound),U===0)Y.copy(X);else Y.extend(X)}this.aabbNeedsUpdate=!1}updateInertiaWorld(J){let Z=this.invInertia;if(Z.x===Z.y&&Z.y===Z.z&&!J);else{let $=iD,K=oD;$.setRotationFromQuaternion(this.quaternion),$.transpose(K),$.scale(Z,$),$.mmult(K,this.invInertiaWorld)}}applyForce(J,Z){if(Z===void 0)Z=new _;if(this.type!==x1.DYNAMIC)return;if(this.sleepState===x1.SLEEPING)this.wakeUp();let $=rD;Z.cross(J,$),this.force.vadd(J,this.force),this.torque.vadd($,this.torque)}applyLocalForce(J,Z){if(Z===void 0)Z=new _;if(this.type!==x1.DYNAMIC)return;let $=tD,K=eD;this.vectorToWorldFrame(J,$),this.vectorToWorldFrame(Z,K),this.applyForce($,K)}applyTorque(J){if(this.type!==x1.DYNAMIC)return;if(this.sleepState===x1.SLEEPING)this.wakeUp();this.torque.vadd(J,this.torque)}applyImpulse(J,Z){if(Z===void 0)Z=new _;if(this.type!==x1.DYNAMIC)return;if(this.sleepState===x1.SLEEPING)this.wakeUp();let $=Z,K=JO;K.copy(J),K.scale(this.invMass,K),this.velocity.vadd(K,this.velocity);let Q=ZO;$.cross(J,Q),this.invInertiaWorld.vmult(Q,Q),this.angularVelocity.vadd(Q,this.angularVelocity)}applyLocalImpulse(J,Z){if(Z===void 0)Z=new _;if(this.type!==x1.DYNAMIC)return;let $=$O,K=KO;this.vectorToWorldFrame(J,$),this.vectorToWorldFrame(Z,K),this.applyImpulse($,K)}updateMassProperties(){let J=QO;this.invMass=this.mass>0?1/this.mass:0;let Z=this.inertia,$=this.fixedRotation;this.updateAABB(),J.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),_6.calculateInertia(J,this.mass,Z),this.invInertia.set(Z.x>0&&!$?1/Z.x:0,Z.y>0&&!$?1/Z.y:0,Z.z>0&&!$?1/Z.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(J,Z){let $=new _;return J.vsub(this.position,$),this.angularVelocity.cross($,Z),this.velocity.vadd(Z,Z),Z}integrate(J,Z,$){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===x1.DYNAMIC||this.type===x1.KINEMATIC)||this.sleepState===x1.SLEEPING)return;let K=this.velocity,Q=this.angularVelocity,W=this.position,H=this.force,Y=this.torque,X=this.quaternion,U=this.invMass,G=this.invInertiaWorld,E=this.linearFactor,F=U*J;K.x+=H.x*F*E.x,K.y+=H.y*F*E.y,K.z+=H.z*F*E.z;let N=G.elements,O=this.angularFactor,M=Y.x*O.x,R=Y.y*O.y,D=Y.z*O.z;if(Q.x+=J*(N[0]*M+N[1]*R+N[2]*D),Q.y+=J*(N[3]*M+N[4]*R+N[5]*D),Q.z+=J*(N[6]*M+N[7]*R+N[8]*D),W.x+=K.x*J,W.y+=K.y*J,W.z+=K.z*J,X.integrate(this.angularVelocity,J,this.angularFactor,X),Z)if($)X.normalizeFast();else X.normalize();this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}x1.idCounter=0;x1.COLLIDE_EVENT_NAME="collide";x1.DYNAMIC=SK.DYNAMIC;x1.STATIC=SK.STATIC;x1.KINEMATIC=SK.KINEMATIC;x1.AWAKE=jK.AWAKE;x1.SLEEPY=jK.SLEEPY;x1.SLEEPING=jK.SLEEPING;x1.wakeupEvent={type:"wakeup"};x1.sleepyEvent={type:"sleepy"};x1.sleepEvent={type:"sleep"};var cD=new _,nD=new i0,sD=new C6,iD=new a6,oD=new a6,aD=new a6,rD=new _,tD=new _,eD=new _,JO=new _,ZO=new _,$O=new _,KO=new _,QO=new _;class LY{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(J,Z,$){throw Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(J,Z){if((J.collisionFilterGroup&Z.collisionFilterMask)===0||(Z.collisionFilterGroup&J.collisionFilterMask)===0)return!1;if(((J.type&x1.STATIC)!==0||J.sleepState===x1.SLEEPING)&&((Z.type&x1.STATIC)!==0||Z.sleepState===x1.SLEEPING))return!1;return!0}intersectionTest(J,Z,$,K){if(this.useBoundingBoxes)this.doBoundingBoxBroadphase(J,Z,$,K);else this.doBoundingSphereBroadphase(J,Z,$,K)}doBoundingSphereBroadphase(J,Z,$,K){let Q=WO;Z.position.vsub(J.position,Q);let W=(J.boundingRadius+Z.boundingRadius)**2;if(Q.lengthSquared()<W)$.push(J),K.push(Z)}doBoundingBoxBroadphase(J,Z,$,K){if(J.aabbNeedsUpdate)J.updateAABB();if(Z.aabbNeedsUpdate)Z.updateAABB();if(J.aabb.overlaps(Z.aabb))$.push(J),K.push(Z)}makePairsUnique(J,Z){let $=HO,K=YO,Q=XO,W=J.length;for(let H=0;H!==W;H++)K[H]=J[H],Q[H]=Z[H];J.length=0,Z.length=0;for(let H=0;H!==W;H++){let Y=K[H].id,X=Q[H].id,U=Y<X?`${Y},${X}`:`${X},${Y}`;$[U]=H,$.keys.push(U)}for(let H=0;H!==$.keys.length;H++){let Y=$.keys.pop(),X=$[Y];J.push(K[X]),Z.push(Q[X]),delete $[Y]}}setWorld(J){}static boundingSphereCheck(J,Z){let $=new _;J.position.vsub(Z.position,$);let K=J.shapes[0],Q=Z.shapes[0];return Math.pow(K.boundingSphereRadius+Q.boundingSphereRadius,2)>$.lengthSquared()}aabbQuery(J,Z,$){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}var WO=new _;new _;new i0;new _;var HO={keys:[]},YO=[],XO=[];new _;var l4=new _;new _;class VY extends LY{constructor(){super()}collisionPairs(J,Z,$){let K=J.bodies,Q=K.length,W,H;for(let Y=0;Y!==Q;Y++)for(let X=0;X!==Y;X++){if(W=K[Y],H=K[X],!this.needBroadphaseCollision(W,H))continue;this.intersectionTest(W,H,Z,$)}}aabbQuery(J,Z,$){if($===void 0)$=[];for(let K=0;K<J.bodies.length;K++){let Q=J.bodies[K];if(Q.aabbNeedsUpdate)Q.updateAABB();if(Q.aabb.overlaps(Z))$.push(Q)}return $}}class N5{constructor(){this.rayFromWorld=new _,this.rayToWorld=new _,this.hitNormalWorld=new _,this.hitPointWorld=new _,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(J,Z,$,K,Q,W,H){this.rayFromWorld.copy(J),this.rayToWorld.copy(Z),this.hitNormalWorld.copy($),this.hitPointWorld.copy(K),this.shape=Q,this.body=W,this.distance=H}}var zY,IY,BY,kY,CY,_Y,PY,fK={CLOSEST:1,ANY:2,ALL:4};zY=g1.types.SPHERE;IY=g1.types.PLANE;BY=g1.types.BOX;kY=g1.types.CYLINDER;CY=g1.types.CONVEXPOLYHEDRON;_Y=g1.types.HEIGHTFIELD;PY=g1.types.TRIMESH;class s0{get[zY](){return this._intersectSphere}get[IY](){return this._intersectPlane}get[BY](){return this._intersectBox}get[kY](){return this._intersectConvex}get[CY](){return this._intersectConvex}get[_Y](){return this._intersectHeightfield}get[PY](){return this._intersectTrimesh}constructor(J,Z){if(J===void 0)J=new _;if(Z===void 0)Z=new _;this.from=J.clone(),this.to=Z.clone(),this.direction=new _,this.precision=0.0001,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s0.ANY,this.result=new N5,this.hasHit=!1,this.callback=($)=>{}}intersectWorld(J,Z){if(this.mode=Z.mode||s0.ANY,this.result=Z.result||new N5,this.skipBackfaces=!!Z.skipBackfaces,this.collisionFilterMask=typeof Z.collisionFilterMask<"u"?Z.collisionFilterMask:-1,this.collisionFilterGroup=typeof Z.collisionFilterGroup<"u"?Z.collisionFilterGroup:-1,this.checkCollisionResponse=typeof Z.checkCollisionResponse<"u"?Z.checkCollisionResponse:!0,Z.from)this.from.copy(Z.from);if(Z.to)this.to.copy(Z.to);return this.callback=Z.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(XY),IK.length=0,J.broadphase.aabbQuery(J,XY,IK),this.intersectBodies(IK),this.hasHit}intersectBody(J,Z){if(Z)this.result=Z,this.updateDirection();let $=this.checkCollisionResponse;if($&&!J.collisionResponse)return;if((this.collisionFilterGroup&J.collisionFilterMask)===0||(J.collisionFilterGroup&this.collisionFilterMask)===0)return;let K=UO,Q=GO;for(let W=0,H=J.shapes.length;W<H;W++){let Y=J.shapes[W];if($&&!Y.collisionResponse)continue;if(J.quaternion.mult(J.shapeOrientations[W],Q),J.quaternion.vmult(J.shapeOffsets[W],K),K.vadd(J.position,K),this.intersectShape(Y,Q,K,J),this.result.shouldStop)break}}intersectBodies(J,Z){if(Z)this.result=Z,this.updateDirection();for(let $=0,K=J.length;!this.result.shouldStop&&$<K;$++)this.intersectBody(J[$])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(J,Z,$,K){let Q=this.from;if(_O(Q,this.direction,$)>J.boundingSphereRadius)return;let H=this[J.type];if(H)H.call(this,J,Z,$,K,J)}_intersectBox(J,Z,$,K,Q){return this._intersectConvex(J.convexPolyhedronRepresentation,Z,$,K,Q)}_intersectPlane(J,Z,$,K,Q){let W=this.from,H=this.to,Y=this.direction,X=new _(0,0,1);Z.vmult(X,X);let U=new _;W.vsub($,U);let G=U.dot(X);H.vsub($,U);let E=U.dot(X);if(G*E>0)return;if(W.distanceTo(H)<G)return;let F=X.dot(Y);if(Math.abs(F)<this.precision)return;let N=new _,O=new _,M=new _;W.vsub($,N);let R=-X.dot(N)/F;Y.scale(R,O),W.vadd(O,M),this.reportIntersection(X,M,Q,K,-1)}getAABB(J){let{lowerBound:Z,upperBound:$}=J,K=this.to,Q=this.from;Z.x=Math.min(K.x,Q.x),Z.y=Math.min(K.y,Q.y),Z.z=Math.min(K.z,Q.z),$.x=Math.max(K.x,Q.x),$.y=Math.max(K.y,Q.y),$.z=Math.max(K.z,Q.z)}_intersectHeightfield(J,Z,$,K,Q){J.data,J.elementSize;let W=EO;W.from.copy(this.from),W.to.copy(this.to),k0.pointToLocalFrame($,Z,W.from,W.from),k0.pointToLocalFrame($,Z,W.to,W.to),W.updateDirection();let H=FO,Y,X,U,G;Y=X=0,U=G=J.data.length-1;let E=new C6;W.getAABB(E),J.getIndexOfPosition(E.lowerBound.x,E.lowerBound.y,H,!0),Y=Math.max(Y,H[0]),X=Math.max(X,H[1]),J.getIndexOfPosition(E.upperBound.x,E.upperBound.y,H,!0),U=Math.min(U,H[0]+1),G=Math.min(G,H[1]+1);for(let F=Y;F<U;F++)for(let N=X;N<G;N++){if(this.result.shouldStop)return;if(J.getAabbAtIndex(F,N,E),!E.overlapsRay(W))continue;if(J.getConvexTrianglePillar(F,N,!1),k0.pointToWorldFrame($,Z,J.pillarOffset,lJ),this._intersectConvex(J.pillarConvex,Z,lJ,K,Q,UY),this.result.shouldStop)return;J.getConvexTrianglePillar(F,N,!0),k0.pointToWorldFrame($,Z,J.pillarOffset,lJ),this._intersectConvex(J.pillarConvex,Z,lJ,K,Q,UY)}}_intersectSphere(J,Z,$,K,Q){let W=this.from,H=this.to,Y=J.radius,X=(H.x-W.x)**2+(H.y-W.y)**2+(H.z-W.z)**2,U=2*((H.x-W.x)*(W.x-$.x)+(H.y-W.y)*(W.y-$.y)+(H.z-W.z)*(W.z-$.z)),G=(W.x-$.x)**2+(W.y-$.y)**2+(W.z-$.z)**2-Y**2,E=U**2-4*X*G,F=NO,N=DO;if(E<0)return;else if(E===0)W.lerp(H,E,F),F.vsub($,N),N.normalize(),this.reportIntersection(N,F,Q,K,-1);else{let O=(-U-Math.sqrt(E))/(2*X),M=(-U+Math.sqrt(E))/(2*X);if(O>=0&&O<=1)W.lerp(H,O,F),F.vsub($,N),N.normalize(),this.reportIntersection(N,F,Q,K,-1);if(this.result.shouldStop)return;if(M>=0&&M<=1)W.lerp(H,M,F),F.vsub($,N),N.normalize(),this.reportIntersection(N,F,Q,K,-1)}}_intersectConvex(J,Z,$,K,Q,W){let H=OO,Y=GY,X=W&&W.faceList||null,U=J.faces,G=J.vertices,E=J.faceNormals,F=this.direction,N=this.from,O=this.to,M=N.distanceTo(O),R=X?X.length:U.length,D=this.result;for(let z=0;!D.shouldStop&&z<R;z++){let I=X?X[z]:z,L=U[I],k=E[I],B=Z,q=$;Y.copy(G[L[0]]),B.vmult(Y,Y),Y.vadd(q,Y),Y.vsub(N,Y),B.vmult(k,H);let V=F.dot(H);if(Math.abs(V)<this.precision)continue;let A=H.dot(Y)/V;if(A<0)continue;F.scale(A,L6),L6.vadd(N,L6),o6.copy(G[L[0]]),B.vmult(o6,o6),q.vadd(o6,o6);for(let j=1;!D.shouldStop&&j<L.length-1;j++){E8.copy(G[L[j]]),F8.copy(G[L[j+1]]),B.vmult(E8,E8),B.vmult(F8,F8),q.vadd(E8,E8),q.vadd(F8,F8);let S=L6.distanceTo(N);if(!(s0.pointInTriangle(L6,o6,E8,F8)||s0.pointInTriangle(L6,E8,o6,F8))||S>M)continue;this.reportIntersection(H,L6,Q,K,I)}}}_intersectTrimesh(J,Z,$,K,Q,W){let H=MO,Y=kO,X=CO,U=GY,G=LO,E=VO,F=zO,N=BO,O=IO,M=J.indices;J.vertices;let R=this.from,D=this.to,z=this.direction;X.position.copy($),X.quaternion.copy(Z),k0.vectorToLocalFrame($,Z,z,G),k0.pointToLocalFrame($,Z,R,E),k0.pointToLocalFrame($,Z,D,F),F.x*=J.scale.x,F.y*=J.scale.y,F.z*=J.scale.z,E.x*=J.scale.x,E.y*=J.scale.y,E.z*=J.scale.z,F.vsub(E,G),G.normalize();let I=E.distanceSquared(F);J.tree.rayQuery(this,X,Y);for(let L=0,k=Y.length;!this.result.shouldStop&&L!==k;L++){let B=Y[L];J.getNormal(B,H),J.getVertex(M[B*3],o6),o6.vsub(E,U);let q=G.dot(H),V=H.dot(U)/q;if(V<0)continue;G.scale(V,L6),L6.vadd(E,L6),J.getVertex(M[B*3+1],E8),J.getVertex(M[B*3+2],F8);let A=L6.distanceSquared(E);if(!(s0.pointInTriangle(L6,E8,o6,F8)||s0.pointInTriangle(L6,o6,E8,F8))||A>I)continue;k0.vectorToWorldFrame(Z,H,O),k0.pointToWorldFrame($,Z,L6,N),this.reportIntersection(O,N,Q,K,B)}Y.length=0}reportIntersection(J,Z,$,K,Q){let W=this.from,H=this.to,Y=W.distanceTo(Z),X=this.result;if(this.skipBackfaces&&J.dot(this.direction)>0)return;switch(X.hitFaceIndex=typeof Q<"u"?Q:-1,this.mode){case s0.ALL:this.hasHit=!0,X.set(W,H,J,Z,$,K,Y),X.hasHit=!0,this.callback(X);break;case s0.CLOSEST:if(Y<X.distance||!X.hasHit)this.hasHit=!0,X.hasHit=!0,X.set(W,H,J,Z,$,K,Y);break;case s0.ANY:this.hasHit=!0,X.hasHit=!0,X.set(W,H,J,Z,$,K,Y),X.shouldStop=!0;break}}static pointInTriangle(J,Z,$,K){K.vsub(Z,j7),$.vsub(Z,U5),J.vsub(Z,BK);let Q=j7.dot(j7),W=j7.dot(U5),H=j7.dot(BK),Y=U5.dot(U5),X=U5.dot(BK),U,G;return(U=Y*H-W*X)>=0&&(G=Q*X-W*H)>=0&&U+G<Q*Y-W*W}}s0.CLOSEST=fK.CLOSEST;s0.ANY=fK.ANY;s0.ALL=fK.ALL;var XY=new C6,IK=[],U5=new _,BK=new _,UO=new _,GO=new i0,L6=new _,o6=new _,E8=new _,F8=new _;new _;new N5;var UY={faceList:[0]},lJ=new _,EO=new s0,FO=[],NO=new _,DO=new _,OO=new _,RO=new _,qO=new _,GY=new _,MO=new _,LO=new _,VO=new _,zO=new _,IO=new _,BO=new _;new C6;var kO=[],CO=new k0,j7=new _,uJ=new _;function _O(J,Z,$){$.vsub(J,j7);let K=j7.dot(Z);return Z.scale(K,uJ),uJ.vadd(J,uJ),$.distanceTo(uJ)}class vK{static defaults(J,Z){if(J===void 0)J={};for(let $ in Z)if(!($ in J))J[$]=Z[$];return J}}class yK{constructor(J,Z,$){if($===void 0)$={};if($=vK.defaults($,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=J,this.bodyB=Z,this.id=yK.idCounter++,this.collideConnected=$.collideConnected,$.wakeUpBodies){if(J)J.wakeUp();if(Z)Z.wakeUp()}}update(){throw Error("method update() not implmemented in this Constraint subclass!")}enable(){let J=this.equations;for(let Z=0;Z<J.length;Z++)J[Z].enabled=!0}disable(){let J=this.equations;for(let Z=0;Z<J.length;Z++)J[Z].enabled=!1}}yK.idCounter=0;class PK{constructor(){this.spatial=new _,this.rotational=new _}multiplyElement(J){return J.spatial.dot(this.spatial)+J.rotational.dot(this.rotational)}multiplyVectors(J,Z){return J.dot(this.spatial)+Z.dot(this.rotational)}}class D5{constructor(J,Z,$,K){if($===void 0)$=-1e6;if(K===void 0)K=1e6;this.id=D5.idCounter++,this.minForce=$,this.maxForce=K,this.bi=J,this.bj=Z,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new PK,this.jacobianElementB=new PK,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,0.016666666666666666)}setSpookParams(J,Z,$){let K=Z,Q=J,W=$;this.a=4/(W*(1+4*K)),this.b=4*K/(1+4*K),this.eps=4/(W*W*Q*(1+4*K))}computeB(J,Z,$){let K=this.computeGW(),Q=this.computeGq(),W=this.computeGiMf();return-Q*J-K*Z-W*$}computeGq(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.position,W=K.position;return J.spatial.dot(Q)+Z.spatial.dot(W)}computeGW(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.velocity,W=K.velocity,H=$.angularVelocity,Y=K.angularVelocity;return J.multiplyVectors(Q,H)+Z.multiplyVectors(W,Y)}computeGWlambda(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.vlambda,W=K.vlambda,H=$.wlambda,Y=K.wlambda;return J.multiplyVectors(Q,H)+Z.multiplyVectors(W,Y)}computeGiMf(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.force,W=$.torque,H=K.force,Y=K.torque,X=$.invMassSolve,U=K.invMassSolve;return Q.scale(X,EY),H.scale(U,FY),$.invInertiaWorldSolve.vmult(W,NY),K.invInertiaWorldSolve.vmult(Y,DY),J.multiplyVectors(EY,NY)+Z.multiplyVectors(FY,DY)}computeGiMGt(){let J=this.jacobianElementA,Z=this.jacobianElementB,$=this.bi,K=this.bj,Q=$.invMassSolve,W=K.invMassSolve,H=$.invInertiaWorldSolve,Y=K.invInertiaWorldSolve,X=Q+W;return H.vmult(J.rotational,dJ),X+=dJ.dot(J.rotational),Y.vmult(Z.rotational,dJ),X+=dJ.dot(Z.rotational),X}addToWlambda(J){let Z=this.jacobianElementA,$=this.jacobianElementB,K=this.bi,Q=this.bj,W=PO;K.vlambda.addScaledVector(K.invMassSolve*J,Z.spatial,K.vlambda),Q.vlambda.addScaledVector(Q.invMassSolve*J,$.spatial,Q.vlambda),K.invInertiaWorldSolve.vmult(Z.rotational,W),K.wlambda.addScaledVector(J,W,K.wlambda),Q.invInertiaWorldSolve.vmult($.rotational,W),Q.wlambda.addScaledVector(J,W,Q.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}D5.idCounter=0;var EY=new _,FY=new _,NY=new _,DY=new _,dJ=new _,PO=new _;class AY extends D5{constructor(J,Z,$){if($===void 0)$=1e6;super(J,Z,0,$);this.restitution=0,this.ri=new _,this.rj=new _,this.ni=new _}computeB(J){let Z=this.a,$=this.b,K=this.bi,Q=this.bj,W=this.ri,H=this.rj,Y=AO,X=TO,U=K.velocity,G=K.angularVelocity;K.force,K.torque;let{velocity:E,angularVelocity:F}=Q;Q.force,Q.torque;let N=wO,O=this.jacobianElementA,M=this.jacobianElementB,R=this.ni;W.cross(R,Y),H.cross(R,X),R.negate(O.spatial),Y.negate(O.rotational),M.spatial.copy(R),M.rotational.copy(X),N.copy(Q.position),N.vadd(H,N),N.vsub(K.position,N),N.vsub(W,N);let D=R.dot(N),z=this.restitution+1,I=z*E.dot(R)-z*U.dot(R)+F.dot(X)-G.dot(Y),L=this.computeGiMf();return-D*Z-I*$-J*L}getImpactVelocityAlongNormal(){let J=SO,Z=jO,$=fO,K=vO,Q=yO;return this.bi.position.vadd(this.ri,$),this.bj.position.vadd(this.rj,K),this.bi.getVelocityAtWorldPoint($,J),this.bj.getVelocityAtWorldPoint(K,Z),J.vsub(Z,Q),this.ni.dot(Q)}}var AO=new _,TO=new _,wO=new _,SO=new _,jO=new _,fO=new _,vO=new _,yO=new _;var u4=new _,d4=new _;var c4=new _,n4=new _;new _;new _;var s4=new _,i4=new _;var o4=new _,a4=new _;class AK extends D5{constructor(J,Z,$){super(J,Z,-$,$);this.ri=new _,this.rj=new _,this.t=new _}computeB(J){this.a;let Z=this.b;this.bi,this.bj;let $=this.ri,K=this.rj,Q=xO,W=bO,H=this.t;$.cross(H,Q),K.cross(H,W);let Y=this.jacobianElementA,X=this.jacobianElementB;H.negate(Y.spatial),Q.negate(Y.rotational),X.spatial.copy(H),X.rotational.copy(W);let U=this.computeGW(),G=this.computeGiMf();return-U*Z-J*G}}var xO=new _,bO=new _;class f7{constructor(J,Z,$){$=vK.defaults($,{friction:0.3,restitution:0.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=f7.idCounter++,this.materials=[J,Z],this.friction=$.friction,this.restitution=$.restitution,this.contactEquationStiffness=$.contactEquationStiffness,this.contactEquationRelaxation=$.contactEquationRelaxation,this.frictionEquationStiffness=$.frictionEquationStiffness,this.frictionEquationRelaxation=$.frictionEquationRelaxation}}f7.idCounter=0;class v7{constructor(J){if(J===void 0)J={};let Z="";if(typeof J==="string")Z=J,J={};this.name=Z,this.id=v7.idCounter++,this.friction=typeof J.friction<"u"?J.friction:-1,this.restitution=typeof J.restitution<"u"?J.restitution:-1}}v7.idCounter=0;var r4=new _,t4=new _,e4=new _,J2=new _,Z2=new _,$2=new _,K2=new _,Q2=new _,W2=new _,H2=new _,Y2=new _;var X2=new _,U2=new _;new _;new _;new _;var G2=new _,E2=new _,F2=new _;new s0;new _;var N2=new _,D2=new _,O2=[new _(1,0,0),new _(0,1,0),new _(0,0,1)],R2=new _;var q2=new _,M2=new _,L2=new _;var V2=new _,z2=new _,I2=new _,B2=new _;var k2=new _,C2=new _,_2=new _;class sJ extends g1{constructor(J){super({type:g1.types.SPHERE});if(this.radius=J!==void 0?J:1,this.radius<0)throw Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(J,Z){if(Z===void 0)Z=new _;let $=2*J*this.radius*this.radius/5;return Z.x=$,Z.y=$,Z.z=$,Z}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(J,Z,$,K){let Q=this.radius,W=["x","y","z"];for(let H=0;H<W.length;H++){let Y=W[H];$[Y]=J[Y]-Q,K[Y]=J[Y]+Q}}}var P2=new _,A2=new _;var T2=new _,w2=new _,S2=new _,j2=new _,f2=new _,v2=new _,y2=new _;class xK extends V9{constructor(J,Z,$,K){if(J===void 0)J=1;if(Z===void 0)Z=1;if($===void 0)$=1;if(K===void 0)K=8;if(J<0)throw Error("The cylinder radiusTop cannot be negative.");if(Z<0)throw Error("The cylinder radiusBottom cannot be negative.");let Q=K,W=[],H=[],Y=[],X=[],U=[],G=Math.cos,E=Math.sin;W.push(new _(-Z*E(0),-$*0.5,Z*G(0))),X.push(0),W.push(new _(-J*E(0),$*0.5,J*G(0))),U.push(1);for(let N=0;N<Q;N++){let O=2*Math.PI/Q*(N+1),M=2*Math.PI/Q*(N+0.5);if(N<Q-1)W.push(new _(-Z*E(O),-$*0.5,Z*G(O))),X.push(2*N+2),W.push(new _(-J*E(O),$*0.5,J*G(O))),U.push(2*N+3),Y.push([2*N,2*N+1,2*N+3,2*N+2]);else Y.push([2*N,2*N+1,1,0]);if(Q%2===1||N<Q/2)H.push(new _(-E(M),0,G(M)))}Y.push(X),H.push(new _(0,1,0));let F=[];for(let N=0;N<U.length;N++)F.push(U[U.length-N-1]);Y.push(F);super({vertices:W,faces:Y,axes:H});this.type=g1.types.CYLINDER,this.radiusTop=J,this.radiusBottom=Z,this.height=$,this.numSegments=K}}var x2=new _;var b2=new _,h2=new _,g2=new _,p2=new _,m2=new _,l2=new _,u2=new _,d2=new _,c2=new _;var n2=new _,s2=new C6;var i2=new _,o2=new C6,a2=new _,r2=new _,t2=new _,e2=new _,JV=new _,ZV=new _,$V=new _,KV=new C6,QV=new _,WV=new k0,HV=new C6;class TY{constructor(){this.equations=[]}solve(J,Z){return 0}addEquation(J){if(J.enabled&&!J.bi.isTrigger&&!J.bj.isTrigger)this.equations.push(J)}removeEquation(J){let Z=this.equations,$=Z.indexOf(J);if($!==-1)Z.splice($,1)}removeAllEquations(){this.equations.length=0}}class wY extends TY{constructor(){super();this.iterations=10,this.tolerance=0.0000001}solve(J,Z){let $=0,K=this.iterations,Q=this.tolerance*this.tolerance,W=this.equations,H=W.length,Y=Z.bodies,X=Y.length,U=J,G,E,F,N,O,M;if(H!==0)for(let I=0;I!==X;I++)Y[I].updateSolveMassProperties();let R=gO,D=pO,z=hO;R.length=H,D.length=H,z.length=H;for(let I=0;I!==H;I++){let L=W[I];z[I]=0,D[I]=L.computeB(U),R[I]=1/L.computeC()}if(H!==0){for(let k=0;k!==X;k++){let B=Y[k],q=B.vlambda,V=B.wlambda;q.set(0,0,0),V.set(0,0,0)}for($=0;$!==K;$++){N=0;for(let k=0;k!==H;k++){let B=W[k];if(G=D[k],E=R[k],M=z[k],O=B.computeGWlambda(),F=E*(G-O-B.eps*M),M+F<B.minForce)F=B.minForce-M;else if(M+F>B.maxForce)F=B.maxForce-M;z[k]+=F,N+=F>0?F:-F,B.addToWlambda(F)}if(N*N<Q)break}for(let k=0;k!==X;k++){let B=Y[k],q=B.velocity,V=B.angularVelocity;B.vlambda.vmul(B.linearFactor,B.vlambda),q.vadd(B.vlambda,q),B.wlambda.vmul(B.angularFactor,B.wlambda),V.vadd(B.wlambda,V)}let I=W.length,L=1/U;while(I--)W[I].multiplier=z[I]*L}return $}}var hO=[],gO=[],pO=[];var YV=x1.STATIC;class SY{constructor(){this.objects=[],this.type=Object}release(){let J=arguments.length;for(let Z=0;Z!==J;Z++)this.objects.push(Z<0||arguments.length<=Z?void 0:arguments[Z]);return this}get(){if(this.objects.length===0)return this.constructObject();else return this.objects.pop()}constructObject(){throw Error("constructObject() not implemented in this Pool subclass yet!")}resize(J){let Z=this.objects;while(Z.length>J)Z.pop();while(Z.length<J)Z.push(this.constructObject());return this}}class jY extends SY{constructor(){super(...arguments);this.type=_}constructObject(){return new _}}var y0={sphereSphere:g1.types.SPHERE,spherePlane:g1.types.SPHERE|g1.types.PLANE,boxBox:g1.types.BOX|g1.types.BOX,sphereBox:g1.types.SPHERE|g1.types.BOX,planeBox:g1.types.PLANE|g1.types.BOX,convexConvex:g1.types.CONVEXPOLYHEDRON,sphereConvex:g1.types.SPHERE|g1.types.CONVEXPOLYHEDRON,planeConvex:g1.types.PLANE|g1.types.CONVEXPOLYHEDRON,boxConvex:g1.types.BOX|g1.types.CONVEXPOLYHEDRON,sphereHeightfield:g1.types.SPHERE|g1.types.HEIGHTFIELD,boxHeightfield:g1.types.BOX|g1.types.HEIGHTFIELD,convexHeightfield:g1.types.CONVEXPOLYHEDRON|g1.types.HEIGHTFIELD,sphereParticle:g1.types.PARTICLE|g1.types.SPHERE,planeParticle:g1.types.PLANE|g1.types.PARTICLE,boxParticle:g1.types.BOX|g1.types.PARTICLE,convexParticle:g1.types.PARTICLE|g1.types.CONVEXPOLYHEDRON,cylinderCylinder:g1.types.CYLINDER,sphereCylinder:g1.types.SPHERE|g1.types.CYLINDER,planeCylinder:g1.types.PLANE|g1.types.CYLINDER,boxCylinder:g1.types.BOX|g1.types.CYLINDER,convexCylinder:g1.types.CONVEXPOLYHEDRON|g1.types.CYLINDER,heightfieldCylinder:g1.types.HEIGHTFIELD|g1.types.CYLINDER,particleCylinder:g1.types.PARTICLE|g1.types.CYLINDER,sphereTrimesh:g1.types.SPHERE|g1.types.TRIMESH,planeTrimesh:g1.types.PLANE|g1.types.TRIMESH};class fY{get[y0.sphereSphere](){return this.sphereSphere}get[y0.spherePlane](){return this.spherePlane}get[y0.boxBox](){return this.boxBox}get[y0.sphereBox](){return this.sphereBox}get[y0.planeBox](){return this.planeBox}get[y0.convexConvex](){return this.convexConvex}get[y0.sphereConvex](){return this.sphereConvex}get[y0.planeConvex](){return this.planeConvex}get[y0.boxConvex](){return this.boxConvex}get[y0.sphereHeightfield](){return this.sphereHeightfield}get[y0.boxHeightfield](){return this.boxHeightfield}get[y0.convexHeightfield](){return this.convexHeightfield}get[y0.sphereParticle](){return this.sphereParticle}get[y0.planeParticle](){return this.planeParticle}get[y0.boxParticle](){return this.boxParticle}get[y0.convexParticle](){return this.convexParticle}get[y0.cylinderCylinder](){return this.convexConvex}get[y0.sphereCylinder](){return this.sphereConvex}get[y0.planeCylinder](){return this.planeConvex}get[y0.boxCylinder](){return this.boxConvex}get[y0.convexCylinder](){return this.convexConvex}get[y0.heightfieldCylinder](){return this.heightfieldCylinder}get[y0.particleCylinder](){return this.particleCylinder}get[y0.sphereTrimesh](){return this.sphereTrimesh}get[y0.planeTrimesh](){return this.planeTrimesh}constructor(J){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new jY,this.world=J,this.currentContactMaterial=J.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(J,Z,$,K,Q,W){let H;if(this.contactPointPool.length)H=this.contactPointPool.pop(),H.bi=J,H.bj=Z;else H=new AY(J,Z);H.enabled=J.collisionResponse&&Z.collisionResponse&&$.collisionResponse&&K.collisionResponse;let Y=this.currentContactMaterial;H.restitution=Y.restitution,H.setSpookParams(Y.contactEquationStiffness,Y.contactEquationRelaxation,this.world.dt);let X=$.material||J.material,U=K.material||Z.material;if(X&&U&&X.restitution>=0&&U.restitution>=0)H.restitution=X.restitution*U.restitution;return H.si=Q||$,H.sj=W||K,H}createFrictionEquationsFromContact(J,Z){let{bi:$,bj:K,si:Q,sj:W}=J,H=this.world,Y=this.currentContactMaterial,X=Y.friction,U=Q.material||$.material,G=W.material||K.material;if(U&&G&&U.friction>=0&&G.friction>=0)X=U.friction*G.friction;if(X>0){let E=X*(H.frictionGravity||H.gravity).length(),F=$.invMass+K.invMass;if(F>0)F=1/F;let N=this.frictionEquationPool,O=N.length?N.pop():new AK($,K,E*F),M=N.length?N.pop():new AK($,K,E*F);return O.bi=M.bi=$,O.bj=M.bj=K,O.minForce=M.minForce=-E*F,O.maxForce=M.maxForce=E*F,O.ri.copy(J.ri),O.rj.copy(J.rj),M.ri.copy(J.ri),M.rj.copy(J.rj),J.ni.tangents(O.t,M.t),O.setSpookParams(Y.frictionEquationStiffness,Y.frictionEquationRelaxation,H.dt),M.setSpookParams(Y.frictionEquationStiffness,Y.frictionEquationRelaxation,H.dt),O.enabled=M.enabled=J.enabled,Z.push(O,M),!0}return!1}createFrictionFromAverage(J){let Z=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(Z,this.frictionResult)||J===1)return;let $=this.frictionResult[this.frictionResult.length-2],K=this.frictionResult[this.frictionResult.length-1];S7.setZero(),M9.setZero(),L9.setZero();let Q=Z.bi;Z.bj;for(let H=0;H!==J;H++)if(Z=this.result[this.result.length-1-H],Z.bi!==Q)S7.vadd(Z.ni,S7),M9.vadd(Z.ri,M9),L9.vadd(Z.rj,L9);else S7.vsub(Z.ni,S7),M9.vadd(Z.rj,M9),L9.vadd(Z.ri,L9);let W=1/J;M9.scale(W,$.ri),L9.scale(W,$.rj),K.ri.copy($.ri),K.rj.copy($.rj),S7.normalize(),S7.tangents($.t,K.t)}getContacts(J,Z,$,K,Q,W,H){this.contactPointPool=Q,this.frictionEquationPool=H,this.result=K,this.frictionResult=W;let Y=uO,X=dO,U=mO,G=lO;for(let E=0,F=J.length;E!==F;E++){let N=J[E],O=Z[E],M=null;if(N.material&&O.material)M=$.getContactMaterial(N.material,O.material)||null;let R=N.type&x1.KINEMATIC&&O.type&x1.STATIC||N.type&x1.STATIC&&O.type&x1.KINEMATIC||N.type&x1.KINEMATIC&&O.type&x1.KINEMATIC;for(let D=0;D<N.shapes.length;D++){N.quaternion.mult(N.shapeOrientations[D],Y),N.quaternion.vmult(N.shapeOffsets[D],U),U.vadd(N.position,U);let z=N.shapes[D];for(let I=0;I<O.shapes.length;I++){O.quaternion.mult(O.shapeOrientations[I],X),O.quaternion.vmult(O.shapeOffsets[I],G),G.vadd(O.position,G);let L=O.shapes[I];if(!(z.collisionFilterMask&L.collisionFilterGroup&&L.collisionFilterMask&z.collisionFilterGroup))continue;if(U.distanceTo(G)>z.boundingSphereRadius+L.boundingSphereRadius)continue;let k=null;if(z.material&&L.material)k=$.getContactMaterial(z.material,L.material)||null;this.currentContactMaterial=k||M||$.defaultContactMaterial;let B=z.type|L.type,q=this[B];if(q){let V=!1;if(z.type<L.type)V=q.call(this,z,L,U,G,Y,X,N,O,z,L,R);else V=q.call(this,L,z,G,U,X,Y,O,N,z,L,R);if(V&&R)$.shapeOverlapKeeper.set(z.id,L.id),$.bodyOverlapKeeper.set(N.id,O.id)}}}}}sphereSphere(J,Z,$,K,Q,W,H,Y,X,U,G){if(G)return $.distanceSquared(K)<(J.radius+Z.radius)**2;let E=this.createContactEquation(H,Y,J,Z,X,U);K.vsub($,E.ni),E.ni.normalize(),E.ri.copy(E.ni),E.rj.copy(E.ni),E.ri.scale(J.radius,E.ri),E.rj.scale(-Z.radius,E.rj),E.ri.vadd($,E.ri),E.ri.vsub(H.position,E.ri),E.rj.vadd(K,E.rj),E.rj.vsub(Y.position,E.rj),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult)}spherePlane(J,Z,$,K,Q,W,H,Y,X,U,G){let E=this.createContactEquation(H,Y,J,Z,X,U);if(E.ni.set(0,0,1),W.vmult(E.ni,E.ni),E.ni.negate(E.ni),E.ni.normalize(),E.ni.scale(J.radius,E.ri),$.vsub(K,cJ),E.ni.scale(E.ni.dot(cJ),OY),cJ.vsub(OY,E.rj),-cJ.dot(E.ni)<=J.radius){if(G)return!0;let{ri:F,rj:N}=E;F.vadd($,F),F.vsub(H.position,F),N.vadd(K,N),N.vsub(Y.position,N),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult)}}boxBox(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,Z.convexPolyhedronRepresentation.material=Z.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,Z.convexPolyhedronRepresentation.collisionResponse=Z.collisionResponse,this.convexConvex(J.convexPolyhedronRepresentation,Z.convexPolyhedronRepresentation,$,K,Q,W,H,Y,J,Z,G)}sphereBox(J,Z,$,K,Q,W,H,Y,X,U,G){let E=this.v3pool,F=RR;$.vsub(K,nJ),Z.getSideNormals(F,W);let N=J.radius,O=!1,M=MR,R=LR,D=VR,z=null,I=0,L=0,k=0,B=null;for(let y=0,s=F.length;y!==s&&O===!1;y++){let h=NR;h.copy(F[y]);let n=h.length();h.normalize();let c=nJ.dot(h);if(c<n+N&&c>0){let i=DR,Z1=OR;i.copy(F[(y+1)%3]),Z1.copy(F[(y+2)%3]);let q1=i.length(),J1=Z1.length();i.normalize(),Z1.normalize();let X1=nJ.dot(i),P1=nJ.dot(Z1);if(X1<q1&&X1>-q1&&P1<J1&&P1>-J1){let L1=Math.abs(c-n-N);if(B===null||L1<B){if(B=L1,L=X1,k=P1,z=n,M.copy(h),R.copy(i),D.copy(Z1),I++,G)return!0}}}}if(I){O=!0;let y=this.createContactEquation(H,Y,J,Z,X,U);M.scale(-N,y.ri),y.ni.copy(M),y.ni.negate(y.ni),M.scale(z,M),R.scale(L,R),M.vadd(R,M),D.scale(k,D),M.vadd(D,y.rj),y.ri.vadd($,y.ri),y.ri.vsub(H.position,y.ri),y.rj.vadd(K,y.rj),y.rj.vsub(Y.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}let q=E.get(),V=qR;for(let y=0;y!==2&&!O;y++)for(let s=0;s!==2&&!O;s++)for(let h=0;h!==2&&!O;h++){if(q.set(0,0,0),y)q.vadd(F[0],q);else q.vsub(F[0],q);if(s)q.vadd(F[1],q);else q.vsub(F[1],q);if(h)q.vadd(F[2],q);else q.vsub(F[2],q);if(K.vadd(q,V),V.vsub($,V),V.lengthSquared()<N*N){if(G)return!0;O=!0;let n=this.createContactEquation(H,Y,J,Z,X,U);n.ri.copy(V),n.ri.normalize(),n.ni.copy(n.ri),n.ri.scale(N,n.ri),n.rj.copy(q),n.ri.vadd($,n.ri),n.ri.vsub(H.position,n.ri),n.rj.vadd(K,n.rj),n.rj.vsub(Y.position,n.rj),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}E.release(q),q=null;let A=E.get(),j=E.get(),S=E.get(),v=E.get(),f=E.get(),T=F.length;for(let y=0;y!==T&&!O;y++)for(let s=0;s!==T&&!O;s++)if(y%3!==s%3){F[s].cross(F[y],A),A.normalize(),F[y].vadd(F[s],j),S.copy($),S.vsub(j,S),S.vsub(K,S);let h=S.dot(A);A.scale(h,v);let n=0;while(n===y%3||n===s%3)n++;f.copy($),f.vsub(v,f),f.vsub(j,f),f.vsub(K,f);let c=Math.abs(h),i=f.length();if(c<F[n].length()&&i<N){if(G)return!0;O=!0;let Z1=this.createContactEquation(H,Y,J,Z,X,U);j.vadd(v,Z1.rj),Z1.rj.copy(Z1.rj),f.negate(Z1.ni),Z1.ni.normalize(),Z1.ri.copy(Z1.rj),Z1.ri.vadd(K,Z1.ri),Z1.ri.vsub($,Z1.ri),Z1.ri.normalize(),Z1.ri.scale(N,Z1.ri),Z1.ri.vadd($,Z1.ri),Z1.ri.vsub(H.position,Z1.ri),Z1.rj.vadd(K,Z1.rj),Z1.rj.vsub(Y.position,Z1.rj),this.result.push(Z1),this.createFrictionEquationsFromContact(Z1,this.frictionResult)}}E.release(A,j,S,v,f)}planeBox(J,Z,$,K,Q,W,H,Y,X,U,G){return Z.convexPolyhedronRepresentation.material=Z.material,Z.convexPolyhedronRepresentation.collisionResponse=Z.collisionResponse,Z.convexPolyhedronRepresentation.id=Z.id,this.planeConvex(J,Z.convexPolyhedronRepresentation,$,K,Q,W,H,Y,J,Z,G)}convexConvex(J,Z,$,K,Q,W,H,Y,X,U,G,E,F){let N=yR;if($.distanceTo(K)>J.boundingSphereRadius+Z.boundingSphereRadius)return;if(J.findSeparatingAxis(Z,$,Q,K,W,N,E,F)){let O=[],M=xR;J.clipAgainstHull($,Q,Z,K,W,N,-100,100,O);let R=0;for(let D=0;D!==O.length;D++){if(G)return!0;let z=this.createContactEquation(H,Y,J,Z,X,U),I=z.ri,L=z.rj;if(N.negate(z.ni),O[D].normal.negate(M),M.scale(O[D].depth,M),O[D].point.vadd(M,I),L.copy(O[D].point),I.vsub($,I),L.vsub(K,L),I.vadd($,I),I.vsub(H.position,I),L.vadd(K,L),L.vsub(Y.position,L),this.result.push(z),R++,!this.enableFrictionReduction)this.createFrictionEquationsFromContact(z,this.frictionResult)}if(this.enableFrictionReduction&&R)this.createFrictionFromAverage(R)}}sphereConvex(J,Z,$,K,Q,W,H,Y,X,U,G){let E=this.v3pool;$.vsub(K,zR);let{faceNormals:F,faces:N,vertices:O}=Z,M=J.radius,R=!1;for(let D=0;D!==O.length;D++){let z=O[D],I=CR;W.vmult(z,I),K.vadd(I,I);let L=kR;if(I.vsub($,L),L.lengthSquared()<M*M){if(G)return!0;R=!0;let k=this.createContactEquation(H,Y,J,Z,X,U);k.ri.copy(L),k.ri.normalize(),k.ni.copy(k.ri),k.ri.scale(M,k.ri),I.vsub(K,k.rj),k.ri.vadd($,k.ri),k.ri.vsub(H.position,k.ri),k.rj.vadd(K,k.rj),k.rj.vsub(Y.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult);return}}for(let D=0,z=N.length;D!==z&&R===!1;D++){let I=F[D],L=N[D],k=_R;W.vmult(I,k);let B=PR;W.vmult(O[L[0]],B),B.vadd(K,B);let q=AR;k.scale(-M,q),$.vadd(q,q);let V=TR;q.vsub(B,V);let A=V.dot(k),j=wR;if($.vsub(B,j),A<0&&j.dot(k)>0){let S=[];for(let v=0,f=L.length;v!==f;v++){let T=E.get();W.vmult(O[L[v]],T),K.vadd(T,T),S.push(T)}if(FR(S,k,$)){if(G)return!0;R=!0;let v=this.createContactEquation(H,Y,J,Z,X,U);k.scale(-M,v.ri),k.negate(v.ni);let f=E.get();k.scale(-A,f);let T=E.get();k.scale(-M,T),$.vsub(K,v.rj),v.rj.vadd(T,v.rj),v.rj.vadd(f,v.rj),v.rj.vadd(K,v.rj),v.rj.vsub(Y.position,v.rj),v.ri.vadd($,v.ri),v.ri.vsub(H.position,v.ri),E.release(f),E.release(T),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult);for(let y=0,s=S.length;y!==s;y++)E.release(S[y]);return}else for(let v=0;v!==L.length;v++){let f=E.get(),T=E.get();W.vmult(O[L[(v+1)%L.length]],f),W.vmult(O[L[(v+2)%L.length]],T),K.vadd(f,f),K.vadd(T,T);let y=IR;T.vsub(f,y);let s=BR;y.unit(s);let h=E.get(),n=E.get();$.vsub(f,n);let c=n.dot(s);s.scale(c,h),h.vadd(f,h);let i=E.get();if(h.vsub($,i),c>0&&c*c<y.lengthSquared()&&i.lengthSquared()<M*M){if(G)return!0;let Z1=this.createContactEquation(H,Y,J,Z,X,U);h.vsub(K,Z1.rj),h.vsub($,Z1.ni),Z1.ni.normalize(),Z1.ni.scale(M,Z1.ri),Z1.rj.vadd(K,Z1.rj),Z1.rj.vsub(Y.position,Z1.rj),Z1.ri.vadd($,Z1.ri),Z1.ri.vsub(H.position,Z1.ri),this.result.push(Z1),this.createFrictionEquationsFromContact(Z1,this.frictionResult);for(let q1=0,J1=S.length;q1!==J1;q1++)E.release(S[q1]);E.release(f),E.release(T),E.release(h),E.release(i),E.release(n);return}E.release(f),E.release(T),E.release(h),E.release(i),E.release(n)}for(let v=0,f=S.length;v!==f;v++)E.release(S[v])}}}planeConvex(J,Z,$,K,Q,W,H,Y,X,U,G){let E=SR,F=jR;F.set(0,0,1),Q.vmult(F,F);let N=0,O=fR;for(let M=0;M!==Z.vertices.length;M++)if(E.copy(Z.vertices[M]),W.vmult(E,E),K.vadd(E,E),E.vsub($,O),F.dot(O)<=0){if(G)return!0;let D=this.createContactEquation(H,Y,J,Z,X,U),z=vR;if(F.scale(F.dot(O),z),E.vsub(z,z),z.vsub($,D.ri),D.ni.copy(F),E.vsub(K,D.rj),D.ri.vadd($,D.ri),D.ri.vsub(H.position,D.ri),D.rj.vadd(K,D.rj),D.rj.vsub(Y.position,D.rj),this.result.push(D),N++,!this.enableFrictionReduction)this.createFrictionEquationsFromContact(D,this.frictionResult)}if(this.enableFrictionReduction&&N)this.createFrictionFromAverage(N)}boxConvex(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,this.convexConvex(J.convexPolyhedronRepresentation,Z,$,K,Q,W,H,Y,J,Z,G)}sphereHeightfield(J,Z,$,K,Q,W,H,Y,X,U,G){let E=Z.data,F=J.radius,N=Z.elementSize,O=iR,M=sR;k0.pointToLocalFrame(K,W,$,M);let R=Math.floor((M.x-F)/N)-1,D=Math.ceil((M.x+F)/N)+1,z=Math.floor((M.y-F)/N)-1,I=Math.ceil((M.y+F)/N)+1;if(D<0||I<0||R>E.length||z>E[0].length)return;if(R<0)R=0;if(D<0)D=0;if(z<0)z=0;if(I<0)I=0;if(R>=E.length)R=E.length-1;if(D>=E.length)D=E.length-1;if(I>=E[0].length)I=E[0].length-1;if(z>=E[0].length)z=E[0].length-1;let L=[];Z.getRectMinMax(R,z,D,I,L);let k=L[0],B=L[1];if(M.z-F>B||M.z+F<k)return;let q=this.result;for(let V=R;V<D;V++)for(let A=z;A<I;A++){let j=q.length,S=!1;if(Z.getConvexTrianglePillar(V,A,!1),k0.pointToWorldFrame(K,W,Z.pillarOffset,O),$.distanceTo(O)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)S=this.sphereConvex(J,Z.pillarConvex,$,O,Q,W,H,Y,J,Z,G);if(G&&S)return!0;if(Z.getConvexTrianglePillar(V,A,!0),k0.pointToWorldFrame(K,W,Z.pillarOffset,O),$.distanceTo(O)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)S=this.sphereConvex(J,Z.pillarConvex,$,O,Q,W,H,Y,J,Z,G);if(G&&S)return!0;if(q.length-j>2)return}}boxHeightfield(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,this.convexHeightfield(J.convexPolyhedronRepresentation,Z,$,K,Q,W,H,Y,J,Z,G)}convexHeightfield(J,Z,$,K,Q,W,H,Y,X,U,G){let{data:E,elementSize:F}=Z,N=J.boundingSphereRadius,O=cR,M=nR,R=dR;k0.pointToLocalFrame(K,W,$,R);let D=Math.floor((R.x-N)/F)-1,z=Math.ceil((R.x+N)/F)+1,I=Math.floor((R.y-N)/F)-1,L=Math.ceil((R.y+N)/F)+1;if(z<0||L<0||D>E.length||I>E[0].length)return;if(D<0)D=0;if(z<0)z=0;if(I<0)I=0;if(L<0)L=0;if(D>=E.length)D=E.length-1;if(z>=E.length)z=E.length-1;if(L>=E[0].length)L=E[0].length-1;if(I>=E[0].length)I=E[0].length-1;let k=[];Z.getRectMinMax(D,I,z,L,k);let B=k[0],q=k[1];if(R.z-N>q||R.z+N<B)return;for(let V=D;V<z;V++)for(let A=I;A<L;A++){let j=!1;if(Z.getConvexTrianglePillar(V,A,!1),k0.pointToWorldFrame(K,W,Z.pillarOffset,O),$.distanceTo(O)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)j=this.convexConvex(J,Z.pillarConvex,$,O,Q,W,H,Y,null,null,G,M,null);if(G&&j)return!0;if(Z.getConvexTrianglePillar(V,A,!0),k0.pointToWorldFrame(K,W,Z.pillarOffset,O),$.distanceTo(O)<Z.pillarConvex.boundingSphereRadius+J.boundingSphereRadius)j=this.convexConvex(J,Z.pillarConvex,$,O,Q,W,H,Y,null,null,G,M,null);if(G&&j)return!0}}sphereParticle(J,Z,$,K,Q,W,H,Y,X,U,G){let E=pR;if(E.set(0,0,1),K.vsub($,E),E.lengthSquared()<=J.radius*J.radius){if(G)return!0;let N=this.createContactEquation(Y,H,Z,J,X,U);E.normalize(),N.rj.copy(E),N.rj.scale(J.radius,N.rj),N.ni.copy(E),N.ni.negate(N.ni),N.ri.set(0,0,0),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}planeParticle(J,Z,$,K,Q,W,H,Y,X,U,G){let E=bR;E.set(0,0,1),H.quaternion.vmult(E,E);let F=hR;if(K.vsub(H.position,F),E.dot(F)<=0){if(G)return!0;let O=this.createContactEquation(Y,H,Z,J,X,U);O.ni.copy(E),O.ni.negate(O.ni),O.ri.set(0,0,0);let M=gR;E.scale(E.dot(K),M),K.vsub(M,M),O.rj.copy(M),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}boxParticle(J,Z,$,K,Q,W,H,Y,X,U,G){return J.convexPolyhedronRepresentation.material=J.material,J.convexPolyhedronRepresentation.collisionResponse=J.collisionResponse,this.convexParticle(J.convexPolyhedronRepresentation,Z,$,K,Q,W,H,Y,J,Z,G)}convexParticle(J,Z,$,K,Q,W,H,Y,X,U,G){let E=-1,F=lR,N=uR,O=null,M=mR;if(M.copy(K),M.vsub($,M),Q.conjugate(RY),RY.vmult(M,M),J.pointIsInside(M)){if(J.worldVerticesNeedsUpdate)J.computeWorldVertices($,Q);if(J.worldFaceNormalsNeedsUpdate)J.computeWorldFaceNormals(Q);for(let R=0,D=J.faces.length;R!==D;R++){let z=[J.worldVertices[J.faces[R][0]]],I=J.worldFaceNormals[R];K.vsub(z[0],qY);let L=-I.dot(qY);if(O===null||Math.abs(L)<Math.abs(O)){if(G)return!0;O=L,E=R,F.copy(I)}}if(E!==-1){let R=this.createContactEquation(Y,H,Z,J,X,U);F.scale(O,N),N.vadd(K,N),N.vsub($,N),R.rj.copy(N),F.negate(R.ni),R.ri.set(0,0,0);let{ri:D,rj:z}=R;D.vadd(K,D),D.vsub(Y.position,D),z.vadd($,z),z.vsub(H.position,z),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(J,Z,$,K,Q,W,H,Y,X,U,G){return this.convexHeightfield(Z,J,K,$,W,Q,Y,H,X,U,G)}particleCylinder(J,Z,$,K,Q,W,H,Y,X,U,G){return this.convexParticle(Z,J,K,$,W,Q,Y,H,X,U,G)}sphereTrimesh(J,Z,$,K,Q,W,H,Y,X,U,G){let E=tO,F=eO,N=JR,O=ZR,M=$R,R=KR,D=YR,z=rO,I=oO,L=XR;k0.pointToLocalFrame(K,W,$,M);let k=J.radius;D.lowerBound.set(M.x-k,M.y-k,M.z-k),D.upperBound.set(M.x+k,M.y+k,M.z+k),Z.getTrianglesInAABB(D,L);let B=aO,q=J.radius*J.radius;for(let v=0;v<L.length;v++)for(let f=0;f<3;f++)if(Z.getVertex(Z.indices[L[v]*3+f],B),B.vsub(M,I),I.lengthSquared()<=q){if(z.copy(B),k0.pointToWorldFrame(K,W,z,B),B.vsub($,I),G)return!0;let T=this.createContactEquation(H,Y,J,Z,X,U);T.ni.copy(I),T.ni.normalize(),T.ri.copy(T.ni),T.ri.scale(J.radius,T.ri),T.ri.vadd($,T.ri),T.ri.vsub(H.position,T.ri),T.rj.copy(B),T.rj.vsub(Y.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult)}for(let v=0;v<L.length;v++)for(let f=0;f<3;f++){Z.getVertex(Z.indices[L[v]*3+f],E),Z.getVertex(Z.indices[L[v]*3+(f+1)%3],F),F.vsub(E,N),M.vsub(F,R);let T=R.dot(N);M.vsub(E,R);let y=R.dot(N);if(y>0&&T<0){if(M.vsub(E,R),O.copy(N),O.normalize(),y=R.dot(O),O.scale(y,R),R.vadd(E,R),R.distanceTo(M)<J.radius){if(G)return!0;let h=this.createContactEquation(H,Y,J,Z,X,U);R.vsub(M,h.ni),h.ni.normalize(),h.ni.scale(J.radius,h.ri),h.ri.vadd($,h.ri),h.ri.vsub(H.position,h.ri),k0.pointToWorldFrame(K,W,R,R),R.vsub(Y.position,h.rj),k0.vectorToWorldFrame(W,h.ni,h.ni),k0.vectorToWorldFrame(W,h.ri,h.ri),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}}let V=QR,A=WR,j=HR,S=iO;for(let v=0,f=L.length;v!==f;v++){Z.getTriangleVertices(L[v],V,A,j),Z.getNormal(L[v],S),M.vsub(V,R);let T=R.dot(S);if(S.scale(T,R),M.vsub(R,R),T=R.distanceTo(M),s0.pointInTriangle(R,V,A,j)&&T<J.radius){if(G)return!0;let y=this.createContactEquation(H,Y,J,Z,X,U);R.vsub(M,y.ni),y.ni.normalize(),y.ni.scale(J.radius,y.ri),y.ri.vadd($,y.ri),y.ri.vsub(H.position,y.ri),k0.pointToWorldFrame(K,W,R,R),R.vsub(Y.position,y.rj),k0.vectorToWorldFrame(W,y.ni,y.ni),k0.vectorToWorldFrame(W,y.ri,y.ri),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}L.length=0}planeTrimesh(J,Z,$,K,Q,W,H,Y,X,U,G){let E=new _,F=cO;F.set(0,0,1),Q.vmult(F,F);for(let N=0;N<Z.vertices.length/3;N++){Z.getVertex(N,E);let O=new _;O.copy(E),k0.pointToWorldFrame(K,W,O,E);let M=nO;if(E.vsub($,M),F.dot(M)<=0){if(G)return!0;let D=this.createContactEquation(H,Y,J,Z,X,U);D.ni.copy(F);let z=sO;F.scale(M.dot(F),z),E.vsub(z,z),D.ri.copy(z),D.ri.vsub(H.position,D.ri),D.rj.copy(E),D.rj.vsub(Y.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}}}var S7=new _,M9=new _,L9=new _,mO=new _,lO=new _,uO=new i0,dO=new i0,cO=new _,nO=new _,sO=new _,iO=new _,oO=new _;new _;var aO=new _,rO=new _,tO=new _,eO=new _,JR=new _,ZR=new _,$R=new _,KR=new _,QR=new _,WR=new _,HR=new _,YR=new C6,XR=[],cJ=new _,OY=new _,UR=new _,GR=new _,ER=new _;function FR(J,Z,$){let K=null,Q=J.length;for(let W=0;W!==Q;W++){let H=J[W],Y=UR;J[(W+1)%Q].vsub(H,Y);let X=GR;Y.cross(Z,X);let U=ER;$.vsub(H,U);let G=X.dot(U);if(K===null||G>0&&K===!0||G<=0&&K===!1){if(K===null)K=G>0;continue}else return!1}return!0}var nJ=new _,NR=new _,DR=new _,OR=new _,RR=[new _,new _,new _,new _,new _,new _],qR=new _,MR=new _,LR=new _,VR=new _,zR=new _,IR=new _,BR=new _,kR=new _,CR=new _,_R=new _,PR=new _,AR=new _,TR=new _,wR=new _;new _;new _;var SR=new _,jR=new _,fR=new _,vR=new _,yR=new _,xR=new _,bR=new _,hR=new _,gR=new _,pR=new _,RY=new i0,mR=new _;new _;var lR=new _,qY=new _,uR=new _,dR=new _,cR=new _,nR=[0],sR=new _,iR=new _;class TK{constructor(){this.current=[],this.previous=[]}getKey(J,Z){if(Z<J){let $=Z;Z=J,J=$}return J<<16|Z}set(J,Z){let $=this.getKey(J,Z),K=this.current,Q=0;while($>K[Q])Q++;if($===K[Q])return;for(let W=K.length-1;W>=Q;W--)K[W+1]=K[W];K[Q]=$}tick(){let J=this.current;this.current=this.previous,this.previous=J,this.current.length=0}getDiff(J,Z){let $=this.current,K=this.previous,Q=$.length,W=K.length,H=0;for(let Y=0;Y<Q;Y++){let X=!1,U=$[Y];while(U>K[H])H++;if(X=U===K[H],!X)MY(J,U)}H=0;for(let Y=0;Y<W;Y++){let X=!1,U=K[Y];while(U>$[H])H++;if(X=$[H]===U,!X)MY(Z,U)}}}function MY(J,Z){J.push((Z&4294901760)>>16,Z&65535)}var kK=(J,Z)=>J<Z?`${J}-${Z}`:`${Z}-${J}`;class vY{constructor(){this.data={keys:[]}}get(J,Z){let $=kK(J,Z);return this.data[$]}set(J,Z,$){let K=kK(J,Z);if(!this.get(J,Z))this.data.keys.push(K);this.data[K]=$}delete(J,Z){let $=kK(J,Z),K=this.data.keys.indexOf($);if(K!==-1)this.data.keys.splice(K,1);delete this.data[$]}reset(){let J=this.data,Z=J.keys;while(Z.length>0){let $=Z.pop();delete J[$]}}}class bK extends wK{constructor(J){if(J===void 0)J={};super();if(this.dt=-1,this.allowSleep=!!J.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=J.quatNormalizeSkip!==void 0?J.quatNormalizeSkip:0,this.quatNormalizeFast=J.quatNormalizeFast!==void 0?J.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=0.016666666666666666,this.nextId=0,this.gravity=new _,J.gravity)this.gravity.copy(J.gravity);if(J.frictionGravity)this.frictionGravity=new _,this.frictionGravity.copy(J.frictionGravity);this.broadphase=J.broadphase!==void 0?J.broadphase:new VY,this.bodies=[],this.hasActiveBodies=!1,this.solver=J.solver!==void 0?J.solver:new wY,this.constraints=[],this.narrowphase=new fY(this),this.collisionMatrix=new _K,this.collisionMatrixPrevious=new _K,this.bodyOverlapKeeper=new TK,this.shapeOverlapKeeper=new TK,this.contactmaterials=[],this.contactMaterialTable=new vY,this.defaultMaterial=new v7("default"),this.defaultContactMaterial=new f7(this.defaultMaterial,this.defaultMaterial,{friction:0.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(J,Z){return this.contactMaterialTable.get(J.id,Z.id)}collisionMatrixTick(){let J=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=J,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(J){this.constraints.push(J)}removeConstraint(J){let Z=this.constraints.indexOf(J);if(Z!==-1)this.constraints.splice(Z,1)}rayTest(J,Z,$){if($ instanceof N5)this.raycastClosest(J,Z,{skipBackfaces:!0},$);else this.raycastAll(J,Z,{skipBackfaces:!0},$)}raycastAll(J,Z,$,K){if($===void 0)$={};return $.mode=s0.ALL,$.from=J,$.to=Z,$.callback=K,CK.intersectWorld(this,$)}raycastAny(J,Z,$,K){if($===void 0)$={};return $.mode=s0.ANY,$.from=J,$.to=Z,$.result=K,CK.intersectWorld(this,$)}raycastClosest(J,Z,$,K){if($===void 0)$={};return $.mode=s0.CLOSEST,$.from=J,$.to=Z,$.result=K,CK.intersectWorld(this,$)}addBody(J){if(this.bodies.includes(J))return;if(J.index=this.bodies.length,this.bodies.push(J),J.world=this,J.initPosition.copy(J.position),J.initVelocity.copy(J.velocity),J.timeLastSleepy=this.time,J instanceof x1)J.initAngularVelocity.copy(J.angularVelocity),J.initQuaternion.copy(J.quaternion);this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=J,this.idToBodyMap[J.id]=J,this.dispatchEvent(this.addBodyEvent)}removeBody(J){J.world=null;let Z=this.bodies.length-1,$=this.bodies,K=$.indexOf(J);if(K!==-1){$.splice(K,1);for(let Q=0;Q!==$.length;Q++)$[Q].index=Q;this.collisionMatrix.setNumObjects(Z),this.removeBodyEvent.body=J,delete this.idToBodyMap[J.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(J){return this.idToBodyMap[J]}getShapeById(J){let Z=this.bodies;for(let $=0;$<Z.length;$++){let K=Z[$].shapes;for(let Q=0;Q<K.length;Q++){let W=K[Q];if(W.id===J)return W}}return null}addContactMaterial(J){this.contactmaterials.push(J),this.contactMaterialTable.set(J.materials[0].id,J.materials[1].id,J)}removeContactMaterial(J){let Z=this.contactmaterials.indexOf(J);if(Z===-1)return;this.contactmaterials.splice(Z,1),this.contactMaterialTable.delete(J.materials[0].id,J.materials[1].id)}fixedStep(J,Z){if(J===void 0)J=0.016666666666666666;if(Z===void 0)Z=10;let $=J6.now()/1000;if(!this.lastCallTime)this.step(J,void 0,Z);else{let K=$-this.lastCallTime;this.step(J,K,Z)}this.lastCallTime=$}step(J,Z,$){if($===void 0)$=10;if(Z===void 0)this.internalStep(J),this.time+=J;else{this.accumulator+=Z;let K=J6.now(),Q=0;while(this.accumulator>=J&&Q<$)if(this.internalStep(J),this.accumulator-=J,Q++,J6.now()-K>J*1000)break;this.accumulator=this.accumulator%J;let W=this.accumulator/J;for(let H=0;H!==this.bodies.length;H++){let Y=this.bodies[H];Y.previousPosition.lerp(Y.position,W,Y.interpolatedPosition),Y.previousQuaternion.slerp(Y.quaternion,W,Y.interpolatedQuaternion),Y.previousQuaternion.normalize()}this.time+=Z}}internalStep(J){this.dt=J;let Z=this.contacts,$=eR,K=Jq,Q=this.bodies.length,W=this.bodies,H=this.solver,Y=this.gravity,X=this.doProfiling,U=this.profile,G=x1.DYNAMIC,E=-1/0,F=this.constraints,N=tR;Y.length();let{x:O,y:M,z:R}=Y,D=0;if(X)E=J6.now();for(D=0;D!==Q;D++){let v=W[D];if(v.type===G){let{force:f,mass:T}=v;f.x+=T*O,f.y+=T*M,f.z+=T*R}}for(let v=0,f=this.subsystems.length;v!==f;v++)this.subsystems[v].update();if(X)E=J6.now();if($.length=0,K.length=0,this.broadphase.collisionPairs(this,$,K),X)U.broadphase=J6.now()-E;let z=F.length;for(D=0;D!==z;D++){let v=F[D];if(!v.collideConnected){for(let f=$.length-1;f>=0;f-=1)if(v.bodyA===$[f]&&v.bodyB===K[f]||v.bodyB===$[f]&&v.bodyA===K[f])$.splice(f,1),K.splice(f,1)}}if(this.collisionMatrixTick(),X)E=J6.now();let I=rR,L=Z.length;for(D=0;D!==L;D++)I.push(Z[D]);Z.length=0;let k=this.frictionEquations.length;for(D=0;D!==k;D++)N.push(this.frictionEquations[D]);if(this.frictionEquations.length=0,this.narrowphase.getContacts($,K,this,Z,I,this.frictionEquations,N),X)U.narrowphase=J6.now()-E;if(X)E=J6.now();for(D=0;D<this.frictionEquations.length;D++)H.addEquation(this.frictionEquations[D]);let B=Z.length;for(let v=0;v!==B;v++){let f=Z[v],T=f.bi,y=f.bj,s=f.si,h=f.sj,n;if(T.material&&y.material)n=this.getContactMaterial(T.material,y.material)||this.defaultContactMaterial;else n=this.defaultContactMaterial;if(n.friction,T.material&&y.material){if(T.material.friction>=0&&y.material.friction>=0)T.material.friction*y.material.friction;if(T.material.restitution>=0&&y.material.restitution>=0)f.restitution=T.material.restitution*y.material.restitution}if(H.addEquation(f),T.allowSleep&&T.type===x1.DYNAMIC&&T.sleepState===x1.SLEEPING&&y.sleepState===x1.AWAKE&&y.type!==x1.STATIC){let c=y.velocity.lengthSquared()+y.angularVelocity.lengthSquared(),i=y.sleepSpeedLimit**2;if(c>=i*2)T.wakeUpAfterNarrowphase=!0}if(y.allowSleep&&y.type===x1.DYNAMIC&&y.sleepState===x1.SLEEPING&&T.sleepState===x1.AWAKE&&T.type!==x1.STATIC){let c=T.velocity.lengthSquared()+T.angularVelocity.lengthSquared(),i=T.sleepSpeedLimit**2;if(c>=i*2)y.wakeUpAfterNarrowphase=!0}if(this.collisionMatrix.set(T,y,!0),!this.collisionMatrixPrevious.get(T,y))G5.body=y,G5.contact=f,T.dispatchEvent(G5),G5.body=T,y.dispatchEvent(G5);this.bodyOverlapKeeper.set(T.id,y.id),this.shapeOverlapKeeper.set(s.id,h.id)}if(this.emitContactEvents(),X)U.makeContactConstraints=J6.now()-E,E=J6.now();for(D=0;D!==Q;D++){let v=W[D];if(v.wakeUpAfterNarrowphase)v.wakeUp(),v.wakeUpAfterNarrowphase=!1}z=F.length;for(D=0;D!==z;D++){let v=F[D];v.update();for(let f=0,T=v.equations.length;f!==T;f++){let y=v.equations[f];H.addEquation(y)}}if(H.solve(J,this),X)U.solve=J6.now()-E;H.removeAllEquations();let q=Math.pow;for(D=0;D!==Q;D++){let v=W[D];if(v.type&G){let f=q(1-v.linearDamping,J),T=v.velocity;T.scale(f,T);let y=v.angularVelocity;if(y){let s=q(1-v.angularDamping,J);y.scale(s,y)}}}if(this.dispatchEvent(aR),X)E=J6.now();let A=this.stepnumber%(this.quatNormalizeSkip+1)===0,j=this.quatNormalizeFast;for(D=0;D!==Q;D++)W[D].integrate(J,A,j);if(this.clearForces(),this.broadphase.dirty=!0,X)U.integrate=J6.now()-E;this.stepnumber+=1,this.dispatchEvent(oR);let S=!0;if(this.allowSleep){S=!1;for(D=0;D!==Q;D++){let v=W[D];if(v.sleepTick(this.time),v.sleepState!==x1.SLEEPING)S=!0}}this.hasActiveBodies=S}emitContactEvents(){let J=this.hasAnyEventListener("beginContact"),Z=this.hasAnyEventListener("endContact");if(J||Z)this.bodyOverlapKeeper.getDiff(v8,y8);if(J){for(let Q=0,W=v8.length;Q<W;Q+=2)E5.bodyA=this.getBodyById(v8[Q]),E5.bodyB=this.getBodyById(v8[Q+1]),this.dispatchEvent(E5);E5.bodyA=E5.bodyB=null}if(Z){for(let Q=0,W=y8.length;Q<W;Q+=2)F5.bodyA=this.getBodyById(y8[Q]),F5.bodyB=this.getBodyById(y8[Q+1]),this.dispatchEvent(F5);F5.bodyA=F5.bodyB=null}v8.length=y8.length=0;let $=this.hasAnyEventListener("beginShapeContact"),K=this.hasAnyEventListener("endShapeContact");if($||K)this.shapeOverlapKeeper.getDiff(v8,y8);if($){for(let Q=0,W=v8.length;Q<W;Q+=2){let H=this.getShapeById(v8[Q]),Y=this.getShapeById(v8[Q+1]);if(x8.shapeA=H,x8.shapeB=Y,H)x8.bodyA=H.body;if(Y)x8.bodyB=Y.body;this.dispatchEvent(x8)}x8.bodyA=x8.bodyB=x8.shapeA=x8.shapeB=null}if(K){for(let Q=0,W=y8.length;Q<W;Q+=2){let H=this.getShapeById(y8[Q]),Y=this.getShapeById(y8[Q+1]);if(b8.shapeA=H,b8.shapeB=Y,H)b8.bodyA=H.body;if(Y)b8.bodyB=Y.body;this.dispatchEvent(b8)}b8.bodyA=b8.bodyB=b8.shapeA=b8.shapeB=null}}clearForces(){let J=this.bodies,Z=J.length;for(let $=0;$!==Z;$++){let K=J[$];K.force,K.torque,K.force.set(0,0,0),K.torque.set(0,0,0)}}}new C6;var CK=new s0,J6=globalThis.performance||{};if(!J6.now){let J=Date.now();if(J6.timing&&J6.timing.navigationStart)J=J6.timing.navigationStart;J6.now=()=>Date.now()-J}new _;var oR={type:"postStep"},aR={type:"preStep"},G5={type:x1.COLLIDE_EVENT_NAME,body:null,contact:null},rR=[],tR=[],eR=[],Jq=[],v8=[],y8=[],E5={type:"beginContact",bodyA:null,bodyB:null},F5={type:"endContact",bodyA:null,bodyB:null},x8={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},b8={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var O5={logos:{vrcmods:'<defs><path id="k" d="M149 38c19 0 33 12 38 28 3 10 4 20 7 28 12-2 20 1 25 8 5 6 7 12 8 19l-15 3c-2-6-6-9-11-8 3 18-2 38-14 52H91c-11-12-15-32-11-56 1-8-1-11-3-12-3 3-5 7-6 11l-13-5c3-12 12-22 25-23 9-1 14-7 19-17 6-18 26-28 47-28Z"/></defs><g class="fill" fill="var(--teal)"><use href="#k"/><rect x="60" y="163" width="160" height="46" rx="11"/></g><use href="#k" fill="var(--line)"/><path class="white thin" d="M211 122c-3 4-4 10-2 15 2 5 6 3 7 1l3 12c1 4 6 3 6-1v-11c5-1 7-10 3-17ZM58 105c-6 3-9 8-8 13l-5 10c-1 4 4 5 6 2l5-6c5 2 12-4 15-13Z"/><ellipse class="white thin" cx="111" cy="66" rx="9" ry="10"/><ellipse class="white thin" cx="149" cy="69" rx="11" ry="11"/><path class="white thin" d="M94 76c6-6 14 0 22 0 6-6 14-2 20 3 10 5 20 1 27 3-1 10-13 18-29 19-16-1-30-11-40-25Z"/><path class="on thin" d="M95 77c13 7 21 12 35 13 14 1 24-2 32-7"/><circle class="dot" cx="108" cy="65" r="5"/><circle class="dot" cx="146" cy="70" r="6"/><circle class="dot" cx="121" cy="79" r="1.5"/><circle class="dot" cx="129" cy="80" r="1.5"/><path fill="#fff" d="M71 164c46-2 92-1 138 0 8 0 11 4 11 11 1 8 1 16 0 23 0 8-4 11-11 11-46 1-92 1-138 0-8 0-11-4-11-11-1-8-1-16 0-23 0-7 4-11 11-11Z"/><path fill="#20242b" stroke="none" d="M133 168c25-1 50-1 74 0 6 0 9 3 9 8v21c0 5-3 8-9 8-24 1-49 1-74 0-5 0-8-3-8-8v-21c0-5 3-8 8-8Z"/><text x="94" y="195" font-size="24" fill="#20242b">VRC</text><text x="170" y="195" font-size="24" fill="#fff">MODS</text>',crateyard:'<defs><path id="j" d="M75 136c-1-32 23-52 49-58 10-3 14-12 16-24 2 12 7 21 17 24 27 6 50 26 49 58ZM139 53c-7-13-25-17-38-13 5 14 23 20 38 13ZM141 53c5-15 25-23 41-18-4 15-24 25-41 18Z"/></defs><use href="#j" fill="#fff" stroke="none"/><use href="#j" class="fill" fill="var(--jelly)"/><path d="M75 136c-1-32 23-52 49-58 10-3 14-12 16-24 2 12 7 21 17 24 27 6 50 26 49 58M139 53c-7-13-25-17-38-13 5 14 23 20 38 13ZM141 53c5-15 25-23 41-18-4 15-24 25-41 18Z"/><path stroke="#fff" d="M89 112c3-8 8-13 15-17"/><ellipse class="dot" cx="117" cy="110" rx="7" ry="9"/><ellipse class="dot" cx="163" cy="110" rx="7" ry="9"/><circle cx="120" cy="106" r="2.5" fill="#fff" stroke="none"/><circle cx="166" cy="106" r="2.5" fill="#fff" stroke="none"/><path class="on" d="M132 121c4 6 13 6 17 0"/><path fill="#fff" stroke="none" d="M63 137c52-2 103-2 154-1l-1 73H64Z"/><path class="fill" fill="var(--wood)" d="M63 137c52-2 103-2 154-1l-1 68H64Z"/><path d="M63 137c52-2 103-2 154-1 1 24 0 49-1 73-51 1-101 1-152 0-1-24-2-48-1-72ZM86 137c1 24 0 48 0 72M194 137c-1 24 0 48 0 72M87 173c36-2 71 0 106-1"/><path fill="var(--jelly)" d="M103 137v16c0 9 15 9 15 0v-16M162 137v10c0 8 13 8 13 0v-10"/><path d="M74 148h1M74 197h1M205 148h1M205 197h1"/><text x="140" y="196" font-size="15" fill="var(--line)">CRATEYARD</text>',sbox:'<defs><path id="t" d="M71 120c33-1 46-16 49-38 1-8 0-16 0-24 0-20 11-32 31-32 19 0 30 10 30 30 1 16 0 32-1 46 10-1 21 0 29 5 10 7 11 23 3 31 9 6 9 20-1 26 4 7 3 17-7 23 2 8-1 17-9 20-15 4-33 2-43-1-10 2-22 0-32-4-14-6-28-7-45-3-15-23-15-59-4-79Z"/></defs><use href="#t" fill="#fff" stroke="none"/><use href="#t" class="fill" fill="var(--skin)"/><path d="M180 117c1-19 2-41 1-61 0-20-11-30-30-30-20 0-31 12-31 32 0 8 1 16 0 24-3 22-16 37-49 38-11 20-11 56 4 79 17-4 31-3 45 3 10 4 21 6 32 4"/><path fill="var(--skin)" d="M120 64c-9-2-11 5-8 11 2 6 6 7 8 7M182 65c6 0 5 14-1 17"/><path d="M116 166c12-2 21-8 28-17"/><path d="M180 102c10-1 21 0 29 5 10 7 11 26-1 31-12 4-38 10-55 7-8-3-9-15-1-22 8-6 24-3 28-5 4-2 7-5 12-6M153 145c-10 3-11 18-2 21 19 5 47 4 59-2 11-6 11-21 0-27M151 166c-9 4-9 18-1 21 18 5 44 4 55-1 10-5 10-16 5-22M151 187c-7 4-7 15 0 18 13 5 33 5 44 2 9-4 11-13 9-20"/><path class="thin" d="M152 129c4-2 8-2 11-1 1 4 1 7 0 10-4 1-8 1-11 0-1-3-1-6 0-9ZM151 151c4-1 7-1 10 0 1 3 1 7 0 10-3 1-7 1-10 0-1-3-1-7 0-10ZM151 172c3-1 6-1 9 0 1 3 1 6 0 9-3 1-6 1-9 0-1-3-1-6 0-9ZM152 192c3-1 5-1 7 0 1 3 1 5 0 8-2 1-5 1-7 0-1-3-1-5 0-8Z"/><path class="white thin" d="M133 65c0 11 16 11 16 0ZM163.5 65c0 11 13 11 13 0Z"/><circle class="dot" cx="142" cy="68" r="3"/><circle class="dot" cx="170" cy="68" r="3"/><path class="thin" d="M133 65c0-10 16-10 16 0ZM163.5 65c0-10 13-10 13 0ZM154 74c2 4 7 4 9 0M140 80c9 9 26 9 35 0M152 95c4 2 8 2 12 0"/>',buglab:'<defs><path id="b" d="M102 46c14-4 26-15 45-15 23 0 38 13 41 31 10 0 14 8 10 16-3 8-8 12-13 17-13 10-45 13-63 8-14-3-25-9-30-17-10-4-12-14-8-22 1-8 2-14 4-18 4-4 10-3 14 0Z"/><g id="f"><use href="#b" fill="#fff" stroke="none"/><use href="#b" class="fill" fill="var(--frog)"/><use href="#b"/><path class="thin" d="M87 82c13 6 32 6 45-3M133 88c14-3 27 0 26 7-2 6-17 6-33 3M188 62c-13 4-21 16-19 28 2 5 7 4 11 0M190 73c-6 3-10 9-12 15M158 105l15-8M170 105l12-9M107 57c4-6 14-8 21-2"/><ellipse class="white thin" cx="119" cy="67" rx="9" ry="8.5"/><ellipse class="dot" cx="119" cy="67" rx="5" ry="4"/><ellipse class="white thin" cx="87" cy="56" rx="3.5" ry="6"/><circle class="dot" cx="86" cy="57" r="2"/><circle cx="94" cy="73" r="1.5" fill="var(--line)" stroke="none"/></g></defs><use href="#f" y="104"/><use href="#f" y="53"/><use href="#f" y="2"/>'},poster:`<path fill="#e8762c" d="M6 6C80 3 160 4 234 7 236 116 235 226 233 334 156 337 82 336 7 333 4 224 5 114 6 6Z"/>
    <path fill="#b9481d" stroke="none" d="M9 9H120V331H10C7 224 8 116 9 9Z"/>
    <path fill="#ffb84a" fill-opacity=".35" stroke="none" d="M120 60L231 20V90L120 96ZM120 120L231 130V210L120 170Z"/>
    <path stroke-width="17" d="M202 232L186 72C184 54 200 46 212 56"/><path stroke="#d8372e" stroke-width="9" d="M202 232L186 72C184 54 200 46 212 56"/>
    <path fill="#f58a2c" d="M34 292C34 240 66 214 118 214S206 240 208 292Z"/><path fill="#5b6270" d="M78 222C92 246 148 246 164 222L172 236C152 264 90 264 68 236Z"/><path stroke-width="4" d="M62 292V262M180 292V262"/>
    <circle cx="120" cy="274" r="13" fill="var(--line)" stroke="#ffd34d" stroke-width="3"/><path stroke="#ffd34d" stroke-width="3.5" d="M114 267C118 266 119 268 120 271L126 281M120 272L114 281"/>
    <g transform="translate(4 62) scale(.79)" stroke-width="6"><defs><clipPath id="pch"><path d="M76 74C70 52 68 32 72 16C90 22 108 34 120 46C138 41 156 40 174 44C190 26 210 12 232 8C240 30 242 56 238 80C250 96 256 114 255 130L267 137L254 144L263 156L246 160C232 184 196 199 150 199C104 199 66 186 52 162L38 161L47 149L34 141L48 133C48 110 58 90 76 74Z"/></clipPath><clipPath id="pel"><ellipse cx="91" cy="121" rx="18" ry="21"/></clipPath><clipPath id="per"><ellipse cx="164" cy="119" rx="22" ry="23"/></clipPath></defs><g><path fill="#f79a3e" stroke="none" d="M76 74C70 52 68 32 72 16C90 22 108 34 120 46C138 41 156 40 174 44C190 26 210 12 232 8C240 30 242 56 238 80C250 96 256 114 255 130L267 137L254 144L263 156L246 160C232 184 196 199 150 199C104 199 66 186 52 162L38 161L47 149L34 141L48 133C48 110 58 90 76 74Z"/><g clip-path="url(#pch)" stroke="none"><path fill="#e37f24" d="M262 90C258 150 220 186 130 184C90 184 60 172 44 150L40 210H270Z"/><path fill="#ffb562" d="M84 78C104 58 128 52 150 52C130 60 104 74 92 94Z"/><path fill="#f59c97" d="M82 32C94 38 103 45 110 53C98 58 90 66 86 74C81 60 80 46 82 32ZM222 24C228 44 230 62 227 82C216 66 204 56 188 50C198 38 209 30 222 24Z"/><path stroke="#fff3e2" stroke-width="4" d="M90 72C94 64 98 58 104 54M96 74C98 68 102 63 107 60M222 78C216 66 208 58 198 52M212 72C207 65 202 60 194 56"/><path stroke="#cf6417" stroke-width="8" d="M106 56C108 66 110 74 110 82M134 46C133 58 133 68 134 80M162 47C160 58 158 68 158 78M262 104C248 104 238 107 230 112M264 124C250 122 240 124 232 128M40 112C50 112 56 114 62 118"/><path fill="#fff3e2" d="M122 134C108 132 92 144 80 152C62 166 84 204 130 204C178 204 196 176 180 158C168 144 142 134 122 134Z"/><path fill="#a3560a" fill-opacity=".2" d="M60 176C100 194 160 194 214 168V210H60Z"/></g><path d="M76 74C70 52 68 32 72 16C90 22 108 34 120 46C138 41 156 40 174 44C190 26 210 12 232 8C240 30 242 56 238 80C250 96 256 114 255 130L267 137L254 144L263 156L246 160C232 184 196 199 150 199C104 199 66 186 52 162L38 161L47 149L34 141L48 133C48 110 58 90 76 74Z"/><g stroke-width="4"><ellipse cx="91" cy="121" rx="18" ry="21" fill="#7ee05a"/><ellipse cx="164" cy="119" rx="22" ry="23" fill="#7ee05a"/></g><g clip-path="url(#pel)" stroke="none"><path fill="#3fae45" d="M70 98H112V118C100 108 84 108 70 118Z"/><g><ellipse cx="91" cy="122" rx="9.5" ry="14" fill="#15171b"/><circle cx="87" cy="115" r="4.5" fill="#fff"/><circle cx="95" cy="129" r="2" fill="#fff"/></g></g><g clip-path="url(#per)" stroke="none"><path fill="#3fae45" d="M140 94H188V116C174 104 154 104 140 116Z"/><g><ellipse cx="164" cy="120" rx="12" ry="16" fill="#15171b"/><circle cx="159" cy="112" r="5.5" fill="#fff"/><circle cx="169" cy="128" r="2.5" fill="#fff"/></g></g><path d="M73 116C76 102 84 98 93 99C101 100 107 106 109 114M142 114C145 101 154 95 165 95C176 95 184 102 187 114M187 114L194 108M73 116L67 111"/><path fill="#f0827f" stroke-width="3.5" d="M112 144C119 141 128 141 135 144C134 151 128 156 124 156C119 156 113 151 112 144Z"/><path stroke-width="4" d="M124 157V163C120 173 106 174 101 165M124 163C129 174 144 174 149 165"/></g>
      <path fill="#7a4420" stroke-width="4" d="M106 172C112 180 138 180 144 172C146 188 136 204 125 206C114 204 104 188 106 172Z"/><path stroke-width="4" d="M116 170C121 174 129 174 134 170"/>
      <path fill="#fff" fill-opacity=".18" stroke-width="9" d="M66 98H114L112 142H70ZM138 94H192L190 140H142Z"/><path stroke-width="8" d="M114 114C122 108 130 108 138 112M192 108L240 102M66 110L54 108"/><path stroke="#fff" stroke-width="4" d="M76 108L86 104M150 106L162 101"/></g>
    <g fill="#fff8e6" stroke="none" font-weight="800"><text x="108" y="52" font-size="30" textLength="172">NINE LIVES</text><text x="210" y="38" font-size="20">2</text><text x="120" y="308" font-size="11.5" textLength="188">The right cat in the wrong place</text><text x="120" y="324" font-size="9" fill="#ffd9a8">RATED M FOR MEOW</text></g>
    <path stroke-width="3" fill="#fffd" d="M-14 14L22 -10 30 4-6 26ZM218-8L254 14 246 28 210 6Z"/>`};var U6='"Shantell Sans", sans-serif',h8=[{id:"vrcmods",url:"https://vrcmods.com",name:"vrcmods.com",title:"VRCMods",text:"Thousands of free VRChat avatars, models and Unity assets.",dark:"#04110f",light:"#4dd0c4",loading:["Waking up avatars","Counting polygons","Asking for the way","Compiling shaders"]},{id:"crateyard",url:"https://crateyard.com",name:"crateyard.com",title:"Crateyard",text:"Make VRChat avatars and 3D assets right in your browser.",dark:"#150d16",light:"#ffb454",loading:["Watering the sprout","Opening crates","Rigging the jelly","Sanding splinters"]},{id:"sbox",url:"https://sbox.cool",name:"sbox.cool",title:"sbox.cool",text:"Free model, material and terrain tools for s&box developers.",dark:"#0b0615",light:"#a855f7",loading:["Raising mountains","Flexing the thumb","Importing models","Baking materials"]},{id:"buglab",url:"https://buglabgames.com",name:"buglabgames.com",title:"BugLab Games",text:"Free, quirky games for s&box. Making games, not bugs.",dark:"#0c2413",light:"#58c66b",loading:["Stacking frogs","Hiding bugs","Labelling jars","Ribbiting"]}];function Z6(J,Z,$){let K=document.createElement("canvas");return K.width=J,K.height=Z,$?.(K.getContext("2d"),J,Z),K}function l0(J){let Z=new VJ(J);return Z.colorSpace=NJ,Z.anisotropy=8,Z}var $q=`svg{--line:#14161b;--teal:#3fd6c0;--jelly:#46dba2;--wood:#d98d45;--skin:#e29a66;--frog:#63b857;fill:none;stroke:var(--line);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.logo .fill{stroke:none;transform:translate(5px,4px)}.dot{fill:var(--line);stroke:none}.white{fill:#fff}.thin{stroke-width:2.5}`,yY="";async function xY(){let[J]=await Promise.all([fetch("/shantell-sans.woff2").then(($)=>$.blob()),document.fonts.load(`800 40px ${U6}`)]);yY=`@font-face{font-family:S;src:url(${await new Promise(($)=>{let K=new FileReader;K.onload=()=>$(K.result),K.readAsDataURL(J)})});font-weight:400 800}`}async function R5(J,Z,$,K){let Q=new Image;return Q.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${J}" width="${Z}" height="${$}"><style>${yY}text{font-family:S;font-weight:800;stroke:none;text-anchor:middle}${$q}</style>${K}</svg>`),await Q.decode(),Z6(Z,$,(W)=>W.drawImage(Q,0,0,Z,$))}var r6=(J,Z)=>Array.from({length:J},($,K)=>Z(K)).join(""),f0=(J,Z,$=1)=>(Math.sin(J*127.1+$*311.7)*43758.5453%1+1)%1*Z,y7=(J,Z,$,K,Q)=>`<radialGradient id="${J}" gradientUnits="userSpaceOnUse" cx="${$}" cy="${K}" r="${Q}"><stop offset="0" stop-color="${Z}"/><stop offset="1" stop-color="${Z}" stop-opacity="0"/></radialGradient>`,g6=(J,...Z)=>`<linearGradient id="${J}" x2="0" y2="1">${Z.map(([$,K])=>`<stop offset="${$}" stop-color="${K}"/>`).join("")}</linearGradient>`,Kq={vrcmods:`<defs>${g6("bg",[0,"#020807"],[0.6,"#07302c"],[1,"#0b5a50"])}${y7("g","#4dd0c4",310,300,270)}${g6("tt",[0,"#ffffff"],[0.5,"#c9fff6"],[0.52,"#3fc9b7"],[1,"#0d7f73"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><g fill="#d8fff8" stroke="none">${r6(90,(J)=>`<circle cx="${f0(J,620)}" cy="${f0(J,340,2)}" r="${0.6+f0(J,2.2,3)}" opacity="${0.3+f0(J,0.7,4)}"/>`)}</g>
    <g stroke="#4dd0c4" stroke-width="2.5" opacity=".75">${r6(17,(J)=>`<path d="M310 372L${-660+J*121} 570"/>`)}${r6(8,(J)=>`<path d="M0 ${376+J*J*3.7}H620"/>`)}</g>
    <path fill="url(#g)" opacity=".8" stroke="none" d="M0 0H620V560H0Z"/>`,crateyard:`<defs>${g6("bg",[0,"#0d0a12"],[1,"#1c1220"])}${y7("a","#c47d12",110,420,330)}${y7("b","#12937f",330,330,330)}${y7("c","#9c1f66",560,420,300)}${g6("tt",[0,"#fff7dc"],[0.5,"#ffd27a"],[0.52,"#f39a2d"],[1,"#b35410"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#a)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#b)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#c)" stroke="none" d="M0 0H620V560H0Z"/>
    <g stroke="#fff" stroke-width="1.5" opacity=".09">${r6(16,(J)=>`<path d="M${J*42} 0V560M0 ${J*42}H620"/>`)}</g>
    ${[[48,408,96,9],[482,420,104,-8],[92,330,64,-12],[508,336,62,14]].map(([J,Z,$,K])=>`<g transform="translate(${J} ${Z}) rotate(${K})" stroke-width="5"><path fill="#8a5426" d="M0 0H${$}V${$}H0Z"/><path fill="#b87738" d="M9 9H${$-9}V${$-9}H9Z"/><path d="M9 ${$-9}L${$-9} 9M9 ${$/3}H${$-9}M9 ${$*0.67}H${$-9}"/></g>`).join("")}
    <g fill="#ffe9b0" stroke="none">${r6(36,(J)=>`<circle cx="${f0(J,620,5)}" cy="${120+f0(J,330,6)}" r="${1+f0(J,3,7)}" opacity="${0.25+f0(J,0.6,8)}"/>`)}</g>`,sbox:`<defs>${g6("bg",[0,"#08040f"],[0.55,"#2d0f52"],[1,"#7c2fd0"])}${y7("g","#d8b4fe",310,260,240)}${g6("m",[0,"#c99cff"],[1,"#2b0f4d"])}${g6("tt",[0,"#ffffff"],[0.5,"#ead5ff"],[0.52,"#a855f7"],[1,"#5b18a8"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><circle cx="310" cy="250" r="150" fill="#f3e2ff" stroke="none" opacity=".16"/><path fill="url(#g)" opacity=".7" stroke="none" d="M0 0H620V560H0Z"/>
    <path fill="url(#m)" stroke="#1a0833" stroke-width="4" d="M-10 470L60 330 96 372 160 262 222 366 262 330 330 420 400 318 446 372 512 268 572 356 630 312V570H-10Z"/>
    <g stroke="#ecd9ff" stroke-width="1.8" opacity=".55">${r6(12,(J)=>`<path d="M-10 ${400+J*15}Q155 ${360+J*17} 310 ${400+J*15}T630 ${400+J*15}"/>`)}${r6(20,(J)=>`<path d="M${310+(J-9.5)*34} 400L${310+(J-9.5)*92} 570"/>`)}</g>
    <path fill="#fff" fill-opacity=".85" stroke="none" d="M160 262L180 296 164 290 152 300 142 292ZM512 268L532 304 516 296 504 306 492 298Z"/>`,buglab:`<defs>${g6("bg",[0,"#f8fbf4"],[1,"#d6ead0"])}${g6("tt",[0,"#5fc56d"],[0.5,"#3c9a4c"],[0.52,"#23713a"],[1,"#0f4423"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><g stroke="#7ab883" stroke-width="1.5" opacity=".5">${r6(26,(J)=>`<path d="M${J*25} 0V560M0 ${J*25}H620"/>`)}</g><g stroke="#3f8f50" stroke-width="2" opacity=".5">${r6(7,(J)=>`<path d="M${J*100} 0V560M0 ${J*100}H620"/>`)}</g>
    <g stroke="#1d5a30" stroke-width="5"><path fill="#cdf5d2" fill-opacity=".8" d="M56 300V250M56 250H104V300L146 396C150 408 144 416 132 416H28C16 416 10 408 14 396L56 300Z"/><path fill="#5fd06f" d="M34 352C60 340 96 364 126 350L146 396C150 408 144 416 132 416H28C16 416 10 408 14 396Z"/><circle cx="66" cy="384" r="7" fill="#fff"/><circle cx="96" cy="372" r="5" fill="#fff"/><path d="M48 250H112"/>
    <circle cx="534" cy="300" r="52" fill="#e6fbff" fill-opacity=".8"/><path stroke-width="16" d="M500 342L462 402"/><g stroke-width="4"><ellipse cx="534" cy="302" rx="17" ry="23" fill="#e35d4f"/><path d="M534 280V325M517 292L502 284M516 304H499M518 316L504 326M551 292L566 284M552 304H569M550 316L564 326M528 280L520 268M540 280L548 268"/></g></g>`},Qq={vrcmods:[150,128,1.5],crateyard:[150,132,1.5],sbox:[156,118,1.5],buglab:[152,122,1.5]},Wq={vrcmods:104,crateyard:104,sbox:104,buglab:78};function bY(J){let[Z,$,K]=Qq[J.id],Q=Wq[J.id],W=J.id==="buglab";return R5("0 0 620 560",1024,925,`${Kq[J.id]}
    <g class="logo" transform="translate(${Z+8} ${$+10}) scale(${K})" opacity=".35" style="filter:blur(5px)">${O5.logos[J.id]}</g>
    <g class="logo" transform="translate(${Z} ${$}) scale(${K})">${O5.logos[J.id]}</g>
    <g font-size="${Q}"><text x="316" y="112" fill="#000" fill-opacity=".45">${J.title}</text><text x="310" y="104" fill="url(#tt)" style="stroke:${W?"#fff":"#05070a"};stroke-width:14;paint-order:stroke">${J.title}</text></g>
    <path fill="${J.dark}" stroke="none" d="M0 492H620V560H0Z"/><path stroke="${J.light}" stroke-width="5" d="M0 492H620"/>
    <text x="258" y="536" font-size="28" fill="#fff">${J.name}</text>
    <g transform="translate(512 502)"><path fill="#fff" stroke="none" d="M0 0H94V46H0Z"/><text x="47" y="21" font-size="16" fill="#111">PC CD-ROM</text><path stroke="#111" stroke-width="2" d="M10 28V40M14 28V40M20 28V40M23 28V40M29 28V40M36 28V40M39 28V40M46 28V40M50 28V40M57 28V40M60 28V40M67 28V40M73 28V40M76 28V40M83 28V40"/></g>
    <path fill="#fff" fill-opacity=".1" stroke="none" d="M0 0H250L60 560H0Z"/>`)}var hY=(J)=>R5("34 16 212 212",512,512,`<g class="logo">${O5.logos[J.id]}</g>`);function gY(J,Z){return Z6(512,512,($,K)=>{$.beginPath(),$.arc(256,256,250,0,7),$.arc(256,256,38,0,7,!0),$.clip();let Q=$.createConicGradient(0.4,256,256);["#f4f7fb","#b9c4d2","#d5f5ff","#d9c4ff","#ffd0e4","#eef2f7","#b9c4d2","#cbffe1","#fff2bd","#f4f7fb"].forEach((W,H,Y)=>Q.addColorStop(H/(Y.length-1),W)),$.fillStyle=Q,$.fillRect(0,0,K,K),$.globalAlpha=0.72,$.fillStyle=J.dark,$.beginPath(),$.arc(256,256,236,0,7),$.arc(256,256,92,0,7,!0),$.fill(),$.globalAlpha=1,$.drawImage(Z,176,26,160,160),$.fillStyle="#fff",$.textAlign="center",$.font=`800 44px ${U6}`,$.fillText(J.title,256,410),$.strokeStyle=J.light,$.lineWidth=6;for(let W of[236,92])$.beginPath(),$.arc(256,256,W,0,7),$.stroke()})}var pY=()=>R5("4 4 232 332",696,996,O5.poster.replace(/<path stroke-width="3" fill="#fffd"[^>]*\/>/,"")),Hq={sunset:["#5b45b0","#c060b4","#ff8f7d","#ffc977","#fff0a8","#574a8f","#3b3468"],night:["#060a24","#121b48","#22306b","#3a4a8c","#f3f6ff","#141a3c","#0b1029"],day:["#3f9df0","#74bff7","#a8dbfb","#d9f2ff","#fff3b0","#6fbf6a","#4d7fa8"]};function mY(J){let[Z,$,K,Q,W,H,Y]=Hq[J],X=J!=="day";return R5("0 0 420 360",840,720,`<defs>${g6("s",[0,Z],[0.4,$],[0.68,K],[1,Q])}${y7("g",W,120,J==="night"?80:240,170)}${g6("h",[0,H],[1,Y])}</defs>
    <path fill="url(#s)" stroke="none" d="M0 0H420V360H0Z"/>${X?`<g fill="#fff" stroke="none">${r6(J==="night"?80:22,(U)=>`<circle cx="${f0(U,420,9)}" cy="${f0(U,J==="night"?250:110,10)}" r="${0.6+f0(U,1.5,11)}"/>`)}</g>`:""}
    <path fill="url(#g)" stroke="none" d="M0 0H420V360H0Z" opacity=".8"/><circle cx="120" cy="${J==="night"?80:240}" r="32" fill="${W}" stroke="none"/>
    <g fill="#fff" stroke="none" opacity="${J==="night"?0.14:0.75}"><path d="M210 112c-20 0-22-24-2-28 2-22 36-26 44-6 18-10 38 4 32 20 14 2 10 14-2 14ZM20 70c-14 0-15-17-1-20 2-15 25-18 31-4 13-7 26 3 22 14 10 1 7 10-1 10Z"/></g>
    <path fill="url(#h)" stroke="none" d="M0 290C60 262 110 270 170 286S330 250 420 280V360H0Z"/><path fill="${Y}" stroke="none" d="M194 300L200 110 206 24 213 20 219 112 228 300Z"/><path stroke="#fff" stroke-opacity=".35" stroke-width="2" d="M212 40V280M201 150L222 146M200 200L224 196"/>
    <path fill="${Y}" stroke="none" d="M250 300V262H270V248H288V300ZM296 300V270H322V300ZM40 306V276H58V260H76V306Z"/><g fill="#ffd873" stroke="none"><path d="M255 270h5v6h-5ZM275 256h5v6h-5ZM302 278h5v6h-5ZM312 286h5v6h-5ZM62 268h5v6h-5ZM46 284h5v6h-5Z"/></g>
    <path fill="${H}" stroke="none" d="M0 322C90 296 170 330 250 312S370 306 420 320V360H0Z"/>`)}function lY(){return Z6(2048,1024,(J,Z,$)=>{for(let Q=0;Q<6;Q++){let W=Q*$/6,H=f0(Q,16,21);J.fillStyle=`hsl(${25+f0(Q,4,22)} 47% ${45+H/2}%)`,J.fillRect(0,W,Z,$/6);for(let Y=0;Y<34;Y++){let X=W+f0(Y+Q*50,$/6,23),U=f0(Y,14,24)-7;J.strokeStyle=`hsla(20 55% ${22+f0(Y,20,25)}% / ${0.08+f0(Y,0.2,26)})`,J.lineWidth=1+f0(Y,3,27),J.beginPath(),J.moveTo(0,X),J.bezierCurveTo(Z*0.3,X+U,Z*0.6,X-U,Z,X),J.stroke()}for(let Y=0;Y<2;Y++){let X=f0(Y+Q*7,Z,28),U=W+$/6/2+f0(Y+Q,40,29)-20;for(let G=5;G>0;G--)J.strokeStyle=`hsla(18 60% 22% / ${0.32-G*0.045})`,J.lineWidth=3,J.beginPath(),J.ellipse(X,U,G*13,G*5,0,0,7),J.stroke()}J.fillStyle="#4b2a12aa",J.fillRect(0,W,Z,4),J.fillStyle="#ffffff22",J.fillRect(0,W+4,Z,3)}})}function uY(){let J=Z6(256,256,($)=>{$.fillStyle="#8394d4",$.fillRect(0,0,256,256),$.fillStyle="#7e8fd0";for(let K=0;K<256;K+=64)$.fillRect(K,0,32,256);for(let K=0;K<900;K++)$.fillStyle=K%2?"#ffffff0d":"#0000000a",$.fillRect(f0(K,256,31),f0(K,256,32),2,2)}),Z=l0(J);return Z.wrapS=Z.wrapT=QJ,Z.repeat.set(9,5),Z}var dY=()=>R5("0 0 400 300",1024,768,`<defs>${g6("r",[0,"#ff5a44"],[0.5,"#d9261c"],[1,"#94120f"])}${y7("g","#ffe37a",200,150,170)}</defs>
  <path fill="url(#r)" stroke="none" d="M0 0H400V300H0Z"/><path fill="url(#g)" stroke="none" d="M0 0H400V300H0Z"/><path fill="#ffc928" stroke="none" d="M0 96C120 60 260 128 400 82V196C270 232 130 170 0 210Z"/><path fill="#1c1a22" stroke="none" d="M0 90C120 54 260 122 400 76V84C260 130 120 62 0 98ZM0 206C130 166 270 228 400 192V200C270 236 130 174 0 214Z"/>
  <g transform="rotate(-3 200 150)"><text x="204" y="150" font-size="72" fill="#5c0c08">NACHO</text><text x="200" y="146" font-size="72" fill="#d9261c" style="stroke:#fff;stroke-width:9;paint-order:stroke">NACHO</text><text x="200" y="190" font-size="46" fill="#1c1a22">KIBBLE</text></g>
  <g fill="#ffae2b" stroke="#7a3b06" stroke-width="4"><path d="M300 214L366 226 322 270ZM40 220L98 236 50 274ZM318 26L372 40 330 72Z"/></g><text x="196" y="266" font-size="22" fill="#fff">EXTREME FISH FLAVOUR</text><text x="80" y="54" font-size="20" fill="#fff">NET WT: NOT ENOUGH</text>
  ${r6(40,(J)=>`<path stroke="#ffffff66" stroke-width="3" d="M${J*10+3} 0V13M${J*10+3} 287V300"/>`)}`),cY=(J)=>Z6(1024,512,(Z,$,K)=>{let[Q,W,H,Y,X]={cola:["#2f6fe8","#0b2f86","#fff","#ff4b3e","COLA"],frag:["#7d35d8","#371070","#a6ff3c","#a6ff3c","FRAG"],volt:["#23262f","#0a0b0f","#a6ff3c","#a6ff3c","VOLT"]}[J],U=Z.createLinearGradient(0,0,0,K);U.addColorStop(0,Q),U.addColorStop(1,W),Z.fillStyle=U,Z.fillRect(0,0,$,K),Z.textAlign="center";for(let G of[$/4,$*3/4]){if(Z.fillStyle=Y,J==="volt")Z.beginPath(),[[20,-190],[-80,20],[-10,20],[-50,180],[90,-50],[20,-50],[80,-190]].forEach(([E,F])=>Z.lineTo(G+E,K/2+F)),Z.fill();else Z.beginPath(),Z.ellipse(G,K/2,190,100,-0.15,0,7),Z.fill(),Z.fillStyle=J==="cola"?H:"#2b0b58",Z.font=`800 120px ${U6}`,Z.fillText(X,G,K/2+42);Z.fillStyle="#fff",Z.font=`700 30px ${U6}`,Z.fillText(J==="volt"?"VOLT ENERGY":"0% NUTRITION",G,K-40)}}),nY=(J,Z)=>Z6(256,256,($)=>{$.fillStyle=Z,$.fillRect(0,0,256,256),$.fillStyle="#c9d0da",$.fillRect(62,0,132,84),$.fillStyle=Z,$.fillRect(142,12,32,60),$.fillStyle="#fffdf2",$.fillRect(30,118,196,138),$.fillStyle="#d8443b",$.fillRect(30,118,196,20),$.fillStyle="#23262f",$.textAlign="center",$.font=`700 42px ${U6}`,J.split(`
`).forEach((K,Q)=>$.fillText(K,128,184+Q*44))}),sY=()=>Z6(768,600,(J,Z,$)=>{let K=J.createLinearGradient(0,0,Z,$);K.addColorStop(0,"#141a3a"),K.addColorStop(1,"#4a2c8f"),J.fillStyle=K,J.fillRect(0,0,Z,$),J.strokeStyle="#6ef0ff55",J.lineWidth=3;for(let Q=-4;Q<14;Q++)J.beginPath(),J.moveTo(Z/2+(Q-5)*26,280),J.lineTo(Z/2+(Q-5)*150,$),J.stroke();for(let Q=0;Q<8;Q++)J.beginPath(),J.moveTo(0,280+Q*Q*6.5),J.lineTo(Z,280+Q*Q*6.5),J.stroke();J.fillStyle="#ff8b3d",J.beginPath(),J.arc(Z/2,280,150,Math.PI,0),J.fill(),J.beginPath(),[[-140,200],[-120,60],[-40,136],[40,136],[120,60],[140,200]].forEach(([Q,W])=>J.lineTo(Z/2+Q,W)),J.fill(),J.fillStyle="#fff",J.font=`800 74px ${U6}`,J.textAlign="center",J.fillText("SDKMODS",Z/2,$-60),J.strokeStyle="#0a0d1f",J.lineWidth=16,J.strokeRect(8,8,Z-16,$-16)}),iY=(J,Z,$)=>Z6(512,640,(K,Q,W)=>{let H=K.createLinearGradient(0,0,Q,W);H.addColorStop(0,Z),H.addColorStop(1,"#0b0c12"),K.fillStyle=H,K.fillRect(0,0,Q,W),K.fillStyle=$,K.globalAlpha=0.22;for(let Y=0;Y<7;Y++)K.beginPath(),K.arc(Q*0.5,W*0.62,40+Y*44,0,7),K.lineWidth=12,K.strokeStyle=$,K.stroke();K.globalAlpha=1,K.beginPath(),[[-95,100],[-95,-60],[-50,-20],[50,-20],[95,-60],[95,100]].forEach(([Y,X])=>K.lineTo(Q/2+Y,W*0.6+X)),K.fill(),K.textAlign="center",K.font=`800 92px ${U6}`,J.split(" ").forEach((Y,X)=>K.fillText(Y,Q/2,120+X*92,Q-40))}),N8=(J,Z,$,{background:K="#fff8e6",color:Q="#23262f",size:W=60,border:H=0}={})=>Z6(Z,$,(Y)=>{if(Y.fillStyle=K,Y.fillRect(0,0,Z,$),H)Y.strokeStyle=Q,Y.lineWidth=H,Y.strokeRect(H/2,H/2,Z-H,$-H);Y.fillStyle=Q,Y.textAlign="center",Y.textBaseline="middle",Y.font=`800 ${W}px ${U6}`;let X=J.split(`
`);X.forEach((U,G)=>Y.fillText(U,Z/2,$/2+(G-(X.length-1)/2)*W*1.05))}),oY=()=>Z6(1024,1024,(J,Z,$)=>{let K=J.createRadialGradient(500,460,60,500,500,700);K.addColorStop(0,"#1b6bff"),K.addColorStop(0.55,"#0a2a86"),K.addColorStop(1,"#040a2a"),J.fillStyle=K,J.fillRect(0,0,Z,$),J.fillStyle="#0c5a4a",J.fillRect(150,90,620,800),J.strokeStyle="#39d6a3aa",J.lineWidth=3;for(let Q=0;Q<46;Q++){let W=160+f0(Q,590,41),H=100+f0(Q,770,42);J.beginPath(),J.moveTo(W,H),J.lineTo(W+50,H),J.lineTo(W+80,H+36),J.lineTo(W+80,H+90),J.stroke()}for(let Q=0;Q<4;Q++)J.fillStyle=["#1a1d2b","#e2433a","#1a1d2b","#ffcf3f"][Q],J.fillRect(600+Q*38,130,22,300);for(let Q=0;Q<4;Q++)J.fillStyle="#f1ead6",J.fillRect(190,560+Q*76,430,22);J.fillStyle="#c33bd6",J.fillRect(170,600,560,34),J.fillStyle="#20242f",J.fillRect(170,634,560,34);for(let Q=0;Q<18;Q++)J.fillStyle=Q%3?"#cfd6e4":"#23262f",J.beginPath(),J.arc(180+f0(Q,380,43),480+f0(Q,60,44),13,0,7),J.fill();["#ff4b3e","#ffd23f","#4be36a","#f2f4ff"].forEach((Q,W)=>{J.strokeStyle=Q,J.lineWidth=12,J.beginPath(),J.moveTo(1024,700+W*30),J.bezierCurveTo(820,640+W*60,900,260+W*20,740,200+W*40),J.stroke()}),J.strokeStyle="#9fe8ff",J.lineWidth=16,J.shadowColor="#39b6ff",J.shadowBlur=60;for(let Q=0;Q<3;Q++)J.beginPath(),J.moveTo(60,40),J.lineTo(960,40),J.moveTo(60,984),J.lineTo(960,984),J.stroke()});var t6=1024,hK=768,Yq=["Mods, tools and odd little games, for","people who can’t leave a game the way","they found it."],Xq={vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function aY(J){let Z=Z6(t6,hK),$=Z.getContext("2d"),K=l0(Z),Q=new i6({...Xq,uniforms:{map:{value:K},time:{value:0},wobble:{value:0},power:{value:1},lines:{value:1}}}),W={x:760,y:560},H="",Y="Throw things. The cat likes the yarn.",X=null,U=!0,G=!1;function E(){let N=$.createRadialGradient(t6/2,330,40,t6/2,380,720);N.addColorStop(0,"#2f6fe6"),N.addColorStop(0.55,"#1543ad"),N.addColorStop(1,"#071b58"),$.fillStyle=N,$.fillRect(0,0,t6,hK),$.textAlign="left",$.textBaseline="alphabetic",$.shadowColor="#9cc4ff",$.shadowBlur=34,$.fillStyle="#fff",$.font=`800 172px ${U6}`,$.fillText("SDKMods",82,222),$.shadowBlur=10,$.font=`600 45px ${U6}`,Yq.forEach((M,R)=>$.fillText(M,90,312+R*60)),$.shadowBlur=0,$.fillStyle="#04103acc",$.beginPath(),$.roundRect(72,490,t6-144,194,14),$.fill(),$.strokeStyle="#7fb0ff",$.lineWidth=4,$.stroke(),$.font=`600 35px ${U6}`,$.fillStyle="#cfe0ff",$.fillText(Y,100,556),$.fillStyle="#8dffa0";let O=`C:\\> ${H}`;if($.fillText(O,100,632),G)$.fillRect(108+$.measureText(O).width,603,19,34);$.save(),$.translate(W.x,W.y),$.fillStyle="#fff",$.strokeStyle="#0a0d14",$.lineWidth=4,$.beginPath(),[[0,0],[0,44],[11,35],[19,54],[28,50],[20,31],[34,30]].forEach(([M,R])=>$.lineTo(M,R)),$.closePath(),$.fill(),$.stroke(),$.restore()}function F(){let{site:N,progress:O}=X,M=J[N.id],R=$.createRadialGradient(t6/2,300,20,t6/2,340,640);R.addColorStop(0,N.light),R.addColorStop(0.45,N.dark),R.addColorStop(1,"#000"),$.fillStyle=R,$.fillRect(0,0,t6,hK);let D=1-(1-Math.min(1,O*4))**3,z=390*D;$.save(),$.shadowColor=N.light,$.shadowBlur=60,$.drawImage(M,t6/2-z/2,250-z/2,z,z),$.restore(),$.textAlign="center",$.textBaseline="alphabetic",$.fillStyle="#fff",$.font=`800 88px ${U6}`,$.fillText(N.title,t6/2,542),$.strokeStyle="#fff",$.lineWidth=5,$.strokeRect(192,584,640,48);let I=24,L=624/I;$.fillStyle=N.light;for(let k=0;k<Math.floor(O*I);k++)$.fillRect(200+k*L,592,L-5,32);$.fillStyle="#e6ebf5",$.font=`600 34px ${U6}`,$.fillText(O>=1?`Opening ${N.name}`:`${N.loading[Math.min(N.loading.length-1,Math.floor(O*N.loading.length))]}...`,t6/2,690)}return{material:Q,cursor:W,set lines(N){Q.uniforms.lines.value=N},say(N){Y=N,U=!0},type(N){if(H.length<26)H+=N;U=!0},erase(){H=H.slice(0,-1),U=!0},enter(){let N=H.trim().toLowerCase();return H="",U=!0,N},find:(N)=>h8.find((O)=>N===O.id||N===O.name||N===O.title.toLowerCase()),moveCursor(N,O){W.x=Math.min(990,Math.max(0,N)),W.y=Math.min(730,Math.max(0,O)),U=!0},splash(N,O){X=N&&{site:N,progress:O},U=!0},degauss(){Q.uniforms.wobble.value=1},toggle(){let{power:N}=Q.uniforms;return N.value=N.value>0.5?0:1,N.value},update(N,O){let{uniforms:M}=Q,R=O%1<0.55;if(M.time.value=O%1000,M.wobble.value*=Math.exp(-N*3.6),R!==G)G=R,U=!0;if(!U)return;U=!1,X?F():E(),K.needsUpdate=!0}}}var XQ={};VQ(XQ,{slab:()=>aJ,paint:()=>_1,mesh:()=>H1,makeYarn:()=>WQ,makeWindow:()=>oK,makeTrophy:()=>$Q,makeTower:()=>cK,makeSpeaker:()=>sK,makePoster:()=>aK,makeMousePad:()=>QQ,makeMouse:()=>KQ,makeMonitor:()=>dK,makeLavaLamp:()=>iK,makeKeyboard:()=>nK,makeGameBox:()=>ZQ,makeFloppy:()=>JQ,makeChips:()=>rK,makeCase:()=>HQ,makeCan:()=>eK,crispGeometry:()=>tK,cable:()=>YQ,box:()=>R0,CASE:()=>WX});var q5=new g;function p6(J,Z,$,K,Q,W){let H=2*Math.PI*Q/4,Y=Math.max(W-2*Q,0),X=Math.PI/4;q5.copy(Z),q5[K]=0,q5.normalize();let U=0.5*H/(H+Y),G=1-q5.angleTo(J)/X;if(Math.sign(q5[$])===1)return G*U;else return Y/(H+Y)+U+U*(1-G)}class iJ extends y6{constructor(J=1,Z=1,$=1,K=2,Q=0.1){let W=K*2+1;Q=Math.min(J/2,Z/2,$/2,Q);super(1,1,1,W,W,W);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Z,depth:$,segments:K,radius:Q},W===1)return;let H=this.toNonIndexed();this.index=null,this.attributes.position=H.attributes.position,this.attributes.normal=H.attributes.normal,this.attributes.uv=H.attributes.uv;let Y=new g,X=new g,U=new g(J,Z,$).divideScalar(2).subScalar(Q),G=this.attributes.position.array,E=this.attributes.normal.array,F=this.attributes.uv.array,N=G.length/6,O=new g,M=0.5/W;for(let R=0,D=0;R<G.length;R+=3,D+=2)switch(Y.fromArray(G,R),X.copy(Y),X.x-=Math.sign(X.x)*M,X.y-=Math.sign(X.y)*M,X.z-=Math.sign(X.z)*M,X.normalize(),G[R+0]=U.x*Math.sign(Y.x)+X.x*Q,G[R+1]=U.y*Math.sign(Y.y)+X.y*Q,G[R+2]=U.z*Math.sign(Y.z)+X.z*Q,E[R+0]=X.x,E[R+1]=X.y,E[R+2]=X.z,Math.floor(R/N)){case 0:O.set(1,0,0),F[D+0]=p6(O,X,"z","y",Q,$),F[D+1]=1-p6(O,X,"y","z",Q,Z);break;case 1:O.set(-1,0,0),F[D+0]=1-p6(O,X,"z","y",Q,$),F[D+1]=1-p6(O,X,"y","z",Q,Z);break;case 2:O.set(0,1,0),F[D+0]=1-p6(O,X,"x","z",Q,J),F[D+1]=p6(O,X,"z","x",Q,$);break;case 3:O.set(0,-1,0),F[D+0]=1-p6(O,X,"x","z",Q,J),F[D+1]=1-p6(O,X,"z","x",Q,$);break;case 4:O.set(0,0,1),F[D+0]=1-p6(O,X,"x","y",Q,J),F[D+1]=1-p6(O,X,"y","x",Q,Z);break;case 5:O.set(0,0,-1),F[D+0]=p6(O,X,"x","y",Q,J),F[D+1]=1-p6(O,X,"y","x",Q,Z);break}}static fromJSON(J){return new iJ(J.width,J.height,J.depth,J.segments,J.radius)}}function JX(J,Z=!1){let $=J[0].index!==null,K=new Set(Object.keys(J[0].attributes)),Q=new Set(Object.keys(J[0].morphAttributes)),W={},H={},Y=J[0].morphTargetsRelative,X=new Q6;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let E=J[G],F=0,N=0;if($!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in E.attributes){if(!K.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(W[O]===void 0)W[O]=[];W[O].push(E.attributes[O]),F++}if(F!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in E.morphAttributes){if(!Q.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(E.morphAttributes[O].length!==J[0].morphAttributes[O].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+O+'" morph attribute.'),null;if(H[O]===void 0)H[O]=[];H[O].push(E.morphAttributes[O]),N++}if(N!==Q.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Z){let O;if($)O=E.index.count;else if(E.attributes.position!==void 0)O=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,O,G),U+=O}}if($){let G=0,E=[];for(let F=0;F<J.length;++F){let N=J[F].index;for(let O=0;O<N.count;++O)E.push(N.getX(O)+G);G+=J[F].attributes.position.count}X.setIndex(E)}for(let G in W){let E=rY(W[G]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,E)}for(let G in H){let E=H[G][0].length;if(E===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let F=0;F<E;++F){let N=[];for(let M=0;M<H[G].length;++M)N.push(H[G][M][F]);let O=rY(N);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(O)}}return X}function rY(J){let Z,$,K,Q=-1,W=0;for(let U=0;U<J.length;++U){let G=J[U];if(Z===void 0)Z=G.array.constructor;if(Z!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(K===void 0)K=G.normalized;if(K!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let E=G.isInterleavedBufferAttribute?f6:G.gpuType;if(Q===-1)Q=E;if(Q!==E)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;W+=G.count*$}let H=new Z(W),Y=new S6(H,$,K),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let E=X/$;for(let F=0,N=G.count;F<N;F++)for(let O=0;O<$;O++){let M=G.getComponent(F,O);Y.setComponent(F+E,O,M)}}else H.set(G.array,X);X+=G.count*$}if(Q!==void 0)Y.gpuType=Q;return Y}var ZX=new Float64Array(1),tY=new Int32Array(ZX.buffer);function $X(J,Z=0.0001){Z=Math.max(Z,Number.EPSILON);let $=J.getIndex(),K=Object.values(J.attributes),Q=0;for(let B of K)Q+=B.itemSize;let W=K.length>0?K[0].count:0,H=$?$.count:W,Y=Z*0.5,X=Math.pow(10,Math.log10(1/Z)),U=Y*X,G=new Float64Array(W*Q),E=0;for(let B of K){let q=B.itemSize;for(let V=0;V<W;V++)for(let A=0;A<q;A++){let j=Math.trunc(B.getComponent(V,A)*X+U)+0;G[V*Q+E+A]=j===j?j:0.5}E+=q}let F=1;while(F<W*2)F<<=1;let N=F-1,O=new Uint32Array(F).fill(4294967295),M=new Uint32Array(W).fill(4294967295),R=new Uint32Array(W),D=new Uint32Array(H),z=0;for(let B=0;B<H;B++){let q=$?$.getX(B):B,V=M[q];if(V===4294967295){let A=q*Q,j=-2128831035;for(let v=0;v<Q;v++)ZX[0]=G[A+v],j^=tY[0]^tY[1],j=Math.imul(j,2654435761),j^=j>>>16;j=Math.imul(j,2246822507),j^=j>>>13,j=Math.imul(j,3266489909),j^=j>>>16;let S=j&N;while(!0){let v=O[S];if(v===4294967295){R[z]=q,V=z++,O[S]=q;break}let f=v*Q,T=!0;for(let y=0;y<Q;y++)if(G[f+y]!==G[A+y]){T=!1;break}if(T){V=M[v];break}S=S+1&N}M[q]=V}D[B]=V}let I=R.subarray(0,z),L=new Map,k=J.clone();for(let B in J.attributes)k.setAttribute(B,eY(J.attributes[B],I,L));for(let B in J.morphAttributes)k.morphAttributes[B]=J.morphAttributes[B].map((q)=>eY(q,I,L));return k.setIndex(z>65535?new G9(D.buffer,1):new U9(D,1)),k}function eY(J,Z,$=new Map){let K=J.isInterleavedBufferAttribute,Q=K?J.data:J,W=K?Q.stride:J.itemSize,H=K?$.get(Q):void 0;if(H===void 0){let X=new Q.array.constructor(Z.length*W);for(let U=0;U<Z.length;U++)for(let G=0;G<W;G++)X[U*W+G]=Q.array[Z[U]*W+G];if(H=K?new Q.constructor(X,W,Q.meshPerAttribute):new J.constructor(X,J.itemSize,J.normalized,J.meshPerAttribute),H.setUsage(Q.usage),K)$.set(Q,H)}let Y=K?new J.constructor(H,J.itemSize,J.offset,J.normalized):H;if(Y.name=J.name,!K)Y.gpuType=J.gpuType;return Y}var gK=new Map,pK=new Map,mK=new WeakMap;function _1(J,Z=0.6,$){if($)return new j8({...J&&{color:J},roughness:Z,...$});let K=J+Z;if(!gK.has(K))gK.set(K,new j8({color:J,roughness:Z}));return gK.get(K)}var Z7=(J,Z=1.6)=>_1("#111",0.4,{emissive:J,emissiveIntensity:Z});function Uq(J){if(!pK.has(J)){let Z=new w8({color:"#1b1d24",side:K6});Z.onBeforeCompile=($)=>{$.vertexShader=$.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + normal * ${J.toFixed(4)};`)},Z.customProgramCacheKey=()=>`outline${J}`,pK.set(J,Z)}return pK.get(J)}function Gq(J){if(!mK.has(J)){let Z=J.clone();for(let K of Object.keys(Z.attributes))if(K!=="position")Z.deleteAttribute(K);let $=$X(Z,0.001);$.computeVertexNormals(),mK.set(J,$)}return mK.get(J)}function H1(J,Z,{outline:$=0.02,cast:K=!0,at:Q,turn:W}={}){let H=new m0(J,Z);if(H.castShadow=K,H.receiveShadow=!0,Q)H.position.set(...Q);if(W)H.rotation.set(...W);if($){let Y=new m0(Gq(J),Uq($));Y.raycast=()=>{},H.add(Y)}return H}var R0=(J,Z,$,K=0.06)=>new iJ(J,Z,$,3,Math.min(K,J/2.01,Z/2.01,$/2.01)),p8=(J,Z,$,K)=>H1(new n0(J,Z),_1(null,0.65,{map:l0($),...K}),{outline:0,cast:!1}),m8=(J,Z=40)=>new K5(J.map(([$,K])=>new U1($,K)),Z),oJ=(...J)=>{let Z=new Q0;return Z.add(...J),Z},A0=(J,Z,$)=>{return Object.assign(J.userData,{action:Z,...$}),J},M5="#e9dec2",lK="#cbbd98",g8="#ece3cb",KX="#2a2d36";function dK(J){let Z=new Q0;Z.add(H1(m8([[0,0],[1.25,0],[1.3,0.05],[1.26,0.14],[0.7,0.24],[0.5,0.34],[0,0.34]]).scale(1,1,0.85),_1(lK,0.55))),Z.add(H1(new r0(0.42,0.55,0.5,32),_1(lK,0.55),{at:[0,0.5,0]}));let $=R0(4.3,3.7,2.2,0.16),K=$.attributes.position;for(let B=0;B<K.count;B++){let q=Math.max(0,0.6-K.getZ(B))/1.7;K.setXY(B,K.getX(B)*(1-0.34*q),K.getY(B)*(1-0.36*q)+0.1*q)}$.computeVertexNormals(),Z.add(H1($,_1(lK,0.55),{at:[0,2.72,-0.75]}));for(let B=0;B<7;B++)Z.add(H1(R0(2.5-B*0.05,0.03,0.07,0.01),_1("#6d6450",0.9),{outline:0,at:[0,4.53-B*0.053,-0.35-B*0.16],turn:[0.32,0,0]}));let Q=new k7,W=2.32,H=1.98,Y=0.2;Q.moveTo(-W+Y,-H).lineTo(W-Y,-H).quadraticCurveTo(W,-H,W,-H+Y).lineTo(W,H-Y).quadraticCurveTo(W,H,W-Y,H).lineTo(-W+Y,H).quadraticCurveTo(-W,H,-W,H-Y).lineTo(-W,-H+Y).quadraticCurveTo(-W,-H,-W+Y,-H);let X=(B,q,V,A,j)=>B.moveTo(-q+j,-V+A).lineTo(q-j,-V+A).quadraticCurveTo(q,-V+A,q,-V+j+A).lineTo(q,V-j+A).quadraticCurveTo(q,V+A,q-j,V+A).lineTo(-q+j,V+A).quadraticCurveTo(-q,V+A,-q,V-j+A).lineTo(-q,-V+j+A).quadraticCurveTo(-q,-V+A,-q+j,-V+A);Q.holes.push(X(new o8,1.9,1.46,0.26,0.12)),Z.add(H1(new C7(Q,{depth:0.34,bevelThickness:0.07,bevelSize:0.06,bevelSegments:4,curveSegments:10}),_1(M5,0.5),{at:[0,2.72,0.3]}));let U=X(new k7,1.97,1.53,0.26,0.12);U.holes.push(X(new o8,1.76,1.32,0.26,0.16)),Z.add(H1(new C7(U,{depth:0.1,bevelThickness:0.05,bevelSize:0.05,bevelSegments:3,curveSegments:10}),_1("#4b4a47",0.5),{outline:0,at:[0,2.72,0.37]}));let G=new n0(3.6,2.7,36,28),E=G.attributes.position;for(let B=0;B<E.count;B++)E.setZ(B,0.15*(1-(E.getX(B)/1.8)**2*0.5-(E.getY(B)/1.35)**2*0.5));let F=A0(H1(G,J,{outline:0,cast:!1,at:[0,2.98,0.37]}),"screen");Z.add(F),Z.add(H1(R0(0.98,0.22,0.04,0.03),_1(g8,0.5),{outline:0.012,at:[-1.55,0.95,0.72]})),Z.add(Object.assign(p8(0.9,0.17,N8("PURRTRON 2000",512,96,{size:60}),{}),{name:"badge"})),Z.getObjectByName("badge").position.set(-1.55,0.95,0.745);let N=[0.35,0.63,0.91,1.19].map((B,q)=>A0(H1(R0(0.2,0.12,0.09,0.03),_1(g8,0.45),{outline:0.012,at:[B,0.95,0.73]}),"monitorButton",{index:q})),O=A0(H1(new r0(0.15,0.15,0.1,28).rotateX(Math.PI/2),_1(g8,0.45),{outline:0.014,at:[1.9,0.95,0.74]}),"monitorPower"),M=H1(new N6(0.04,12,10),Z7("#54ff5e",2),{outline:0,at:[1.58,0.95,0.74]});Z.add(...N,O,M);let R=Z6(256,256),D=l0(R),z=(B)=>{N8(B,256,256,{background:"#ffe95c",size:62}),R.getContext("2d").drawImage(N8(B,256,256,{background:"#ffe95c",size:62}),0,0),D.needsUpdate=!0},I=new n0(0.85,0.85,1,10),L=I.attributes.position;for(let B=0;B<L.count;B++)L.setZ(B,((0.42-L.getY(B))/0.85)**2*0.16);let k=A0(H1(I,_1(null,0.9,{map:D,side:X6}),{outline:0,at:[2.28,4.62,0.76],turn:[0,0,-0.14]}),"note");return Z.add(k),{root:Z,screen:F,led:M,power:O,buttons:N,note:k,write:z}}function cK(){let J=new Q0,Z=_1(M5,0.5),$=_1(KX,0.5);J.add(A0(H1(R0(2.2,4.2,3.6,0.1),Z,{at:[0,2.2,0]}),"tower")),J.add(A0(H1(R0(2.24,4.1,0.16,0.06),_1(g8,0.5),{at:[0,2.2,1.82],outline:0.014}),"tower"));for(let D of[-0.85,0.85])for(let z of[-1.4,1.4])J.add(H1(new r0(0.14,0.16,0.12,16),$,{at:[D,0.06,z],outline:0}));J.add(H1(R0(1.94,0.42,0.05,0.03),_1("#8f866f",0.8),{at:[0,3.72,1.895],outline:0}));let K=A0(new Q0,"tray");K.position.set(0,3.72,1.92),K.add(H1(R0(1.86,0.34,0.08,0.03),_1(M5,0.5),{outline:0.012})),K.add(H1(R0(1.76,0.06,1.8,0.02),_1(KX,0.45),{at:[0,-0.06,-0.93],outline:0.01})),K.add(H1(new r0(0.09,0.09,0.09,20),_1(g8,0.4),{at:[0,0,-0.93],outline:0})),K.add(H1(R0(0.2,0.08,0.05,0.02),_1(g8,0.4),{at:[0.72,-0.07,0.05],outline:0.008}));let Q=p8(0.62,0.11,N8("COMPACT CAT 52x",512,90,{background:"#e9dec2",size:54}));Q.position.set(-0.52,0.08,0.042),K.add(Q);let W=H1(new N6(0.03,10,8),Z7("#ffb02e",0),{outline:0,at:[0.42,-0.07,0.045]});K.add(W),J.add(K),J.add(H1(R0(1.86,0.36,0.07,0.03),$,{at:[0,3.26,1.9],outline:0.01}));let H=[-0.66,-0.22,0.22,0.66].map((D)=>{let z=A0(oJ(H1(new r0(0.11,0.12,0.12,24).rotateX(Math.PI/2),_1("#b7bdc9",0.25,{metalness:0.8}),{outline:0.008}),H1(R0(0.025,0.09,0.02,0.005),Z7("#38b6ff",2.4),{at:[0,0.045,0.065],outline:0})),"knob");return z.position.set(D,3.26,1.98),z});J.add(...H);let Y=A0(oJ(H1(R0(1.5,0.34,0.06,0.03),Z,{outline:0.01}),H1(R0(1.2,0.06,0.04,0.01),_1("#15161b",0.9),{at:[0,0.05,0.03],outline:0}),H1(R0(0.17,0.08,0.06,0.02),_1(g8,0.4),{at:[0.52,-0.09,0.04],outline:0.006})),"floppyDrive");Y.position.set(0,2.84,1.9),J.add(Y);let X=A0(oJ(H1(new r0(0.24,0.24,0.1,36).rotateX(Math.PI/2),_1(g8,0.35),{outline:0.012}),H1(new b6(0.155,0.02,10,36),Z7("#38b6ff",2.4),{outline:0,at:[0,0,0.055]})),"towerPower");X.position.set(0,2.22,1.92),J.add(X);let U=[["#54ff5e",0.5],["#ff4b3e",0.68]].map(([D,z])=>H1(new N6(0.038,10,8),Z7(D,2),{outline:0,at:[z,2.22,1.905]}));J.add(...U);for(let D=0;D<9;D++)J.add(H1(R0(1.6,0.05,0.05,0.02),_1("#786f59",0.8),{at:[0,0.42+D*0.12,1.9],outline:0}));let G=p8(0.5,0.5,N8(`meowtel
inside`,256,256,{background:"#1c4fb0",color:"#fff",size:52,border:12}),{roughness:0.3});G.position.set(-0.68,1.78,1.905);let E=p8(0.62,0.32,N8(`LAN
PARTY`,256,132,{background:"#e2433a",color:"#fff",size:54}));E.position.set(0.66,1.76,1.905),E.rotation.z=0.12,J.add(G,E);let F=A0(new Q0,"sideWindow"),N=l0(oY()),O=H1(new n0(2.7,2.9),new w8({map:N}),{outline:0,cast:!1,at:[0,0,0.01]}),M=new k7([new U1(-1.5,-1.6),new U1(1.5,-1.6),new U1(1.5,1.6),new U1(-1.5,1.6)]);M.holes.push(new o8([new U1(-1.32,-1.42),new U1(1.32,-1.42),new U1(1.32,1.42),new U1(-1.32,1.42)])),F.add(O,H1(new C7(M,{depth:0.05,bevelSize:0.02,bevelThickness:0.02,bevelSegments:2}),$,{outline:0.01}));let R=new Q0;for(let D=0;D<7;D++){let z=H1(new n0(0.28,0.5),_1("#1d54d8",0.3,{emissive:"#2f9dff",emissiveIntensity:1.1,side:X6}),{outline:0,cast:!1,at:[0,0.34,0],turn:[0,0.6,0]}),I=oJ(z);I.rotation.z=D/7*Math.PI*2,R.add(I)}return R.add(H1(new r0(0.15,0.15,0.1,24).rotateX(Math.PI/2),_1("#dff2ff",0.3),{outline:0})),R.position.set(-0.55,0.62,0.09),F.add(R,H1(new b6(0.66,0.035,12,48),Z7("#38b6ff",2.6),{outline:0,at:[-0.55,0.62,0.09]})),F.add(H1(new n0(2.64,2.84),new f8({transparent:!0,opacity:0.14,roughness:0.02,color:"#bfe4ff"}),{outline:0,cast:!1,at:[0,0,0.17]})),F.rotation.y=Math.PI/2,F.position.set(1.11,2.25,0),J.add(F),{root:J,tray:K,discLed:W,knobs:H,floppy:Y,power:X,lights:U,fan:R,inside:O}}var uK=(J)=>[...J].map((Z)=>[`Key${Z}`,Z]),QX=(...J)=>J.map(([Z,$,K,Q,W=1,H=1])=>({code:Z,label:$,x:K,row:Q,w:W,h:H}));function Eq(){let J=[],Z=(K,Q,W)=>W.reduce((H,[Y,X,U=1])=>{if(Y)J.push({code:Y,label:X,x:H,row:K,w:U,h:1});return H+U},Q),$=(K)=>Fq(K).map((Q)=>[`F${Q}`,`F${Q}`]);return Z(0,0,[["Escape","Esc"],[null,"",1],...$(1),[null,"",0.5],...$(5),[null,"",0.5],...$(9)]),Z(1,0,[["Backquote","~\n`"],..."1!2@3#4$5%6^7&8*9(0)".match(/../g).map(([K,Q])=>[`Digit${K}`,`${Q}
${K}`]),["Minus",`_
-`],["Equal",`+
=`],["Backspace","Back",2]]),Z(2,0,[["Tab","Tab",1.5],...uK("QWERTYUIOP"),["BracketLeft",`{
[`],["BracketRight",`}
]`],["Backslash",`|
\\`,1.5]]),Z(3,0,[["CapsLock","Caps",1.75],...uK("ASDFGHJKL"),["Semicolon",`:
;`],["Quote",`"
'`],["Enter","Enter",2.25]]),Z(4,0,[["ShiftLeft","Shift",2.25],...uK("ZXCVBNM"),["Comma",`<
,`],["Period",`>
.`],["Slash",`?
/`],["ShiftRight","Shift",2.75]]),Z(5,0,[["ControlLeft","Ctrl",1.25],["MetaLeft","Paw",1.25],["AltLeft","Alt",1.25],["Space","",6.25],["AltRight","Alt",1.25],["MetaRight","Paw",1.25],["ContextMenu","Menu",1.25],["ControlRight","Ctrl",1.25]]),Z(0,15.25,[["PrintScreen","Prt"],["ScrollLock","Scr"],["Pause","Brk"]]),Z(1,15.25,[["Insert","Ins"],["Home","Hm"],["PageUp","PU"]]),Z(2,15.25,[["Delete","Del"],["End","End"],["PageDown","PD"]]),J.push(...QX(["ArrowUp","↑",16.25,4],["ArrowLeft","←",15.25,5],["ArrowDown","↓",16.25,5],["ArrowRight","→",17.25,5])),Z(1,18.5,[["NumLock","Num"],["NumpadDivide","/"],["NumpadMultiply","*"],["NumpadSubtract","-"]]),["789","456","123"].forEach((K,Q)=>Z(2+Q,18.5,[...K].map((W)=>[`Numpad${W}`,W]))),Z(5,18.5,[["Numpad0","0",2],["NumpadDecimal","."]]),J.push(...QX(["NumpadAdd","+",21.5,2,1,2],["NumpadEnter","Ent",21.5,4,1,2])),J}var Fq=(J)=>[0,1,2,3].map((Z)=>J+Z);function nK(){let W=Eq(),H=Z6(2040,2034),Y=H.getContext("2d");Y.textAlign="center",Y.textBaseline="middle";let X=new Q0,U=new Q0,G=[],E=_1(null,0.5,{map:null});X.add(A0(H1(R0(5.5,0.24,1.98,0.09),_1(M5,0.5),{at:[0,0.14,0]}),"keyboard")),X.add(H1(R0(5.28,0.05,1.7,0.03),_1("#5d5747",0.9),{at:[0,0.255,0.02],outline:0})),W.forEach((N,O)=>{let M=O%12,R=Math.floor(O/12),D=M*170,z=R*226,I=/^(Key[WASD]|Arrow)/.test(N.code),L=N.label.length>1&&!N.label.includes(`
`);if(Y.fillStyle=I?"#ff8f33":N.code==="Escape"?"#e2483d":L?"#bfb28f":"#efe7d1",Y.fillRect(D,z,170,226),Y.fillStyle=N.code==="Escape"?"#fff":"#2a2620",Y.save(),Y.translate(D+85,z+113),Y.scale(1/N.w,1/N.h),N.label.includes(`
`))Y.font=`700 66px ${U6}`,N.label.split(`
`).forEach((S,v)=>Y.fillText(S,0,v?44:-40));else Y.font=`700 ${N.label.length===1?108:60}px ${U6}`,Y.fillText(N.label,0,4);Y.restore();let k=N.w*0.232-0.018,B=N.h*0.232-0.018,q=R0(k,0.17,B,0.032),V=q.attributes.position,A=q.attributes.uv;for(let S=0;S<V.count;S++){let v=(V.getY(S)+0.085)/0.17;if(V.setX(S,V.getX(S)-Math.sign(V.getX(S))*v*0.02),V.setZ(S,V.getZ(S)-Math.sign(V.getZ(S))*v*0.016-v*0.006),v>0.99)V.setY(S,V.getY(S)-0.014*(1-Math.min(1,(V.getX(S)/(k/2))**2)));A.setXY(S,(M+0.06+0.88*(V.getX(S)/k+0.5))/12,1-(R+0.06+0.88*(V.getZ(S)/B+0.5))/9)}q.computeVertexNormals();let j=A0(H1(q,E,{outline:0}),"key",{code:N.code});j.position.set((N.x+N.w/2-11.25)*0.232,0.36,(N.row+(N.row?0.25:0)+N.h/2-3.1)*0.232),U.add(j),G.push({code:N.code,cap:j,rest:j.position.y,down:0,held:!1})}),E.map=l0(H),X.add(U);let F=[0,1,2].map((N)=>H1(new N6(0.025,10,8),Z7("#54ff5e",N?0.15:2.2),{outline:0,at:[1.98+N*0.22,0.28,-0.6]}));return X.add(...F),X.rotation.x=0.07,{root:X,keys:G,lamps:F}}function sK(){let J=A0(new Q0,"speaker"),Z=[];J.add(H1(R0(0.92,1.9,0.95,0.09),_1(M5,0.5),{at:[0,0.98,0]})),J.add(H1(R0(0.8,1.74,0.05,0.05),_1("#3b3a3a",0.9),{at:[0,1,0.47],outline:0}));for(let[K,Q]of[[0.72,0.31],[1.44,0.18]]){J.add(H1(new b6(Q,0.035,12,40),_1("#c7ccd6",0.25,{metalness:0.8}),{at:[0,K,0.5],outline:0}));let W=H1(m8([[0,0.05],[Q*0.32,0.04],[Q*0.36,0],[Q*0.9,0.1],[Q,0.09]]).rotateX(Math.PI/2),_1("#1c1d22",0.7,{side:X6}),{at:[0,K,0.49],outline:0});J.add(W),Z.push(W)}let $=H1(new N6(0.03,10,8),Z7("#54ff5e",0.2),{at:[0.3,0.2,0.5],outline:0});return J.add($),{root:J,cones:Z,led:$}}function iK(){let J=A0(new Q0,"lava"),Z=_1("#b7bdc9",0.22,{metalness:0.85}),$=_1("#ff4fa0",0.35,{emissive:"#ff2f8e",emissiveIntensity:0.9});J.add(H1(m8([[0,0],[0.46,0],[0.48,0.06],[0.28,0.62],[0.3,0.7],[0,0.7]]),Z)),J.add(H1(m8([[0,2],[0.2,2],[0.17,2.32],[0.12,2.38],[0,2.38]]),Z)),J.add(H1(m8([[0,0.68],[0.29,0.68],[0.36,1],[0.33,1.4],[0.2,2.02],[0,2.02]]),new f8({color:"#8a4dff",emissive:"#5a22d8",emissiveIntensity:0.45,transparent:!0,opacity:0.42,roughness:0.05}),{outline:0.014,cast:!1}));let K=[0.17,0.13,0.1,0.12,0.08].map((Q)=>H1(new N6(Q,20,16),$,{outline:0,cast:!1}));return J.add(...K),{root:J,blobs:K,wax:$}}function oK(J){let Z=new Q0,$=_1("#fbfaf5",0.5),K=A0(H1(new n0(4.1,3.4),new w8({map:J}),{outline:0,cast:!1,at:[0,1.95,0.02]}),"sky");Z.add(K);for(let[Y,X,U,G,E]of[[4.6,0.28,0,3.72,0.34],[0.28,3.6,-2.15,1.95,0.34],[0.28,3.6,2.15,1.95,0.34],[0.14,3.4,0,1.95,0.2],[4.2,0.14,0,2.3,0.2]])Z.add(H1(R0(Y,X,E,0.04),$,{at:[U,G,0.1],outline:0.016}));Z.add(A0(H1(R0(5.1,0.24,1.75,0.06),$,{at:[0,0.1,0.85]}),"sill"));for(let Y of[-1.7,1.7])Z.add(H1(R0(0.2,0.5,0.9,0.05),$,{at:[Y,-0.25,0.45],outline:0.014}));let Q=H1(new r0(0.05,0.05,5.5,14).rotateZ(Math.PI/2),_1("#c79a4a",0.3,{metalness:0.7}),{at:[0,4.05,0.42],outline:0.012});Z.add(Q);let W=[-1,1].map((Y)=>{let X=new n0(0.95,3.75,40,12),U=X.attributes.position;for(let G=0;G<U.count;G++){let E=U.getX(G),F=U.getY(G),N=1-0.42*Math.exp(-(((F+0.7)/0.6)**2));U.setX(G,E*N+Y*(1-N)*0.45),U.setZ(G,Math.sin(E*26)*0.07*(0.6+N*0.4))}return X.computeVertexNormals(),A0(H1(X,_1("#d8504a",0.95,{side:X6}),{outline:0,at:[Y*2.33,2.2,0.42]}),"curtain",{side:Y})});Z.add(...W);let H=A0(new Q0,"plant");H.add(H1(m8([[0,0],[0.27,0],[0.35,0.42],[0.41,0.42],[0.41,0.56],[0.33,0.56],[0.31,0.46],[0,0.46]]),_1("#d9683f",0.8)));for(let Y=0;Y<11;Y++){let X=0.7+Y*37%10/14,U=new S8(0.13,X,10,8).translate(0,X/2,0).scale(1,1,0.28),G=U.attributes.position;for(let F=0;F<G.count;F++)G.setZ(F,G.getZ(F)+(G.getY(F)/X)**2*0.26);U.computeVertexNormals();let E=H1(U,_1(Y%2?"#3fa35a":"#5cc06d",0.7),{outline:0.012,at:[0,0.44,0]});E.rotation.set(0.28+Y%3*0.16,Y*2.4,0,"YXZ"),H.add(E)}return H.position.set(-1.6,0.22,0.9),Z.add(H),{root:Z,sky:K,plant:H,curtains:W}}function aK(J){let Z=A0(new Q0,"poster"),$=()=>_1("#fffbe8",0.6,{transparent:!0,opacity:0.8}),K=new n0(2.6,3.72,12,16).translate(1.3,-1.86,0),Q=K.attributes.position;for(let H=0;H<Q.count;H++)Q.setZ(H,0.03+0.09*(-Q.getY(H)/3.72)**6*Math.abs(Q.getX(H)/1.3-1));K.computeVertexNormals(),Z.add(H1(K,_1(null,0.55,{map:l0(J),side:X6}),{outline:0}));let W=H1(new n0(0.62,0.22),$(),{outline:0,cast:!1,at:[2.52,-0.06,0.07],turn:[0,0,-0.7]});return Z.add(H1(new n0(0.62,0.22),$(),{outline:0,cast:!1,at:[0.08,-0.06,0.07],turn:[0,0,0.7]}),W),{root:Z,corner:W}}function rK(){let $=dY(),K=new n0(2.1,1.55,34,26),Q=K.attributes.position;for(let X=0;X<Q.count;X++){let U=Q.getX(X)/1.05,G=Q.getY(X)/0.775,E=Math.max(0,1-Math.abs(G)**5),F=Math.max(0,1-Math.abs(U)**4),N=Math.sin(U*9+G*4)*0.018+Math.sin(U*23-G*13)*0.01;Q.setZ(X,0.3*Math.sqrt(E*F)+N*Math.sqrt(E*F)+0.012),Q.setX(X,Q.getX(X)*(1-0.06*E*(1-G*G)))}let W=K.clone().scale(1,1,-0.75),H=W.index;for(let X=0;X<H.count;X+=3){let U=H.getX(X);H.setX(X,H.getX(X+1)),H.setX(X+1,U)}let Y=JX([K,W]).rotateX(-Math.PI/2);return Y.computeVertexNormals(),$.then((X)=>A0(H1(Y,_1(null,0.28,{map:l0(X),metalness:0.25}),{outline:0.02}),"chips"))}var tK=()=>{let J=new r0(0.2,0.2,0.035,3,4),Z=J.attributes.position;for(let $=0;$<Z.count;$++)Z.setY($,Z.getY($)+Z.getX($)**2*0.9);return J.computeVertexNormals(),J};function eK(J,Z){let $=_1("#d5dae3",0.22,{metalness:0.9}),Q=Z?0.95:1.2,W=new r0(0.33,0.33,Q,40,18,!0),H=m8([[0,-Q/2+0.05],[0.22,-Q/2+0.05],[0.27,-Q/2-0.03],[0.33,-Q/2]]),Y=m8([[0.33,Q/2],[0.29,Q/2+0.06],[0.27,Q/2+0.02],[0,Q/2+0.02]]),X=(G)=>{if(!Z)return G;let E=G.attributes.position;for(let F=0;F<E.count;F++){let N=E.getX(F),O=E.getY(F),M=E.getZ(F),R=Math.atan2(M,N),D=O/Q,z=1-(2*D)**2,I=1-Math.max(0,z)*(0.3+0.16*Math.sin(R*3+D*9)+0.1*Math.sin(R*5-D*14));E.setXYZ(F,N*I+D*0.16,O*0.6+N*0.16,M*I*(1-0.1*z))}return G.computeVertexNormals(),G},U=A0(new Q0,"can",{kind:J,crushed:Z});if(U.add(H1(X(W),_1(null,0.25,{map:l0(cY(J)),metalness:0.55,side:X6}),{outline:0.016})),U.add(H1(X(H),$,{outline:0}),H1(X(Y),$,{outline:0.01})),!Z)U.add(H1(new b6(0.075,0.02,8,20).scale(1,1.4,1).rotateX(Math.PI/2),$,{outline:0,at:[0,Q/2+0.05,0.04]}));return{root:U,height:Z?Q*0.72:Q+0.06,radius:0.33}}function JQ(J,Z){let $=A0(new Q0,"floppy");$.add(H1(R0(1.05,0.07,1.05,0.03),_1(Z,0.5),{outline:0.014}));let K=p8(1,1,nY(J,Z));return K.rotation.x=-Math.PI/2,K.position.y=0.037,$.add(K),$}function ZQ(J,Z,$){let K=A0(new Q0,"gameBox"),[Q,W,H]=[0.34,1.12,0.9];K.add(H1(R0(Q,W,H,0.02),_1(Z,0.4),{outline:0.016}));let Y=l0(iY(J,Z,$));for(let U of[-1,1])K.add(H1(new n0(H-0.03,W-0.03),_1(null,0.35,{map:Y}),{outline:0,at:[U*(Q/2+0.003),0,0],turn:[0,U*Math.PI/2,0]}));let X=p8(W-0.04,Q-0.03,N8(J.toUpperCase(),768,220,{background:Z,color:$,size:128-Math.max(0,J.length-8)*6}),{roughness:0.35});return X.position.z=H/2+0.003,X.rotation.z=-Math.PI/2,K.add(X),K}function $Q(){let J=A0(new Q0,"trophy"),Z=_1("#ffc43d",0.18,{metalness:0.9});J.add(H1(R0(0.62,0.24,0.5,0.04),_1("#3a2417",0.5),{at:[0,-0.4,0],outline:0.014})),J.add(H1(m8([[0,-0.28],[0.2,-0.28],[0.06,-0.16],[0.06,-0.02],[0.24,0.12],[0.32,0.5],[0.28,0.5],[0.2,0.16],[0,0.08]]),Z,{outline:0.014}));for(let K of[-1,1])J.add(H1(new b6(0.14,0.03,10,24),Z,{at:[K*0.36,0.28,0],outline:0.01}));let $=p8(0.5,0.15,N8("BEST NAPPER",512,150,{background:"#ffd873",size:66}));return $.position.set(0,-0.4,0.255),J.add($),J}function KQ(){let J=A0(new Q0,"mouse"),Z=new N6(1,40,28).scale(0.3,0.24,0.46),$=Z.attributes.position;for(let K=0;K<$.count;K++)if($.getY(K)<0)$.setY(K,$.getY(K)*0.3);return Z.computeVertexNormals(),J.add(H1(Z,_1(g8,0.45),{outline:0.016})),J.add(H1(new b6(0.302,0.006,6,40,Math.PI).scale(1,0.72,1),_1("#5b5546",0.8),{outline:0,at:[0,0.01,-0.08]})),J.add(H1(R0(0.012,0.02,0.32,0.004),_1("#5b5546",0.8),{outline:0,at:[0,0.215,-0.24],turn:[0.42,0,0]})),J.add(H1(new r0(0.06,0.06,0.05,18).rotateZ(Math.PI/2),_1("#6b7280",0.6),{outline:0,at:[0,0.2,-0.2]})),J}function QQ(){let J=A0(new Q0,"pad"),Z=p8(2.2,1.7,sY(),{roughness:0.95});return J.add(H1(R0(2.24,0.05,1.74,0.02),_1("#14182c",0.95),{at:[0,0.03,0],outline:0.012})),Z.rotation.x=-Math.PI/2,Z.position.y=0.058,J.add(Z),J}function WQ(){let J=Z6(1024,512,(K,Q,W)=>{K.fillStyle="#e23a6e",K.fillRect(0,0,Q,W);for(let H=0;H<260;H++){let Y=Math.floor(H/20)*1.1,X=H*397%Q,U=H*211%W;K.save(),K.translate(X,U),K.rotate(Y);for(let G=-5;G<6;G++)K.strokeStyle=G%2?"#ff7fa6":"#b81f50",K.lineWidth=7,K.beginPath(),K.moveTo(-120,G*9),K.quadraticCurveTo(0,G*9-34,120,G*9),K.stroke();K.restore()}}),Z=A0(new Q0,"yarn");Z.add(H1(new N6(0.4,40,28),_1(null,0.95,{map:l0(J),bumpMap:l0(J),bumpScale:3}),{outline:0.02}));let $=new F9([[0.3,0.26,0],[0.42,0.1,0.12],[0.45,-0.12,0.05],[0.34,-0.22,-0.12]].map((K)=>new g(...K)));return Z.add(H1(new N9($,20,0.026,8),_1("#ff7fa6",0.95),{outline:0.01})),Z}var WX={w:2.05,h:0.17,d:1.85};function HQ(J,Z,$){let{w:K,h:Q,d:W}=WX,H=A0(new Q0,"case",{site:J}),Y=_1("#17191f",0.35);H.add(H1(R0(K,0.08,W,0.025),Y,{at:[0,-Q/2+0.04,0],outline:0.018})),H.add(H1(new r0(0.1,0.1,0.06,24),_1("#3a3f4c",0.4),{at:[0.06,0,0],outline:0}));let X=new Q0;X.position.set(-K/2,-Q/2+0.08,0),X.add(H1(R0(K,Q-0.08,W,0.02),new f8({color:"#dfe9f5",transparent:!0,opacity:0.1,roughness:0.05}),{at:[K/2,(Q-0.08)/2,0],outline:0.016})),X.add(H1(R0(0.2,Q-0.078,W+0.002,0.02),Y,{at:[0.1,(Q-0.08)/2,0],outline:0}));let U=H1(new n0(K-0.22,W-0.05),new f8({map:l0(Z),roughness:0.55,clearcoat:0.5,clearcoatRoughness:0.25,envMapIntensity:0.55}),{outline:0,cast:!1,at:[K/2+0.1,Q-0.07,0],turn:[-Math.PI/2,0,0]});X.add(U);let G=p8(W-0.1,0.14,N8(J.title.toUpperCase(),768,64,{background:"#17191f",color:"#fff",size:48}));G.rotation.set(-Math.PI/2,0,Math.PI/2),G.position.set(0.1,Q-0.075,0),X.add(G),H.add(X);let E=new Q0,F=l0(gY(J,$));return E.add(H1(new E9(0.8,72).rotateX(-Math.PI/2),new f8({map:F,alphaTest:0.5,roughness:0.18,metalness:0.25,clearcoat:1,iridescence:0.6}),{outline:0,at:[0,0.012,0]})),E.add(H1(new E9(0.8,72).rotateX(Math.PI/2),new f8({alphaMap:F,map:F,alphaTest:0.5,color:"#dfe6ff",roughness:0.08,metalness:0.9,iridescence:1}),{outline:0})),E.position.set(0.06,0.012,0),E.visible=!1,H.add(E),{root:H,lid:X,disc:E}}var YQ=(J,Z="#3b3a3a",$=0.035)=>H1(new N9(new F9(J.map((K)=>new g(...K))),48,$,8),_1(Z,0.6),{outline:0}),aJ=(J,Z,$,K,Q)=>H1(new y6(J,Z,$),K,{at:Q,outline:0});var V5={};VQ(V5,{unlock:()=>x7,tray:()=>L5,thud:()=>$7,spin:()=>eJ,setMuted:()=>GQ,playTune:()=>RQ,paper:()=>I9,muted:()=>Z8,meow:()=>Nq,key:()=>NQ,grumble:()=>Oq,fizz:()=>OQ,degauss:()=>tJ,crunch:()=>rJ,clink:()=>DQ,click:()=>$8,chirp:()=>Dq,chime:()=>B9,boing:()=>JZ,beep:()=>b7});var u0,z9,UQ,Z8=!1;try{Z8=localStorage.muted==="1"}catch{}function GQ(J){Z8=J;try{localStorage.muted=J?"1":"0"}catch{}if(z9)z9.gain.value=J?0:0.35}function x7(){if(!u0){u0=new AudioContext,z9=u0.createGain(),z9.gain.value=Z8?0:0.35,z9.connect(u0.destination),UQ=u0.createBuffer(1,u0.sampleRate,u0.sampleRate);let J=UQ.getChannelData(0);for(let Z=0;Z<J.length;Z++)J[Z]=Math.random()*2-1}if(u0.state==="suspended")u0.resume()}function EQ(J,Z,$,K){let Q=u0.createGain();return Q.gain.setValueAtTime(0.0001,K),Q.gain.exponentialRampToValueAtTime(J,K+Z),Q.gain.exponentialRampToValueAtTime(0.0001,K+$),Q.connect(z9),Q}function e6(J,Z,$,K,Q=0.3,W=0){if(!u0||Z8)return;let H=u0.currentTime+W,Y=u0.createOscillator();Y.type=J,Y.frequency.setValueAtTime(Z,H),Y.frequency.exponentialRampToValueAtTime($,H+K),Y.connect(EQ(Q,0.005,K,H)),Y.start(H),Y.stop(H+K)}function J8(J,Z,$,K,Q=0.3,W=0,H=1){if(!u0||Z8)return;let Y=u0.currentTime+W,X=u0.createBufferSource(),U=u0.createBiquadFilter();X.buffer=UQ,X.loop=!0,U.type=J,U.Q.value=H,U.frequency.setValueAtTime(Z,Y),U.frequency.exponentialRampToValueAtTime($,Y+K),X.connect(U).connect(EQ(Q,0.004,K,Y)),X.start(Y,Math.random()*0.5),X.stop(Y+K)}function FQ(J,Z,$){if(!u0||Z8)return;let K=u0.currentTime,Q=u0.createOscillator(),W=u0.createBiquadFilter();Q.type="sawtooth",W.type="bandpass",W.Q.value=2.5,J.forEach(([H,Y,X],U)=>{let G=U?"exponentialRampToValueAtTime":"setValueAtTime";Q.frequency[G](Y,K+H*Z),W.frequency[G](X,K+H*Z)}),Q.connect(W).connect(EQ($,0.06,Z,K)),Q.start(K),Q.stop(K+Z)}var NQ=()=>{J8("bandpass",2600,1500,0.035,0.5,0,2),e6("square",190,110,0.03,0.08)},$8=()=>J8("bandpass",3600,2400,0.025,0.5,0,3),$7=(J=1)=>{e6("sine",150,60,0.12,Math.min(0.5,0.12*J)),J8("lowpass",900,200,0.08,Math.min(0.4,0.1*J))},DQ=(J=1)=>{e6("triangle",2100,1500,0.12,Math.min(0.25,0.06*J)),e6("sine",3300,2900,0.08,Math.min(0.15,0.04*J))},rJ=()=>{for(let J=0;J<5;J++)J8("highpass",2500,4500,0.05,0.35,J*0.045)},OQ=()=>J8("highpass",7000,3000,0.9,0.25),b7=(J=880)=>e6("square",J,J,0.09,0.09),tJ=()=>{e6("sawtooth",62,50,0.9,0.3),J8("lowpass",300,80,0.7,0.3)},L5=()=>{J8("bandpass",500,800,0.45,0.25,0,4),e6("sawtooth",90,120,0.45,0.06)},eJ=()=>{J8("bandpass",300,2400,1.8,0.2,0,3);for(let J=0;J<7;J++)J8("bandpass",1400,900,0.03,0.4,0.5+J*0.17+Math.random()*0.08,5)},I9=()=>J8("bandpass",3000,5200,0.16,0.3,0,0.8),JZ=()=>e6("sine",240,560,0.16,0.2),B9=()=>[523,659,784,1047].forEach((J,Z)=>e6("triangle",J,J,0.5,0.16,Z*0.09)),Nq=()=>FQ([[0,520,700],[0.25,820,1700],[0.6,700,1200],[1,430,600]],0.55,0.8),Dq=()=>FQ([[0,600,1200],[0.5,950,2000],[1,1150,2200]],0.2,0.6),Oq=()=>FQ([[0,300,600],[0.4,380,1000],[1,190,450]],0.65,0.9);function RQ(J){let Z=[0,7,12,7,3,10,15,10,-2,5,10,5,2,9,14,9],$=[0,0,3,3,-2,-2,2,2],K=0,Q=setInterval(()=>{let W=330*2**(Z[K%16]/12);if(e6("square",W,W,0.12,0.06),K%2===0){let H=82.5*2**($[(K>>1)%8]/12);e6("triangle",H,H,0.2,0.22),J8(K%4?"highpass":"lowpass",K%4?6000:200,K%4?5000:60,0.07,0.25),J()}K++},140);return()=>clearInterval(Q)}var HX=[246,148,56],qQ=[202,94,22],YX=[255,241,220],{lerp:$6,clamp:z5,damp:ZZ}=s6;function XX(J){return l0(Z6(512,256,(K)=>{let Q=K.createImageData(512,256);for(let W=0,H=0;W<256;W++){let Y=(W+0.5)/256*Math.PI;for(let X=0;X<512;X++,H+=4){let U=(X+0.5)/512*Math.PI*2,G=J(-Math.cos(U)*Math.sin(Y),Math.cos(Y),Math.sin(U)*Math.sin(Y)),E=Math.sin(X*12.9+W*78.2)*43758.5%1*7;Q.data.set([G[0]+E,G[1]+E,G[2]+E,255],H)}}K.putImageData(Q,0,0)}))}var Rq=()=>XX((J,Z,$)=>{if(-0.8*Z+0.6*$>0.7+0.05*Math.sin(J*14))return YX;let K=Math.sin($*11+Math.sin(J*5)*0.5);return Z>-0.35&&K>0.62+(0.35-Math.min(0.35,Z+0.35))?qQ:HX}),qq=()=>XX((J,Z,$)=>{if($>0&&(J/0.52)**2+((Z+0.42)/0.4)**2<1)return YX;if($>-0.3&&Z>0.42&&[0,0.24,-0.24].some((K)=>Math.abs(J-K*(1.3-Z*0.3))<0.055*(1.7-Z)))return qQ;if(Math.abs(J)>0.72&&$>-0.2&&$<0.62&&Math.abs(Math.sin(Z*11+0.6))>0.86&&Z<0.3&&Z>-0.5)return qQ;return HX}),Mq=()=>l0(Z6(256,256,(J)=>{let Z=J.createLinearGradient(0,40,0,220);Z.addColorStop(0,"#1f8a35"),Z.addColorStop(0.45,"#53d04c"),Z.addColorStop(1,"#b8ff7a"),J.fillStyle=Z,J.fillRect(0,0,256,256)}));function UX(){let J=_1("#f69438",0.85),Z=_1("#ca5e16",0.85),$=_1("#fff1dc",0.85),K=_1("#f28f95",0.6),Q=_1("#17181d",0.25),W=(q,V,A,j,S=0.022)=>H1(new N6(1,40,28).scale(q,V,A),j,{outline:S}),H=(q,V,A,j)=>(q.position.set(V,A,j),q),Y=new Q0,X=new Q0,U=new Q0,G=new Q0;Y.add(X),X.add(U,G),U.add(W(0.68,0.64,0.9,_1(null,0.9,{map:Rq()}))),G.add(W(0.68,0.57,0.58,_1(null,0.9,{map:qq()})));for(let q of[-1,1]){G.add(H(W(0.2,0.15,0.15,$,0),q*0.12,-0.2,0.49));let V=H(new Q0,q*0.4,0.4,-0.02);V.add(H(H1(new S8(0.27,0.52,28).scale(1,1,0.55),J,{outline:0.022}),0,0.2,0)),V.add(H(H1(new S8(0.17,0.36,24).scale(1,1,0.4),K,{outline:0}),0,0.17,0.09)),V.name=`ear${q}`,G.add(V);for(let A=0;A<3;A++){let j=H(H1(new r0(0.007,0.003,0.55,5).translate(0,0.27,0),Q,{outline:0,cast:!1}),q*0.27,-0.17-A*0.045,0.52);j.rotation.set(0.35,0,-q*(1.35+A*0.17)),G.add(j)}for(let A=0;A<2;A++){let j=H(H1(new S8(0.09,0.26,12),J,{outline:0.02}),q*0.63,-0.1-A*0.13,0.05);j.rotation.z=-q*(1.75+A*0.3),G.add(j)}}G.add(H(W(0.16,0.1,0.12,$,0),0,-0.34,0.41)),G.add(H(W(0.065,0.045,0.045,K,0.012),0,-0.1,0.62));let E=new Q0;for(let q of[-1,1])E.add(H(H1(new b6(0.075,0.011,8,20,Math.PI),Q,{outline:0,cast:!1}),q*0.075,-0.2,0.625));E.children.forEach((q)=>q.rotation.z=Math.PI);let F=H(W(0.13,0.14,0.09,_1("#7a1f2b",0.6),0.014),0,-0.29,0.53);F.add(H(W(0.08,0.05,0.05,K,0),0,-0.07,0.05)),G.add(E,F);let N=Mq(),O=[-1,1].map((q)=>{let V=H(new Q0,q*0.255,0.07,0.485);V.rotation.set(-0.08,q*0.34,0),V.scale.z=0.62,V.add(H(W(0.218,0.24,0.17,Q,0),0,0,-0.028)),V.add(W(0.195,0.215,0.18,_1(null,0.45,{map:N,envMapIntensity:0.3}),0.03));let A=H(W(0.1,0.135,0.05,Q,0),0,0,0.152),j=H1(new N6(0.222,28,14,0,Math.PI*2,0,Math.PI/2),J,{outline:0});return A.add(H(H1(new N6(0.042,12,10),new w8({color:"#fff"}),{outline:0,cast:!1}),-0.035,0.05,0.05)),V.add(A,j),G.add(V),{eye:V,pupil:A,lid:j,side:q}}),M=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([q,V])=>{let A=new Q0;A.add(H(H1(new B7(0.17,0.32,6,18),J,{outline:0.022}),0,-0.2,0)),A.add(H(W(0.2,0.14,0.26,$),0,-0.46,0.06));for(let S of[-0.07,0.07])A.add(H(H1(new B7(0.009,0.08,3,6),Q,{outline:0,cast:!1}),S,-0.45,0.315));let j=V<0?H(W(0.3,0.38,0.42,J),0,-0.02,0):null;if(j)A.add(j);return X.add(A),{pivot:A,side:q,front:V,haunch:j}}),R=new Q0,D=[],z=R;for(let q=0;q<9;q++){let V=new Q0;V.position.y=q?0.17:0,V.add(H(H1(new B7(0.115-q*0.003,0.15,6,16),q>7?$:q%2?Z:J,{outline:0.022}),0,0.08,0)),z.add(V),D.push(V),z=V}X.add(R);let I=H(new Q0,0,-0.56,0.74);G.add(I),Y.traverse((q)=>q.userData.action="cat");let L={sit:1,phase:0,speed:0,excited:0,angry:0,yaw:0,pitch:0,blink:0,nextBlink:2,talk:0,squish:0,reach:0},k={sit:1,speed:0,excited:0,angry:0},B=new g;return{root:Y,goal:k,mouthPoint:I,pose:L,talk(q="meow"){L.talk=q==="grumble"?0.75:0.6,V5[q]()},squish(){L.squish=1},update(q,V,A,j){for(let L1 of["sit","excited","angry"])L[L1]=ZZ(L[L1],k[L1],9,q);L.speed=ZZ(L.speed,k.speed,12,q),L.phase+=q*(4+L.speed*3.1)*(L.speed>0.1?1:0),L.talk=Math.max(0,L.talk-q),L.squish=Math.max(0,L.squish-q*2.4);let{sit:S,excited:v,angry:f}=L,T=z5(L.speed/5,0,1),y=j?0:1,s=Math.sin(V*2.1)*0.012*y,h=Math.sin(V*17)*0.07*v*(1-T)*y,n=Math.abs(Math.sin(L.phase))*0.13*T;X.position.y=n,X.rotation.z=h*0.5;let c=Math.sin(L.squish*Math.PI*3)*L.squish*0.12;X.scale.set(1+c,1-c,1+c),U.position.set(h*0.6,$6(0.76,0.82,S)+s,$6(0,-0.12,S)),U.rotation.x=$6(Math.sin(L.phase*2)*0.05*T,-0.92,S),U.scale.set(1+s+S*0.09,1+s,1-S*0.06),G.position.set(0,$6(1.24,1.72,S)+s*1.6+Math.sin(L.phase*2)*0.03*T,$6(0.86,0.36,S)),M.forEach(({pivot:L1,side:T1,front:V1,haunch:H0},n1)=>{let d1=Math.sin(L.phase+(n1===0||n1===3?0:Math.PI))*0.85*T;if(V1>0)L1.position.set(T1*$6(0.31,0.25,S),0.6,$6(0.5,0.42,S)),L1.rotation.x=d1;else L1.position.set(T1*$6(0.33,0.5,S),$6(0.6,0.36,S),$6(-0.46,-0.12,S)),L1.rotation.x=$6(d1,-1.25,S),L1.rotation.y=$6(0,T1*0.42,S),H0.scale.setScalar($6(0.72,1,S))});let i=(v*7+f*9+1.7)*y;R.position.set(0,$6(0.92,0.24,S),$6(-0.78,-0.72,S)),R.rotation.set($6(-0.7,-1.45,S),0,$6(0,-0.95,S)),D.forEach((L1,T1)=>{L1.rotation.z=Math.sin(V*i-T1*0.55)*(0.09+v*0.1+f*0.12)*y-S*(T1>1?0.13:0),L1.rotation.x=$6(0.12+v*0.03,T1>3?0.3:0.08,S)}),B.copy(A),X.worldToLocal(B).sub(G.position);let Z1=Math.atan2(B.x,B.z),q1=Math.atan2(-B.y,Math.hypot(B.x,B.z));if(L.yaw=ZZ(L.yaw,z5(Z1,-0.95,0.95)*0.8,6,q),L.pitch=ZZ(L.pitch,z5(q1,-0.5,0.75)*0.7,6,q),G.rotation.set(L.pitch,L.yaw,h*0.6+Math.sin(V*0.9)*0.025*y),V>L.nextBlink)L.blink=1,L.nextBlink=V+2+Math.random()*4;L.blink=Math.max(0,L.blink-q*6);let J1=Math.sin(L.blink*Math.PI),X1=L.squish>0&&f<0.3?1:0;for(let{eye:L1,pupil:T1,lid:V1,side:H0}of O){let n1=z5((Z1-L.yaw)*0.11,-0.065,0.065)-H0*0.02,d1=z5((L.pitch-q1)*0.1,-0.055,0.055);T1.position.set(n1,d1,0.152-(Math.abs(n1)+Math.abs(d1))*0.22),T1.scale.setScalar(1+v*0.28-f*0.32),L1.scale.x=L1.scale.y=1+v*0.09,V1.rotation.x=$6(-0.98+f*1.08,1.42,Math.max(J1,X1*0.9)),V1.rotation.z=H0*f*0.42}for(let L1 of[-1,1]){let T1=G.getObjectByName(`ear${L1}`),V1=Math.max(0,Math.sin(V*0.8+L1)-0.985)*14*y;T1.rotation.z=-L1*(0.33+f*0.75+V1),T1.rotation.x=-0.1-f*0.55+v*0.12}let P1=L.talk>0?Math.sin(Math.min(1,L.talk/0.5)*Math.PI):0;F.visible=P1>0.05,F.scale.set(1,Math.max(0.1,P1),1),E.visible=!F.visible,E.scale.y=1-f*1.7,E.position.y=-f*0.37}}}var{clamp:MQ,damp:Lq,lerp:Vq}=s6,GX=7.2,zq=1.05;function EX({cat:J,toy:Z,home:$,area:K,keyboard:Q,body:W,say:H,walkOnKeys:Y}){let X=$.clone(),U=new g(MQ($.x,-K.x,K.x),0,K.near+0.3),G=new g,E=new g,F=X.clone(),N="home",O=0,M=null,R=!1,D=0,z=0,I=0,L=!1,k=!1,B=0,q=0,V=(f,T,y,s)=>{M={from:X.clone(),to:f.clone(),height:T,seconds:y,time:0,then:s}},A=(f,T,y=12)=>{let s=s6.euclideanModulo(f-O+Math.PI,Math.PI*2)-Math.PI;O+=s*(1-Math.exp(-y*T))},j=()=>{J.talk("chirp"),V(U,0.9,0.55,()=>{N="chase",I=0})};function S(f,T,y,s=0.12){G.set(MQ(f,-K.x,K.x),0,MQ(T,K.near,K.far));let h=G.x-X.x,n=G.z-X.z,c=Math.hypot(h,n);if(c<s)return J.goal.speed=0,!0;let i=Math.min(c,GX*y*Math.min(1,0.35+c));return X.x+=h/c*i,X.z+=n/c*i,A(Math.atan2(h,n),y),J.goal.speed=GX*Math.min(1,0.35+c),!1}function v(){R=!0,k=!1,Z.carry(!0),J.talk("chirp"),H(["Got it!","Mine!","Yoink!"][Math.floor(Math.random()*3)]),N="carry"}return{get holding(){return R},get mode(){return M?"leap":N},position:X,grab(){if(L=!0,k=!0,z=0,R){if(R=!1,Z.carry(!1),D=1.7,J.talk("grumble"),H(["Hey!!","Rude.","Give it back!"][Math.floor(Math.random()*3)]),N==="carry")N="chase"}else J.talk("chirp"),H("!")},release(){L=!1,z=0,I=0},reset(){if(R)Z.carry(!1);if(R=k=L=!1,D=0,N!=="home"||M)M=null,N="return"},update(f){let T=Z.body.position,{goal:y}=J;if(D=Math.max(0,D-f),z+=f,y.angry=D>0.25?1:0,y.excited=k&&!D?1:0,M){M.time+=f;let h=Math.min(1,M.time/M.seconds);if(X.lerpVectors(M.from,M.to,h),X.y=Vq(M.from.y,M.to.y,h)+Math.sin(h*Math.PI)*M.height,y.sit=0,y.speed=3,Math.hypot(M.to.x-M.from.x,M.to.z-M.from.z)>0.2)A(Math.atan2(M.to.x-M.from.x,M.to.z-M.from.z),f,16);if(h===1){let{then:n}=M;M=null,n()}}else if(N==="home"){if(X.copy($),A(0,f,8),y.speed=0,y.sit=k&&!D?0.45:1,k&&!D&&z>(L?1.5:0.25))j()}else if(N==="chase")if(y.sit=0,!k)N="return";else if(D)y.speed=0,y.sit=0.8,A(Math.atan2(T.x-X.x,T.z-X.z),f);else if(T.y<-0.6)y.speed=0,y.sit=1;else{let h=Math.hypot(T.x-X.x,T.z-X.z),n=S(T.x,T.z,f,L?0.9:0.75);if(n)A(Math.atan2(T.x-X.x,T.z-X.z),f);if(L){if(q-=f,n&&q<0)q=0.7+Math.random()*0.7,V(X,0.75,0.42,()=>{})}else if(I=n?I+f:0,h<zq&&T.y<1.3||I>0.9)v()}else if(y.sit=0,S(U.x,U.z,f))V($,1.1,0.6,()=>{N="home",z=0});if(!M&&N!=="home"){let h=Math.abs(X.x-Q.x)<Q.w&&Math.abs(X.z-Q.z)<Q.d;if(X.y=Lq(X.y,h?0.42:0,16,f),B-=f,h&&y.speed&&B<0)B=0.11,Y(X)}J.root.position.copy(X),J.root.rotation.y=O;let s=N!=="home"&&X.y<1.2;if(W.velocity.set((X.x-F.x)/f,0,(X.z-F.z)/f),W.position.set(X.x,s?X.y+0.6:-50,X.z),F.copy(X),R)J.mouthPoint.getWorldPosition(E),Z.follow(E,f)}}}var{clamp:k9,damp:K7,lerp:$Z}=s6,l8=document.documentElement,P6=document.querySelector("#room"),h7=document.querySelector("#tip"),LQ=document.querySelector("#bubble"),KZ=matchMedia("(prefers-reduced-motion:reduce)").matches,NX=()=>innerWidth/innerHeight<0.95,QZ=1,I5=2,FX=4,WZ=8,B5=16,m6=NX(),O6=m6?{desk:[5.2,8.2],monitor:[1.05,-1.95],tower:[-2.35,-1.75,-0.16],poster:[-3.5,9.15],window:[1.75,5.2,0.86],keyboard:[0.1,1.35],sill:1.75,cases:[[-1.15,4.65],[1.15,4.7],[-1.15,6.75],[1.15,6.8]],yarn:[2.55,2.95],items:{chips:[-2.35,-1.6,4.62],volt:[3.3,0.35],cola:[0.35,2.95],frag:[-2.75,5.9],floppies:[2.9,5.7]},look:[0,3.05,0],pitch:0.44,half:3.95,up:[-2.2,9.6]}:{desk:[11.5,5.2],monitor:[0,-1.95],tower:[-4.75,-1.85,-0.3],poster:[-9,6.95],window:[6.6,2.75,1],keyboard:[0,1],sill:7.3,cases:[[-5,3.45],[-1.75,3.6],[1.6,3.55],[4.9,3.5]],yarn:[7.3,2.1],items:{chips:[-7.4,1],volt:[5.5,-0.75],cola:[-4.2,1.35],frag:[6.1,0.9],floppies:[-7.6,-1.6]},look:[0,2.55,0],pitch:0.4,half:8.9,up:[-1.6,6.7]};async function Iq(){await xY();let[J,Z,$,...K]=await Promise.all([Promise.all(h8.map(bY)),Promise.all(h8.map(hY)),pY(),...["sunset","night","day"].map(mY)]),Q=Object.fromEntries(h8.map((x,o)=>[x.id,Z[o]])),W=new MK({canvas:P6,antialias:!0,powerPreference:"high-performance"});W.shadowMap.enabled=!0,W.shadowMap.type=D7,W.toneMapping=i9;let H=new X9;H.background=new U0("#8394d4"),H.environment=new D9(W).fromScene(new LK,0.04).texture,H.environmentIntensity=0.42;let Y=new wJ("#fff1e2","#7d6a9a",0.95),X=new vJ("#fff0dc",2.3);X.position.set(m6?-4:-6,12,10),X.castShadow=!0,X.shadow.mapSize.set(2048,2048),X.shadow.radius=4,X.shadow.bias=-0.0004,X.shadow.normalBias=0.03,Object.assign(X.shadow.camera,{left:-13,right:13,top:12,bottom:-9,near:1,far:36});let U=new w7("#4f8dff",5,7),G=new w7("#2f9dff",9,5);H.add(Y,X,U,G);let E=new q6(30,1,0.1,80),F=new bK({gravity:new _(0,-26,0)}),N=new v7("item");F.allowSleep=!0,F.solver.iterations=14,F.addContactMaterial(new f7(N,N,{friction:0.42,restitution:0.22}));let O=new v7("yarn");F.addContactMaterial(new f7(O,N,{friction:0.5,restitution:0.62}));let M=(x,o,Y1,O1,l1,D0,C1=0)=>{let O0=new x1({mass:0,material:N,collisionFilterGroup:QZ});return O0.addShape(new _6(new _(x/2,o/2,Y1/2))),O0.position.set(O1,l1,D0),O0.quaternion.setFromEuler(0,C1,0),F.addBody(O0),O0},R=[],D=[],z=new Set,I=[],L=(x,o=0,Y1=0,O1=0)=>{return x.position.set(o,Y1,O1),H.add(x),D.push(x),x},k=(x,o,Y1=(O1)=>O1*O1*(3-2*O1))=>new Promise((O1)=>z.add({time:0,seconds:x,step:o,ease:Y1,done:O1})),B=(x,o=190,Y1=9)=>{let O1={value:0,speed:0,target:0,apply:x,stiffness:o,friction:Y1};return I.push(O1),O1};function q(x,{shape:o,mass:Y1,position:O1,turn:l1=[0,0,0],kind:D0=I5,hits:C1=QZ|I5|FX|WZ|B5,voice:O0="thud",offset:H6}){let R6=new x1({mass:Y1,material:D0===B5?O:N,collisionFilterGroup:D0,collisionFilterMask:C1,linearDamping:0.12,angularDamping:D0===B5?0.35:0.3});R6.addShape(o,H6),R6.sleepSpeedLimit=0.25,R6.sleepTimeLimit=0.4;let A9={position:new _(...O1),quaternion:new M6().setFromEuler(new B6(...l1))},T9={object:x,body:R6,home:A9,lost:0};return R6.position.copy(A9.position),R6.quaternion.copy(A9.quaternion),R6.addEventListener("collide",({contact:w9})=>{let A5=Math.abs(w9.getImpactVelocityAlongNormal());if(A5>2.2&&K8)V5[O0](A5/5)}),x.traverse((w9)=>w9.userData.item=T9),F.addBody(R6),H.add(x),R.push(T9),T9}let[V,A]=O6.desk,j=aJ(60,34,0.4,_1(null,0.95,{map:uY()}),[0,6,-4.2]);j.userData.action="wall";let S=new Q0,v=l0(lY()),f=aJ(V*2,0.5,A+4,_1(null,0.55,{map:v}),[0,-0.25,(A-4)/2]);f.userData.action="desk",S.add(f,H1(R0(V*2+0.2,0.62,0.3,0.12),_1("#8f5426",0.5),{at:[0,-0.27,A]})),L(j).position.set(0,6,-4.2),L(S),M(V*2,6,A+4.1,0,-3,(A-4)/2),M(60,40,4,0,10,-6),M(V*2,0.3,0.2,0,0.1,A-0.1);for(let x of[-1,1])M(0.2,0.3,A+4,x*(V-0.1),0.1,(A-4)/2);let T=aY(Q),y=dK(T.material),[s,h]=O6.monitor;L(y.root,s,0,h),M(4.7,4.7,2.4,s,2.45,h-0.4),U.position.set(s,2.9,h+2.2);let n=[`feed
cat!!`,`already
fed him`,`he is
lying`,`feed cat
AGAIN`],c=0;y.write(n[0]);let i=cK(),[Z1,q1,J1]=O6.tower;L(i.root,Z1,0,q1).rotation.y=J1;let X1=M(2.25,4.3,3.7,Z1,2.15,q1,J1);G.position.set(Z1+1.9,2.1,q1+0.6);let P1=nK(),[L1,T1]=O6.keyboard;L(P1.root,L1,0.02,T1),M(5.5,0.42,1.95,L1,0.2,T1);let V1=Object.fromEntries(P1.keys.map((x)=>[x.code,x]));L(YQ([[L1+0.4,0.12,T1-0.9],[L1+0.7,0.05,T1-1.35],[L1-1.7,0.05,T1-1.5],[L1-2.5,0.05,T1-3]],"#cbbd98",0.045));let H0=[],n1;if(!m6){for(let x of[-2.95,2.95]){let o=sK();L(o.root,x,0,-1.9).rotation.y=-x*0.05,M(0.95,1.95,1,x,0.97,-1.9),H0.push(o)}n1=iK(),L(n1.root,4.25,0,-2.6),M(0.9,2.4,0.9,4.25,1.2,-2.6),L(QQ(),4.3,0,1.1).rotation.y=-0.06}let d1=K.map(l0),F0=oK(d1[0]),[K1,N1,E1]=O6.window;L(F0.root,K1,N1,-3.98).scale.setScalar(E1),M(5.1*E1,0.24*E1,1.75*E1,K1,N1+0.1*E1,-3.98+0.85*E1);let f1=aK($);L(f1.root,O6.poster[0],O6.poster[1],-3.97).scale.setScalar(0.94);let{items:S1}=O6,s1=[S1.chips[0],S1.chips[2]??0.32,S1.chips[1]],c1=q(await rK(),{shape:new _6(new _(1,0.24,0.74)),mass:0.5,position:s1,turn:[0,0.25,0],voice:"crunch"});for(let[x,o,Y1,O1]of[["volt",!1,S1.volt,[0,0.4,0]],["cola",!0,S1.cola,[0,0.7,0]],["frag",!0,S1.frag,[0,2.6,0]]]){let l1=eK(x,o),D0=o?new _6(new _(0.29,l1.height/2,0.27)):new xK(l1.radius,l1.radius,l1.height,14);q(l1.root,{shape:D0,mass:o?0.18:0.6,position:[Y1[0],l1.height/2+0.03,Y1[1]],turn:O1,voice:"clink"})}[["MAPS","#26282f"],[`cat
pics`,"#2f6fe8"],[`DO NOT
EAT`,"#e2433a"]].forEach(([x,o],Y1)=>q(JQ(x,o),{shape:new _6(new _(0.53,0.05,0.53)),mass:0.2,position:[S1.floppies[0]+(Y1-1)*0.06,0.06+Y1*0.11,S1.floppies[1]],turn:[0,0.3-Y1*0.34,0],voice:"click"}));let $0;if(!m6)$0=q(KQ(),{shape:new _6(new _(0.28,0.12,0.42)),mass:0.35,position:[5.05,0.19,1.25],turn:[0,0.22,0],voice:"click",offset:new _(0,0.05,0)});if(!m6)L(new Q0,0,5.62,-3.3).add(H1(R0(5.4,0.16,1.25,0.05),_1("#a8683a",0.5)),...[-2.1,2.1].map((x)=>H1(R0(0.12,0.5,0.8,0.04),_1("#8f5426",0.5),{at:[x,-0.3,-0.2],outline:0.014}))),M(5.4,0.16,1.25,0,5.62,-3.3),[["Half Nap","#d9581f","#ffe1b0"],["Meow of Duty","#3d5230","#e8f0c8"],["The Purrs","#1f8a5a","#c9ffd8"],["Cat Strike","#23407c","#ffcf4a"],["Tomb Napper","#7c5a1f","#ffeab8"],["Need for Feed","#a3182f","#ffffff"]].forEach(([x,o,Y1],O1)=>q(ZQ(x,o,Y1),{shape:new _6(new _(0.17,0.56,0.45)),mass:0.4,position:[-2.1+O1*0.4,6.27,-3.3],voice:"thud"})),q($Q(),{shape:new _6(new _(0.31,0.51,0.25)),mass:0.8,position:[1.55,6.23,-3.25],turn:[0,-0.2,0],voice:"clink"});let Y0=[],z0=tK(),m=_1("#ffb03a",0.85),I0=q(WQ(),{shape:new sJ(0.4),mass:0.28,position:[O6.yarn[0],0.42,O6.yarn[1]],kind:B5,hits:QZ|I5|WZ,voice:"boing"});I0.carry=(x)=>{I0.body.type=x?x1.KINEMATIC:x1.DYNAMIC,I0.body.collisionResponse=!x,I0.body.velocity.setZero(),I0.body.wakeUp()},I0.follow=(x,o)=>{let{position:Y1}=I0.body,O1=1-Math.exp(-22*o);Y1.set($Z(Y1.x,x.x,O1),$Z(Y1.y,x.y,O1),$Z(Y1.z,x.z,O1))};let{CASE:e1}=XQ,w0=h8.map((x,o)=>{let Y1=HQ(x,J[o],Z[o]),[O1,l1]=O6.cases[o],D0=q(Y1.root,{shape:new _6(new _(e1.w/2,e1.h/2,e1.d/2)),mass:0.45,position:[O1,e1.h/2+0.01,l1],turn:[0,[0.13,-0.09,0.07,-0.14][o],0],kind:WZ,hits:QZ|I5|WZ|B5,voice:"click"}),C1=H1(R0(e1.w,e1.h,e1.d),_1("#fff"),{outline:0});return C1.visible=!1,Object.assign(C1.userData,{action:"case",site:x,item:D0}),H.add(C1),D.push(C1),Object.assign(D0,Y1,{site:x,stand:C1,lift:0,thrown:!1}),D0.body.addEventListener("collide",({body:O0})=>{if(O0===X1&&D0.thrown)b1(x)}),D0});for(let x of R)D.push(x.object);let G1=UX(),B0=new g(O6.sill,N1+0.23*E1,-3.98+0.95*E1),o1=new x1({mass:0,type:x1.KINEMATIC,material:N,collisionFilterGroup:FX,collisionFilterMask:I5});o1.addShape(new sJ(0.62)),F.addBody(o1),L(G1.root),G1.root.scale.setScalar(m6?0.86:0.98);let r1=0,b0=(x)=>{LQ.textContent=x,r1=1.3},w=EX({cat:G1,toy:I0,home:B0,area:{x:V-1.2,near:m6?0.7:0.55,far:A-0.7},keyboard:{x:L1,z:T1,w:2.9,d:1.15},body:o1,say:b0,walkOnKeys(x){let o,Y1=1/0;for(let O1 of P1.keys){let l1=Math.hypot(O1.cap.position.x+L1-x.x,O1.cap.position.z+T1-x.z)+Math.random()*0.5;if(l1<Y1)Y1=l1,o=O1}$1(o)}}),C=Object.fromEntries("`~1!2@3#4$5%6^7&8*9(0)-_=+[{]}\\|;:'\",<.>/?".match(/../g).map(([x,o])=>[x,o])),u={Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Space:" ",NumpadDivide:"/",NumpadMultiply:"*",NumpadSubtract:"-",NumpadAdd:"+",NumpadDecimal:"."},W1=!1;function $1(x,o=!1){x.down=1,NQ();let{code:Y1}=x,O1=/^Key(.)$/.exec(Y1)?.[1],l1=/(?:Digit|Numpad)(\d)$/.exec(Y1)?.[1];if(O1)T.type(o!==W1?O1:O1.toLowerCase());else if(l1??u[Y1]){let D0=l1??u[Y1];T.type(o&&!Y1.startsWith("Numpad")?C[D0]??D0:D0)}else if(Y1==="Backspace"||Y1==="Delete")T.erase();else if(Y1==="CapsLock")W1=!W1,P1.lamps[1].material.emissiveIntensity=W1?2.2:0.15;else if(Y1==="Enter"||Y1==="NumpadEnter")M1(T.enter());else if(Y1==="Escape")T.degauss();else if(/^F\d/.test(Y1))b7(300+Number(Y1.slice(1))*70),T.degauss()}function M1(x){if(!x)return;let o=T.find(x);if(o)return b1(o);if(x==="help")T.say("dir, meow, tidy, day, night, or a site name");else if(x==="dir")T.say(h8.map((Y1)=>Y1.id).join("   "));else if(x==="meow")w1(),T.say("meow.");else if(x==="tidy")P9();else if(x==="day"||x==="night"||x==="sunset")e(["sunset","night","day"].indexOf(x)),T.say(`It is ${x} now.`);else b7(220),T.say(`"${x}" not found. Try help.`)}let B1=[["#fff1e2","#7d6a9a",0.95,"#fff0dc",2.3],["#8fa2ff","#2c2a55",0.62,"#aebcff",1.15],["#ffffff","#a99a8a",1.15,"#fffaf0",2.7]],r=0;function e(x){r=x,F0.sky.material.map=d1[x];let[o,Y1,O1,l1,D0]=B1[x];Y.color.set(o),Y.groundColor.set(Y1),Y.intensity=O1,X.color.set(l1),X.intensity=D0,H.environmentIntensity=[0.42,0.24,0.5][x]}let R1=B((x)=>f1.root.rotation.z=x,60,2.6),i1=B((x)=>i.root.rotation.z=x*0.05,420,14),b=B((x)=>F0.plant.rotation.z=x,130,4),t=H0.map((x)=>B((o)=>{x.root.scale.setScalar(1+o*0.06),x.cones.forEach((Y1)=>Y1.position.z=0.49+o*0.07)},300,13)),Q1=F0.curtains.map((x)=>B((o)=>x.rotation.y=o,60,3)),D1=B((x)=>i.floppy.position.z=1.9-Math.max(0,x)*0.05,300,16),A1=0,k1=0,y1=9,F1=!0,Z0=null,p1=1,w1=()=>{G1.squish(),G1.talk("meow"),b0("Meow!")},K0=(x,o=5)=>{x.body.wakeUp(),x.body.velocity.y+=o,x.body.angularVelocity.set((Math.random()-0.5)*9,(Math.random()-0.5)*6,(Math.random()-0.5)*9)};function g0(){rJ();for(let x=0;x<4;x++){let o=Y0.length>=16?Y0.shift():null;if(!o)o=q(H1(z0,m,{outline:0.012}),{shape:new _6(new _(0.16,0.04,0.16)),mass:0.05,position:[0,-40,0],voice:"click"}),o.object.userData.action="crisp",o.crisp=!0,D.push(o.object);Y0.push(o);let{position:Y1}=c1.body;o.body.wakeUp(),o.body.position.set(Y1.x+0.9,Y1.y+0.35,Y1.z+(Math.random()-0.5)*0.6),o.body.velocity.set(1.5+Math.random()*3,3.5+Math.random()*3,(Math.random()-0.3)*4),o.body.angularVelocity.set(Math.random()*12,Math.random()*12,Math.random()*12),o.lost=0}}let W6={cat:w1,yarn:({item:x})=>{if(w.holding)G1.talk("grumble"),b0("Mine.");else K0(x,8),w.grab(),w.release()},key:(x)=>$1(V1[x.code]),keyboard:()=>$7(1),screen:()=>{T.degauss(),tJ()},monitorPower:()=>{let x=T.toggle();if(y.led.material.emissiveIntensity=x?2:0,U.intensity=x?5:0,$8(),x)T.degauss(),tJ()},monitorButton:({index:x})=>{T.lines=[0,1,2.4,4][x],b7(500+x*120),T.degauss()},note:()=>{c=(c+1)%n.length,y.write(n[c]),I9()},tower:()=>{i1.speed=9,$7(3)},sideWindow:()=>{y1=46,eJ()},towerPower:()=>{F1=!F1,b7(F1?880:330)},tray:()=>{k1=k1?0:1,L5()},knob:(x,o)=>{o.rotation.z-=0.7,y1=26,$8()},floppyDrive:()=>{D1.speed=30,$8(),b7(180)},speaker:()=>{if(Z0)Z0(),Z0=null,$8();else Z0=RQ(()=>t.forEach((x)=>x.speed=7));H0.forEach(({led:x})=>x.material.emissiveIntensity=Z0?2.2:0.2)},lava:()=>{let x=Math.random();n1.wax.color.setHSL(x,0.9,0.62),n1.wax.emissive.setHSL(x,0.9,0.5),p1=6,JZ()},sky:()=>{e((r+1)%3),B9()},sill:()=>$7(1),curtain:({side:x})=>{Q1[x<0?0:1].speed=6,I9()},plant:()=>{b.speed=4,I9()},poster:()=>{let x=R1.target===0;R1.target=x?-0.42:0,f1.corner.visible=!x,R1.speed=x?-1.5:3,I9()},chips:({item:x})=>{K0(x,2.4),g0()},crisp:({item:x})=>{rJ(),x.body.position.set(0,-40,0)},can:({item:x,kind:o})=>{K0(x,6),o==="volt"?OQ():DQ(3)},floppy:({item:x})=>{K0(x,5),$8()},gameBox:({item:x})=>K0(x,4),trophy:({item:x})=>{K0(x,4),B9()},mouse:()=>{$8(),setTimeout($8,90),T.degauss()},pad:()=>$7(0.6),case:({site:x})=>b1(x),desk:(x,o,Y1)=>{$7(4);for(let O1 of R){let l1=O1.body.position.distanceTo(new _(Y1.x,Y1.y,Y1.z));if(l1<4&&!(O1===I0&&w.holding))O1.body.wakeUp(),O1.body.velocity.y+=(4-l1)*1.3,O1.body.angularVelocity.x+=(Math.random()-0.5)*3}},wall:()=>$7(2)},D8=new U1(0,0.1),u8=new yJ,k5=new I6(new g(0,1,0),-1.25),C5=new I6(new g(0,0,1),0.2),O8=new g(0,2,8),R8=new g,d0=null,o0=null,Q7=null,d8=null,g7=!1,q8={x:0,y:0};function _5(x){let{left:o,top:Y1,width:O1,height:l1}=P6.getBoundingClientRect();D8.set((x.clientX-o)/O1*2-1,1-(x.clientY-Y1)/l1*2),q8={x:D8.x,y:D8.y},u8.setFromCamera(D8,E)}function C9(){for(let x of u8.intersectObjects(D,!0)){let o=x.object;if(o.material?.visible===!1)continue;while(o&&!o.userData.action)o=o.parent;if(o)return{object:o,data:{...o.userData,item:x.object.userData.item??o.userData.item},point:x.point}}}function P5(){if(u8.ray.intersectPlane(k5,R8)&&R8.z>-0.2)return R8;return u8.ray.intersectPlane(C5,R8),R8}function HZ(){let{item:x}=d0.hit.data;if(o0=x,d0=null,x===I0)w.grab();x.body.type=x1.DYNAMIC,x.body.wakeUp(),x.thrown=!1,l8.classList.add("grabbing"),JZ()}function _9(){if(!o0)return;let{velocity:x}=o0.body,o=x.length();if(o>21)x.scale(21/o,x);if(o>4)o0.body.angularVelocity.set(x.z*0.5,(Math.random()-0.5)*5,-x.x*0.5);if(o0===I0)w.release();if(o0.site){if(o0.thrown=!0,Math.hypot(o0.body.position.x-Z1,o0.body.position.z-(q1+2.2))<2.1)b1(o0.site)}o0=null,l8.classList.remove("grabbing")}P6.addEventListener("pointerdown",(x)=>{if(x.button)return;if(x7(),l){if(l.skippable)z1();return}_5(x);let o=C9();if(!o)return;if(P6.setPointerCapture(x.pointerId),d0={hit:o,x:x.clientX,y:x.clientY,time:performance.now()},o.data.action==="key")V1[o.data.code].held=!0,$1(V1[o.data.code]),d0.done=!0}),P6.addEventListener("pointermove",(x)=>{if(g7=x.pointerType==="mouse",_5(x),d0?.hit.data.item&&Math.hypot(x.clientX-d0.x,x.clientY-d0.y)>6)HZ()});let YZ=()=>{for(let x of P1.keys)x.held=!1;if(o0)_9();else if(d0&&!d0.done)W6[d0.hit.data.action]?.(d0.hit.data,d0.hit.object,d0.hit.point);d0=null};P6.addEventListener("pointerup",YZ),P6.addEventListener("pointercancel",()=>{d0=null,_9()}),P6.addEventListener("pointerleave",()=>g7=!1),addEventListener("keydown",(x)=>{if(x.ctrlKey||x.metaKey||x.altKey||l)return;let o=V1[x.code],Y1=document.activeElement===document.body;if(!o||x.code==="Tab"||!Y1&&/Enter|Space/.test(x.code))return;if(x7(),Y1&&/Space|Arrow|Slash|Quote|Backspace/.test(x.code))x.preventDefault();o.held=!0,$1(o,x.shiftKey)}),addEventListener("keyup",(x)=>{if(V1[x.code])V1[x.code].held=!1}),addEventListener("blur",()=>P1.keys.forEach((x)=>x.held=!1)),document.querySelectorAll("#sites a").forEach((x,o)=>{x.addEventListener("click",(l1)=>{if(l1.ctrlKey||l1.metaKey||l1.shiftKey||l1.altKey)return;l1.preventDefault(),x7(),b1(h8[o])});let Y1=()=>d8=w0[o],O1=()=>d8=d8===w0[o]?null:d8;x.addEventListener("pointerenter",Y1),x.addEventListener("focus",Y1),x.addEventListener("pointerleave",O1),x.addEventListener("blur",O1)});function P9(){w.reset();for(let x of R){if(x.crisp){x.body.position.set(0,-40,0);continue}x.body.velocity.setZero(),x.body.angularVelocity.setZero(),x.body.position.copy(x.home.position),x.body.position.y+=0.5,x.body.quaternion.copy(x.home.quaternion),x.body.wakeUp(),x.lost=0,x.thrown=!1}if(R1.target)W6.poster();if(T.material.uniforms.power.value<0.5)W6.monitorPower();F1=!0,k1=0,T.say("All tidy. For now."),B9()}document.querySelector("#tidy").addEventListener("click",(x)=>{x7(),P9(),x.currentTarget.blur()});let P=document.querySelector("#mute"),p=()=>{P.setAttribute("aria-pressed",Z8),P.textContent=Z8?"Sound off":"Sound on"};P.addEventListener("click",(x)=>{x7(),GQ(!Z8),p(),x.currentTarget.blur()}),p();let a=document.querySelector("#clock"),d=()=>a.textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});d(),setInterval(d,1e4);let l=null,z1=()=>location.assign(l.site.url);addEventListener("pageshow",(x)=>{if(x.persisted)location.reload()});async function b1(x){if(l)return l.skippable&&z1();if(l={site:x,zoom:0,skippable:!1},_9(),d0=null,KZ)return z1();let o=w0.find((v0)=>v0.site===x),{object:Y1,disc:O1,lid:l1,body:D0}=o;if(setTimeout(()=>l.skippable=!0,500),o.busy=!0,F.removeBody(D0),l8.classList.add("launching"),T.say(`Loading ${x.name}...`),T.material.uniforms.power.value<0.5)W6.monitorPower();F1=!0,y1=40;let C1=Y1.position.clone(),O0=Y1.quaternion.clone(),H6=new g(m6?-0.6:$Z(C1.x,Z1,0.45),m6?3.4:3.1,m6?4.2:3.2),R6=m1(H6,0.62);k1=1,L5(),await k(0.42,(v0)=>{Y1.position.lerpVectors(C1,H6,v0),Y1.quaternion.slerpQuaternions(O0,R6,v0)}),O1.visible=!0,$8(),await k(0.34,(v0)=>l1.rotation.z=v0*2.3),H.attach(O1);let A9=O1.position.clone(),T9=O1.quaternion.clone(),w9=i.root.quaternion.clone(),A5=i.root.localToWorld(new g(0,3.74,2.7399999999999998)),XZ=new g,DX=new M6,OX=new g(0,1,0);k(0.7,(v0)=>{Y1.position.lerpVectors(H6,D0.position,v0),Y1.quaternion.slerpQuaternions(R6,D0.quaternion,v0),l1.rotation.z=2.3*(1-Math.min(1,v0*1.6))}),await k(0.72,(v0)=>{XZ.lerpVectors(A9,A5,v0),XZ.y+=Math.sin(v0*Math.PI)*0.9,O1.position.copy(XZ),O1.quaternion.slerpQuaternions(T9,w9,Math.min(1,v0*1.25)).multiply(DX.setFromAxisAngle(OX,v0*9))}),i.tray.attach(O1),$8(),k1=0,L5(),await k(0.42,()=>{}),eJ(),i.discLed.material.emissiveIntensity=2.5,T.degauss(),T.splash(x,0),k(1.1,(v0)=>l.zoom=v0),await k(2.5,(v0)=>{T.splash(x,Math.min(1,v0*1.02)),i.discLed.material.emissiveIntensity=Math.random()>0.4?2.5:0.2},(v0)=>v0<0.35?v0*1.3:v0<0.6?0.455+(v0-0.35)*0.5:0.58+(v0-0.6)*1.05),B9(),await k(0.35,()=>{}),z1()}let I1=new g,j1=new g(...O6.look),u1=new g,a1=new g,X0={x:0,y:0};function m1(x,o=1){let Y1=I1.clone().sub(x).normalize(),O1=Math.asin(k9(Y1.z,-1,1))*o+(1-o)*0.9;return new M6().setFromEuler(new B6(Math.min(1.25,O1),0,-Y1.x*0.35))}let G0=Math.min(devicePixelRatio,2);function S0(){if(NX()!==m6)return location.reload();let{clientWidth:x,clientHeight:o}=P6;W.setPixelRatio(G0),W.setSize(x,o,!1),E.aspect=x/o;let Y1=Math.tan(s6.degToRad(E.fov/2)),O1=Math.max(O6.half/(Y1*E.aspect),(m6?7.5:5.15)/Y1);I1.set(0,Math.sin(O6.pitch)*O1,Math.cos(O6.pitch)*O1).add(j1),E.updateProjectionMatrix()}S0(),new ResizeObserver(S0).observe(P6);let C0=0,M0=new g,x0=new g,h1=new M6,a0=new g,V0=(x,o)=>{a0.copy(o).project(E);let Y1=P6.clientWidth,O1=x.offsetWidth/2+8;x.style.translate=`${k9((a0.x*0.5+0.5)*Y1,O1,Y1-O1)}px ${Math.max(x.offsetHeight+8,(0.5-a0.y*0.5)*P6.clientHeight)}px`},K8=!1,p0=0,W7=0,A6=0;setTimeout(()=>K8=!0,900);function M8(x){let o=k9((x-C0)/1000,0.001,0.05);if(C0=x,p0+=o,A6<150&&++A6>30){if(W7+=o,A6===150&&W7/120>0.03)G0=1,X.shadow.mapSize.set(1024,1024),X.shadow.map?.dispose(),X.shadow.map=null,S0()}for(let C1 of z){C1.time+=o;let O0=Math.min(1,C1.time/C1.seconds);if(C1.step(C1.ease(O0)),O0===1)z.delete(C1),C1.done()}for(let C1 of I)C1.speed+=((C1.target-C1.value)*C1.stiffness-C1.speed*C1.friction)*o,C1.value+=C1.speed*o,C1.apply(C1.value);if(X0.x=K7(X0.x,KZ?0:q8.x,3,o),X0.y=K7(X0.y,KZ?0:q8.y,3,o),u1.copy(I1),u1.x+=X0.x*1.1,u1.y+=X0.y*0.5,a1.copy(j1),l?.zoom){let C1=l.zoom,O0=1.62/Math.tan(s6.degToRad(E.fov/2))/Math.min(1,E.aspect*0.76);u1.lerp(x0.set(s,2.98,h+0.5+O0),C1),a1.lerp(x0.set(s,2.98,h),C1)}if(E.position.copy(u1),E.lookAt(a1),u8.setFromCamera(D8,E),o0){let C1=P5(),{body:O0}=o0;O0.wakeUp(),O0.velocity.set((k9(C1.x,-V-1,V+1)-O0.position.x)*13,(k9(C1.y,0.3,9)-O0.position.y)*13,(k9(C1.z,-1,A+1)-O0.position.z)*13),O0.angularVelocity.scale(0.86,O0.angularVelocity)}F.step(0.008333333333333333,o,7);for(let C1 of R){let{object:O0,body:H6}=C1;if(C1.busy)continue;if(H6.position.y<-7&&!C1.crisp){if(C1.lost+=o,C1.lost>0.6)C1.lost=0,H6.velocity.setZero(),H6.angularVelocity.set(1,1,0),H6.position.set(C1.home.position.x,7,Math.max(C1.home.position.z,0.9)),C1.thrown=!1}O0.position.copy(H6.position),O0.quaternion.copy(H6.quaternion)}let Y1=null;if(!o0&&!l&&(g7||d0))Y1=C9();Q7=Y1?.data.action==="case"?Y1.data.item:null;let O1=Q7??(l||o0?null:d8);for(let C1 of w0){if(C1.stand.position.copy(C1.body.position),C1.stand.quaternion.copy(C1.body.quaternion),C1.busy)continue;if(C1.lift=K7(C1.lift,C1===O1&&C1.body.position.y<1.6?1:0,11,o),C1.lift<0.002)continue;let{position:O0}=C1.object;x0.copy(O0).add(M0.set(-O0.x*0.06,1.35,0.55)),h1.copy(m1(x0,0.9)),O0.lerp(x0,C1.lift),C1.object.quaternion.slerp(h1,C1.lift)}l8.classList.toggle("grab",Boolean(Y1?.data.item)),l8.classList.toggle("point",Boolean(Y1&&!Y1.data.item&&!/^(wall|sill|desk|pad)$/.test(Y1.data.action)));let l1=O1;if(h7.classList.toggle("on",Boolean(l1)),l1){if(h7.dataset.site!==l1.site.id)h7.dataset.site=l1.site.id,h7.querySelector("b").textContent=l1.site.name,h7.querySelector("span").textContent=l1.site.text,h7.style.setProperty("--accent",l1.site.light);V0(h7,x0.copy(l1.object.position).add(M0.set(0,1.15,0.2)))}A1=K7(A1,k1,9,o),i.tray.position.z=1.92+A1*1.75,y1=K7(y1,F1?9:0,1.1,o),i.fan.rotation.z-=y1*o;let D0=F1?1:0;if(i.lights[0].material.emissiveIntensity=D0*2,i.lights[1].material.emissiveIntensity=D0*(Math.sin(p0*9)*Math.sin(p0*3.1)>0.1?2.4:0.15),i.inside.material.color.setScalar(K7(i.inside.material.color.r,D0?1:0.16,6,o)),G.intensity=K7(G.intensity,D0*9,6,o),n1)p1=K7(p1,1,0.7,o),n1.flow=(n1.flow??0)+o*p1,n1.blobs.forEach((C1,O0)=>{let H6=n1.flow*(0.28+O0*0.05)+O0*1.9,R6=0.5-0.5*Math.cos(H6);C1.position.set(Math.sin(H6*1.7+O0)*0.07,0.86+R6*0.92,Math.cos(H6*1.3)*0.05),C1.scale.set(1-R6*0.25,1+Math.abs(Math.sin(H6))*0.4,1-R6*0.25)});for(let C1 of P1.keys)C1.down=C1.held?1:Math.max(0,C1.down-o*7),C1.cap.position.y=C1.rest-Math.min(1,C1.down*1.6)*0.085;if($0){let{x:C1,z:O0}=$0.body.position;if(Math.abs(C1-$0.lastX)+Math.abs(O0-$0.lastZ)>0.002)T.moveCursor(512+(C1-4.35)*420,420+(O0-1.1)*420);$0.lastX=C1,$0.lastZ=O0}if(T.update(o,p0),w.update(o),!w.holding&&(G1.goal.excited||w.mode==="chase"))M0.copy(I0.body.position);else if(G1.goal.speed>1)M0.copy(w.position).add(O8.set(Math.sin(G1.root.rotation.y)*5,1,Math.cos(G1.root.rotation.y)*5));else u8.ray.at(u1.distanceTo(G1.root.position)*0.62,M0);if(G1.update(o,p0,M0,KZ),r1-=o,LQ.classList.toggle("on",r1>0),r1>0)V0(LQ,x0.copy(w.position).add(M0.set(0.2,2.55,0.3)));W.render(H,E)}W.compile(H,E),W.setAnimationLoop(M8),P6.addEventListener("webglcontextlost",()=>{W.setAnimationLoop(null),l8.classList.remove("three")}),l8.classList.add("ready")}if(l8.classList.contains("three"))Iq().catch((J)=>{console.error(J),l8.classList.remove("three")});
