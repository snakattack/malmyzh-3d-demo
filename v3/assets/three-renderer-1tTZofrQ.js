import{U as Dt,c as Mr,N as Lt,S as Tr,C as tt,F as Ba,M as Qt,V as Re,R as Ar,e as Qe,w as Ke,a as gt,l as Mi,b as jn,W as Ti,d as It,f as rt,L as ln,H as Tt,D as Ut,B as At,g as un,h as _n,p as br,i as gn,j as Ai,k as Rr,m as Ot,O as Ga,n as je,E as Cr,o as Je,P as bn,A as Pr,q as Bn,r as yt,s as Zt,t as Jt,u as pn,v as Xt,x as Dn,y as Dr,z as Lr,G as hn,I as vt,J as Qn,K as qt,Q as Ln,T as wr,X as Ur,Y as an,Z as yr,_ as Ir,$ as Nr,a0 as Fr,a1 as Or,a2 as Br,a3 as Gr,a4 as Hr,a5 as Vr,a6 as kr,a7 as zr,a8 as Wr,a9 as Xr,aa as Yr,ab as Kr,ac as qr,ad as Zr,ae as Gn,af as En,ag as $r,ah as Wt,ai as jr,aj as Qr,ak as fi,al as Jr,am as di,an as eo,ao as to,ap as no,aq as Ha,ar as Be,as as io,at as ao,au as Bt,av as dn,aw as Rn,ax as ro,ay as Ft,az as cn,aA as bt,aB as Va,aC as oo,aD as ka,aE as za,aF as Wa,aG as wn,aH as Xa,aI as Ya,aJ as Ka,aK as qa,aL as so,aM as lo,aN as co,aO as fo,aP as Za,aQ as uo,aR as po,aS as ho,aT as Hn,aU as Vn,aV as kn,aW as zn,aX as bi,aY as Ri,aZ as Ci,a_ as Pi,a$ as Di,b0 as Li,b1 as wi,b2 as Ui,b3 as yi,b4 as Ii,b5 as Ni,b6 as Fi,b7 as Oi,b8 as Bi,b9 as Gi,ba as Hi,bb as Vi,bc as ki,bd as zi,be as Wi,bf as Xi,bg as Yi,bh as Ki,bi as qi,bj as Zi,bk as $i,bl as ji,bm as Qi,bn as Ji,bo as ea,bp as ta,bq as na,br as Jn,bs as ei,bt as ti,bu as ni,bv as ii,bw as ai,bx as ri,by as mo,bz as ia,bA as _o,bB as Cn,bC as go,bD as aa,bE as ra,bF as oa,bG as oi,bH as si,bI as $a,bJ as vo,bK as Un,bL as So,bM as Eo,bN as ja,bO as ui,bP as sa,bQ as Qa,bR as Ja,bS as er,bT as tr,bU as nr,bV as ir,bW as ar,bX as rr,bY as la,bZ as or,b_ as mn,b$ as en,c0 as xo,c1 as Mo,c2 as To,c3 as Ao,c4 as ca,c5 as _t,c6 as bo,c7 as Ro,c8 as Co,c9 as Po,ca as Do,cb as Lo,cc as wo,cd as Uo,ce as yo,cf as Io,cg as No,ch as jt,ci as $t,cj as fa,ck as da,cl as Fo,cm as Oo,cn as Bo,co as xn}from"./three-core-RoKnwgH3.js";function sr(){let e=null,n=!1,t=null,i=null;function s(r,d){t(r,d),i=e.requestAnimationFrame(s)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Go(e){const n=new WeakMap;function t(f,E){const m=f.array,x=f.usage,_=m.byteLength,S=e.createBuffer();e.bindBuffer(E,S),e.bufferData(E,m,x),f.onUploadCallback();let g;if(m instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)g=e.HALF_FLOAT;else if(m instanceof Uint16Array)f.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)g=e.SHORT;else if(m instanceof Uint32Array)g=e.UNSIGNED_INT;else if(m instanceof Int32Array)g=e.INT;else if(m instanceof Int8Array)g=e.BYTE;else if(m instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:g,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:_}}function i(f,E,m){const x=E.array,_=E.updateRanges;if(e.bindBuffer(m,f),_.length===0)e.bufferSubData(m,0,x);else{_.sort((g,O)=>g.start-O.start);let S=0;for(let g=1;g<_.length;g++){const O=_[S],L=_[g];L.start<=O.start+O.count+1?O.count=Math.max(O.count,L.start+L.count-O.start):(++S,_[S]=L)}_.length=S+1;for(let g=0,O=_.length;g<O;g++){const L=_[g];e.bufferSubData(m,L.start*x.BYTES_PER_ELEMENT,x,L.start,L.count)}E.clearUpdateRanges()}E.onUploadCallback()}function s(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function r(f){f.isInterleavedBufferAttribute&&(f=f.data);const E=n.get(f);E&&(e.deleteBuffer(E.buffer),n.delete(f))}function d(f,E){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const x=n.get(f);(!x||x.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const m=n.get(f);if(m===void 0)n.set(f,t(f,E));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,f,E),m.version=f.version}}return{get:s,remove:r,update:d}}var Ho=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vo=`#ifdef USE_ALPHAHASH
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
#endif`,ko=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yo=`#ifdef USE_AOMAP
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
#endif`,Ko=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qo=`#ifdef USE_BATCHING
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
#endif`,Zo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$o=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jo=`#ifdef USE_IRIDESCENCE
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
#endif`,es=`#ifdef USE_BUMPMAP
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
#endif`,ts=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ns=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,is=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,as=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rs=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,os=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ss=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ls=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cs=`#define PI 3.141592653589793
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
} // validated`,fs=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ds=`vec3 transformedNormal = objectNormal;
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
#endif`,us=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ps=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ms=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_s="gl_FragColor = linearToOutputTexel( gl_FragColor );",gs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vs=`#ifdef USE_ENVMAP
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
#endif`,Ss=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Es=`#ifdef USE_ENVMAP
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
#endif`,xs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ms=`#ifdef USE_ENVMAP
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
#endif`,Ts=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,As=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cs=`#ifdef USE_GRADIENTMAP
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
}`,Ps=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ds=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ls=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ws=`uniform bool receiveShadow;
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
#endif`,Us=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,ys=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Is=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ns=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Os=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Bs=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Gs=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,Hs=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ks=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ws=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ys=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ks=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zs=`#if defined( USE_POINTS_UV )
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
#endif`,$s=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,js=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Js=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,el=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tl=`#ifdef USE_MORPHTARGETS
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
#endif`,nl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,il=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,al=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ol=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ll=`#ifdef USE_NORMALMAP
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
#endif`,cl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ul=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ml=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_l=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,El=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ml=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Al=`float getShadowMask() {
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
}`,bl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rl=`#ifdef USE_SKINNING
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
#endif`,Cl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pl=`#ifdef USE_SKINNING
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
#endif`,Dl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ll=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ul=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yl=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Il=`#ifdef USE_TRANSMISSION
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
#endif`,Nl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ol=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hl=`uniform sampler2D t2D;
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
}`,Vl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xl=`#include <common>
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
}`,Yl=`#if DEPTH_PACKING == 3200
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
}`,Kl=`#define DISTANCE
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
}`,ql=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$l=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jl=`uniform float scale;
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
}`,Ql=`uniform vec3 diffuse;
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
}`,Jl=`#include <common>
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
}`,ec=`uniform vec3 diffuse;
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
}`,tc=`#define LAMBERT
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
}`,nc=`#define LAMBERT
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
}`,ic=`#define MATCAP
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
}`,ac=`#define MATCAP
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
}`,rc=`#define NORMAL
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
}`,oc=`#define NORMAL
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
}`,sc=`#define PHONG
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
}`,lc=`#define PHONG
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
}`,cc=`#define STANDARD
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
}`,fc=`#define STANDARD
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
}`,dc=`#define TOON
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
}`,uc=`#define TOON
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
}`,pc=`uniform float size;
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
}`,hc=`uniform vec3 diffuse;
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
}`,mc=`#include <common>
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
}`,_c=`uniform vec3 color;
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
}`,gc=`uniform float rotation;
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
}`,vc=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Ho,alphahash_pars_fragment:Vo,alphamap_fragment:ko,alphamap_pars_fragment:zo,alphatest_fragment:Wo,alphatest_pars_fragment:Xo,aomap_fragment:Yo,aomap_pars_fragment:Ko,batching_pars_vertex:qo,batching_vertex:Zo,begin_vertex:$o,beginnormal_vertex:jo,bsdfs:Qo,iridescence_fragment:Jo,bumpmap_pars_fragment:es,clipping_planes_fragment:ts,clipping_planes_pars_fragment:ns,clipping_planes_pars_vertex:is,clipping_planes_vertex:as,color_fragment:rs,color_pars_fragment:os,color_pars_vertex:ss,color_vertex:ls,common:cs,cube_uv_reflection_fragment:fs,defaultnormal_vertex:ds,displacementmap_pars_vertex:us,displacementmap_vertex:ps,emissivemap_fragment:hs,emissivemap_pars_fragment:ms,colorspace_fragment:_s,colorspace_pars_fragment:gs,envmap_fragment:vs,envmap_common_pars_fragment:Ss,envmap_pars_fragment:Es,envmap_pars_vertex:xs,envmap_physical_pars_fragment:Us,envmap_vertex:Ms,fog_vertex:Ts,fog_pars_vertex:As,fog_fragment:bs,fog_pars_fragment:Rs,gradientmap_pars_fragment:Cs,lightmap_pars_fragment:Ps,lights_lambert_fragment:Ds,lights_lambert_pars_fragment:Ls,lights_pars_begin:ws,lights_toon_fragment:ys,lights_toon_pars_fragment:Is,lights_phong_fragment:Ns,lights_phong_pars_fragment:Fs,lights_physical_fragment:Os,lights_physical_pars_fragment:Bs,lights_fragment_begin:Gs,lights_fragment_maps:Hs,lights_fragment_end:Vs,logdepthbuf_fragment:ks,logdepthbuf_pars_fragment:zs,logdepthbuf_pars_vertex:Ws,logdepthbuf_vertex:Xs,map_fragment:Ys,map_pars_fragment:Ks,map_particle_fragment:qs,map_particle_pars_fragment:Zs,metalnessmap_fragment:$s,metalnessmap_pars_fragment:js,morphinstance_vertex:Qs,morphcolor_vertex:Js,morphnormal_vertex:el,morphtarget_pars_vertex:tl,morphtarget_vertex:nl,normal_fragment_begin:il,normal_fragment_maps:al,normal_pars_fragment:rl,normal_pars_vertex:ol,normal_vertex:sl,normalmap_pars_fragment:ll,clearcoat_normal_fragment_begin:cl,clearcoat_normal_fragment_maps:fl,clearcoat_pars_fragment:dl,iridescence_pars_fragment:ul,opaque_fragment:pl,packing:hl,premultiplied_alpha_fragment:ml,project_vertex:_l,dithering_fragment:gl,dithering_pars_fragment:vl,roughnessmap_fragment:Sl,roughnessmap_pars_fragment:El,shadowmap_pars_fragment:xl,shadowmap_pars_vertex:Ml,shadowmap_vertex:Tl,shadowmask_pars_fragment:Al,skinbase_vertex:bl,skinning_pars_vertex:Rl,skinning_vertex:Cl,skinnormal_vertex:Pl,specularmap_fragment:Dl,specularmap_pars_fragment:Ll,tonemapping_fragment:wl,tonemapping_pars_fragment:Ul,transmission_fragment:yl,transmission_pars_fragment:Il,uv_pars_fragment:Nl,uv_pars_vertex:Fl,uv_vertex:Ol,worldpos_vertex:Bl,background_vert:Gl,background_frag:Hl,backgroundCube_vert:Vl,backgroundCube_frag:kl,cube_vert:zl,cube_frag:Wl,depth_vert:Xl,depth_frag:Yl,distance_vert:Kl,distance_frag:ql,equirect_vert:Zl,equirect_frag:$l,linedashed_vert:jl,linedashed_frag:Ql,meshbasic_vert:Jl,meshbasic_frag:ec,meshlambert_vert:tc,meshlambert_frag:nc,meshmatcap_vert:ic,meshmatcap_frag:ac,meshnormal_vert:rc,meshnormal_frag:oc,meshphong_vert:sc,meshphong_frag:lc,meshphysical_vert:cc,meshphysical_frag:fc,meshtoon_vert:dc,meshtoon_frag:uc,points_vert:pc,points_frag:hc,shadow_vert:mc,shadow_frag:_c,sprite_vert:gc,sprite_frag:vc},re={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Pt={basic:{uniforms:_t([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:_t([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new tt(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:_t([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:_t([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:_t([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new tt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:_t([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:_t([re.points,re.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:_t([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:_t([re.common,re.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:_t([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:_t([re.sprite,re.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:_t([re.common,re.displacementmap,{referencePosition:{value:new Re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:_t([re.lights,re.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Pt.physical={uniforms:_t([Pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Mn={r:0,b:0,g:0},Vt=new Qa,Sc=new Qt;function Ec(e,n,t,i,s,r,d){const f=new tt(0);let E=r===!0?0:1,m,x,_=null,S=0,g=null;function O(R){let C=R.isScene===!0?R.background:null;return C&&C.isTexture&&(C=(R.backgroundBlurriness>0?t:n).get(C)),C}function L(R){let C=!1;const w=O(R);w===null?o(f,E):w&&w.isColor&&(o(w,1),C=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,d):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,d),(e.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function u(R,C){const w=O(C);w&&(w.isCubeTexture||w.mapping===Un)?(x===void 0&&(x=new Ot(new ui(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:sa(Pt.backgroundCube.uniforms),vertexShader:Pt.backgroundCube.vertexShader,fragmentShader:Pt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(P,y,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(x)),Vt.copy(C.backgroundRotation),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),x.material.uniforms.envMap.value=w,x.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(Sc.makeRotationFromEuler(Vt)),x.material.toneMapped=rt.getTransfer(w.colorSpace)!==je,(_!==w||S!==w.version||g!==e.toneMapping)&&(x.material.needsUpdate=!0,_=w,S=w.version,g=e.toneMapping),x.layers.enableAll(),R.unshift(x,x.geometry,x.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new Ot(new qa(2,2),new Bt({name:"BackgroundMaterial",uniforms:sa(Pt.background.uniforms),vertexShader:Pt.background.vertexShader,fragmentShader:Pt.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.toneMapped=rt.getTransfer(w.colorSpace)!==je,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(_!==w||S!==w.version||g!==e.toneMapping)&&(m.material.needsUpdate=!0,_=w,S=w.version,g=e.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null))}function o(R,C){R.getRGB(Mn,ja(e)),i.buffers.color.setClear(Mn.r,Mn.g,Mn.b,C,d)}function b(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(R,C=1){f.set(R),E=C,o(f,E)},getClearAlpha:function(){return E},setClearAlpha:function(R){E=R,o(f,E)},render:L,addToRenderList:u,dispose:b}}function xc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=S(null);let r=s,d=!1;function f(p,T,V,G,F){let W=!1;const I=_(G,V,T);r!==I&&(r=I,m(r.object)),W=g(p,G,V,F),W&&O(p,G,V,F),F!==null&&n.update(F,e.ELEMENT_ARRAY_BUFFER),(W||d)&&(d=!1,C(p,T,V,G),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(F).buffer))}function E(){return e.createVertexArray()}function m(p){return e.bindVertexArray(p)}function x(p){return e.deleteVertexArray(p)}function _(p,T,V){const G=V.wireframe===!0;let F=i[p.id];F===void 0&&(F={},i[p.id]=F);let W=F[T.id];W===void 0&&(W={},F[T.id]=W);let I=W[G];return I===void 0&&(I=S(E()),W[G]=I),I}function S(p){const T=[],V=[],G=[];for(let F=0;F<t;F++)T[F]=0,V[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:V,attributeDivisors:G,object:p,attributes:{},index:null}}function g(p,T,V,G){const F=r.attributes,W=T.attributes;let I=0;const z=V.getAttributes();for(const $ in z)if(z[$].location>=0){const le=F[$];let xe=W[$];if(xe===void 0&&($==="instanceMatrix"&&p.instanceMatrix&&(xe=p.instanceMatrix),$==="instanceColor"&&p.instanceColor&&(xe=p.instanceColor)),le===void 0||le.attribute!==xe||xe&&le.data!==xe.data)return!0;I++}return r.attributesNum!==I||r.index!==G}function O(p,T,V,G){const F={},W=T.attributes;let I=0;const z=V.getAttributes();for(const $ in z)if(z[$].location>=0){let le=W[$];le===void 0&&($==="instanceMatrix"&&p.instanceMatrix&&(le=p.instanceMatrix),$==="instanceColor"&&p.instanceColor&&(le=p.instanceColor));const xe={};xe.attribute=le,le&&le.data&&(xe.data=le.data),F[$]=xe,I++}r.attributes=F,r.attributesNum=I,r.index=G}function L(){const p=r.newAttributes;for(let T=0,V=p.length;T<V;T++)p[T]=0}function u(p){o(p,0)}function o(p,T){const V=r.newAttributes,G=r.enabledAttributes,F=r.attributeDivisors;V[p]=1,G[p]===0&&(e.enableVertexAttribArray(p),G[p]=1),F[p]!==T&&(e.vertexAttribDivisor(p,T),F[p]=T)}function b(){const p=r.newAttributes,T=r.enabledAttributes;for(let V=0,G=T.length;V<G;V++)T[V]!==p[V]&&(e.disableVertexAttribArray(V),T[V]=0)}function R(p,T,V,G,F,W,I){I===!0?e.vertexAttribIPointer(p,T,V,F,W):e.vertexAttribPointer(p,T,V,G,F,W)}function C(p,T,V,G){L();const F=G.attributes,W=V.getAttributes(),I=T.defaultAttributeValues;for(const z in W){const $=W[z];if($.location>=0){let ve=F[z];if(ve===void 0&&(z==="instanceMatrix"&&p.instanceMatrix&&(ve=p.instanceMatrix),z==="instanceColor"&&p.instanceColor&&(ve=p.instanceColor)),ve!==void 0){const le=ve.normalized,xe=ve.itemSize,De=n.get(ve);if(De===void 0)continue;const Ce=De.buffer,et=De.type,nt=De.bytesPerElement,Y=et===e.INT||et===e.UNSIGNED_INT||ve.gpuType===Za;if(ve.isInterleavedBufferAttribute){const Z=ve.data,de=Z.stride,Le=ve.offset;if(Z.isInstancedInterleavedBuffer){for(let he=0;he<$.locationSize;he++)o($.location+he,Z.meshPerAttribute);p.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let he=0;he<$.locationSize;he++)u($.location+he);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let he=0;he<$.locationSize;he++)R($.location+he,xe/$.locationSize,et,le,de*nt,(Le+xe/$.locationSize*he)*nt,Y)}else{if(ve.isInstancedBufferAttribute){for(let Z=0;Z<$.locationSize;Z++)o($.location+Z,ve.meshPerAttribute);p.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Z=0;Z<$.locationSize;Z++)u($.location+Z);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let Z=0;Z<$.locationSize;Z++)R($.location+Z,xe/$.locationSize,et,le,xe*nt,xe/$.locationSize*Z*nt,Y)}}else if(I!==void 0){const le=I[z];if(le!==void 0)switch(le.length){case 2:e.vertexAttrib2fv($.location,le);break;case 3:e.vertexAttrib3fv($.location,le);break;case 4:e.vertexAttrib4fv($.location,le);break;default:e.vertexAttrib1fv($.location,le)}}}}b()}function w(){B();for(const p in i){const T=i[p];for(const V in T){const G=T[V];for(const F in G)x(G[F].object),delete G[F];delete T[V]}delete i[p]}}function P(p){if(i[p.id]===void 0)return;const T=i[p.id];for(const V in T){const G=T[V];for(const F in G)x(G[F].object),delete G[F];delete T[V]}delete i[p.id]}function y(p){for(const T in i){const V=i[T];if(V[p.id]===void 0)continue;const G=V[p.id];for(const F in G)x(G[F].object),delete G[F];delete V[p.id]}}function B(){c(),d=!0,r!==s&&(r=s,m(r.object))}function c(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:f,reset:B,resetDefaultState:c,dispose:w,releaseStatesOfGeometry:P,releaseStatesOfProgram:y,initAttributes:L,enableAttribute:u,disableUnusedAttributes:b}}function Mc(e,n,t){let i;function s(m){i=m}function r(m,x){e.drawArrays(i,m,x),t.update(x,i,1)}function d(m,x,_){_!==0&&(e.drawArraysInstanced(i,m,x,_),t.update(x,i,_))}function f(m,x,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,m,0,x,0,_);let g=0;for(let O=0;O<_;O++)g+=x[O];t.update(g,i,1)}function E(m,x,_,S){if(_===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let O=0;O<m.length;O++)d(m[O],x[O],S[O]);else{g.multiDrawArraysInstancedWEBGL(i,m,0,x,0,S,0,_);let O=0;for(let L=0;L<_;L++)O+=x[L]*S[L];t.update(O,i,1)}}this.setMode=s,this.render=r,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=E}function Tc(e,n,t,i){let s;function r(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const y=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function d(y){return!(y!==yt&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(y){const B=y===Tt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(y!==Dt&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==bt&&!B)}function E(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const x=E(m);x!==m&&(Ke("WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const _=t.logarithmicDepthBuffer===!0,S=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),O=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:E,textureFormatReadable:d,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:S,maxTextures:g,maxVertexTextures:O,maxTextureSize:L,maxCubemapSize:u,maxAttributes:o,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:C,maxSamples:w,samples:P}}function Ac(e){const n=this;let t=null,i=0,s=!1,r=!1;const d=new Ha,f=new Be,E={value:null,needsUpdate:!1};this.uniform=E,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const g=_.length!==0||S||i!==0||s;return s=S,i=_.length,g},this.beginShadows=function(){r=!0,x(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,S){t=x(_,S,0)},this.setState=function(_,S,g){const O=_.clippingPlanes,L=_.clipIntersection,u=_.clipShadows,o=e.get(_);if(!s||O===null||O.length===0||r&&!u)r?x(null):m();else{const b=r?0:i,R=b*4;let C=o.clippingState||null;E.value=C,C=x(O,S,R,g);for(let w=0;w!==R;++w)C[w]=t[w];o.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=b}};function m(){E.value!==t&&(E.value=t,E.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function x(_,S,g,O){const L=_!==null?_.length:0;let u=null;if(L!==0){if(u=E.value,O!==!0||u===null){const o=g+L*4,b=S.matrixWorldInverse;f.getNormalMatrix(b),(u===null||u.length<o)&&(u=new Float32Array(o));for(let R=0,C=g;R!==L;++R,C+=4)d.copy(_[R]).applyMatrix4(b,f),d.normal.toArray(u,C),u[C+3]=d.constant}E.value=u,E.needsUpdate=!0}return n.numPlanes=L,n.numIntersection=0,u}}function bc(e){let n=new WeakMap;function t(d,f){return f===oi?d.mapping=mn:f===si&&(d.mapping=en),d}function i(d){if(d&&d.isTexture){const f=d.mapping;if(f===oi||f===si)if(n.has(d)){const E=n.get(d).texture;return t(E,d.mapping)}else{const E=d.image;if(E&&E.height>0){const m=new Va(E.height);return m.fromEquirectangularTexture(e,d),n.set(d,m),d.addEventListener("dispose",s),t(m.texture,d.mapping)}else return null}}return d}function s(d){const f=d.target;f.removeEventListener("dispose",s);const E=n.get(f);E!==void 0&&(n.delete(f),E.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const Nt=4,ua=[.125,.215,.35,.446,.526,.582],zt=20,Rc=256,rn=new Ga,pa=new tt;let Wn=null,Xn=0,Yn=0,Kn=!1;const Cc=new Re;class ha{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,s=100,r={}){const{size:d=256,position:f=Cc}=r;Wn=this._renderer.getRenderTarget(),Xn=this._renderer.getActiveCubeFace(),Yn=this._renderer.getActiveMipmapLevel(),Kn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const E=this._allocateTargets();return E.depthBuffer=!0,this._sceneToCubeUV(n,i,s,E,f),t>0&&this._blur(E,0,0,t),this._applyPMREM(E),this._cleanup(E),E}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ga(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_a(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Wn,Xn,Yn),this._renderer.xr.enabled=Kn,n.scissorTest=!1,Kt(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===mn||n.mapping===en?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Wn=this._renderer.getRenderTarget(),Xn=this._renderer.getActiveCubeFace(),Yn=this._renderer.getActiveMipmapLevel(),Kn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Tt,format:yt,colorSpace:_n,depthBuffer:!1},s=ma(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ma(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Pc(r)),this._blurMaterial=Lc(r,n,t),this._ggxMaterial=Dc(r,n,t)}return s}_compileMaterial(n){const t=new Ot(new gn,n);this._renderer.compile(t,rn)}_sceneToCubeUV(n,t,i,s,r){const E=new bn(90,1,t,i),m=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],_=this._renderer,S=_.autoClear,g=_.toneMapping;_.getClearColor(pa),_.toneMapping=Lt,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(s),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ot(new ui,new xo({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1})));const L=this._backgroundBox,u=L.material;let o=!1;const b=n.background;b?b.isColor&&(u.color.copy(b),n.background=null,o=!0):(u.color.copy(pa),o=!0);for(let R=0;R<6;R++){const C=R%3;C===0?(E.up.set(0,m[R],0),E.position.set(r.x,r.y,r.z),E.lookAt(r.x+x[R],r.y,r.z)):C===1?(E.up.set(0,0,m[R]),E.position.set(r.x,r.y,r.z),E.lookAt(r.x,r.y+x[R],r.z)):(E.up.set(0,m[R],0),E.position.set(r.x,r.y,r.z),E.lookAt(r.x,r.y,r.z+x[R]));const w=this._cubeSize;Kt(s,C*w,R>2?w:0,w,w),_.setRenderTarget(s),o&&_.render(L,E),_.render(n,E)}_.toneMapping=g,_.autoClear=S,n.background=b}_textureToCubeUV(n,t){const i=this._renderer,s=n.mapping===mn||n.mapping===en;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ga()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_a());const r=s?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=r;const f=r.uniforms;f.envMap.value=n;const E=this._cubeSize;Kt(t,0,0,3*E,2*E),i.setRenderTarget(t),i.render(d,rn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const s=this._renderer,r=this._pingPongRenderTarget,d=this._ggxMaterial,f=this._lodMeshes[i];f.material=d;const E=d.uniforms,m=i/(this._lodMeshes.length-1),x=t/(this._lodMeshes.length-1),_=Math.sqrt(m*m-x*x),S=0+m*1.25,g=_*S,{_lodMax:O}=this,L=this._sizeLods[i],u=3*L*(i>O-Nt?i-O+Nt:0),o=4*(this._cubeSize-L);E.envMap.value=n.texture,E.roughness.value=g,E.mipInt.value=O-t,Kt(r,u,o,3*L,2*L),s.setRenderTarget(r),s.render(f,rn),E.envMap.value=r.texture,E.roughness.value=0,E.mipInt.value=O-i,Kt(n,u,o,3*L,2*L),s.setRenderTarget(n),s.render(f,rn)}_blur(n,t,i,s,r){const d=this._pingPongRenderTarget;this._halfBlur(n,d,t,i,s,"latitudinal",r),this._halfBlur(d,n,i,i,s,"longitudinal",r)}_halfBlur(n,t,i,s,r,d,f){const E=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");const x=3,_=this._lodMeshes[s];_.material=m;const S=m.uniforms,g=this._sizeLods[i]-1,O=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*zt-1),L=r/O,u=isFinite(r)?1+Math.floor(x*L):zt;u>zt&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${zt}`);const o=[];let b=0;for(let y=0;y<zt;++y){const B=y/L,c=Math.exp(-B*B/2);o.push(c),y===0?b+=c:y<u&&(b+=2*c)}for(let y=0;y<o.length;y++)o[y]=o[y]/b;S.envMap.value=n.texture,S.samples.value=u,S.weights.value=o,S.latitudinal.value=d==="latitudinal",f&&(S.poleAxis.value=f);const{_lodMax:R}=this;S.dTheta.value=O,S.mipInt.value=R-i;const C=this._sizeLods[s],w=3*C*(s>R-Nt?s-R+Nt:0),P=4*(this._cubeSize-C);Kt(t,w,P,3*C,2*C),E.setRenderTarget(t),E.render(_,rn)}}function Pc(e){const n=[],t=[],i=[];let s=e;const r=e-Nt+1+ua.length;for(let d=0;d<r;d++){const f=Math.pow(2,s);n.push(f);let E=1/f;d>e-Nt?E=ua[d-e+Nt-1]:d===0&&(E=0),t.push(E);const m=1/(f-2),x=-m,_=1+m,S=[x,x,_,x,_,_,x,x,_,_,x,_],g=6,O=6,L=3,u=2,o=1,b=new Float32Array(L*O*g),R=new Float32Array(u*O*g),C=new Float32Array(o*O*g);for(let P=0;P<g;P++){const y=P%3*2/3-1,B=P>2?0:-1,c=[y,B,0,y+2/3,B,0,y+2/3,B+1,0,y,B,0,y+2/3,B+1,0,y,B+1,0];b.set(c,L*O*P),R.set(S,u*O*P);const p=[P,P,P,P,P,P];C.set(p,o*O*P)}const w=new gn;w.setAttribute("position",new dn(b,L)),w.setAttribute("uv",new dn(R,u)),w.setAttribute("faceIndex",new dn(C,o)),i.push(new Ot(w,null)),s>Nt&&s--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function ma(e,n,t){const i=new It(e,n,t);return i.texture.mapping=Un,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kt(e,n,t,i,s){e.viewport.set(n,t,i,s),e.scissor.set(n,t,i,s)}function Dc(e,n,t){return new Bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Rc,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:yn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ft,depthTest:!1,depthWrite:!1})}function Lc(e,n,t){const i=new Float32Array(zt),s=new Re(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:zt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yn(),fragmentShader:`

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
		`,blending:Ft,depthTest:!1,depthWrite:!1})}function _a(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yn(),fragmentShader:`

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
		`,blending:Ft,depthTest:!1,depthWrite:!1})}function ga(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ft,depthTest:!1,depthWrite:!1})}function yn(){return`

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
	`}function wc(e){let n=new WeakMap,t=null;function i(f){if(f&&f.isTexture){const E=f.mapping,m=E===oi||E===si,x=E===mn||E===en;if(m||x){let _=n.get(f);const S=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==S)return t===null&&(t=new ha(e)),_=m?t.fromEquirectangular(f,_):t.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),_.texture;if(_!==void 0)return _.texture;{const g=f.image;return m&&g&&g.height>0||x&&g&&s(g)?(t===null&&(t=new ha(e)),_=m?t.fromEquirectangular(f):t.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),f.addEventListener("dispose",r),_.texture):null}}}return f}function s(f){let E=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&E++;return E===m}function r(f){const E=f.target;E.removeEventListener("dispose",r);const m=n.get(E);m!==void 0&&(n.delete(E),m.dispose())}function d(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:d}}function Uc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const s=e.getExtension(i);return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&jn("WebGLRenderer: "+i+" extension not supported."),s}}}function yc(e,n,t,i){const s={},r=new WeakMap;function d(_){const S=_.target;S.index!==null&&n.remove(S.index);for(const O in S.attributes)n.remove(S.attributes[O]);S.removeEventListener("dispose",d),delete s[S.id];const g=r.get(S);g&&(n.remove(g),r.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function f(_,S){return s[S.id]===!0||(S.addEventListener("dispose",d),s[S.id]=!0,t.memory.geometries++),S}function E(_){const S=_.attributes;for(const g in S)n.update(S[g],e.ARRAY_BUFFER)}function m(_){const S=[],g=_.index,O=_.attributes.position;let L=0;if(g!==null){const b=g.array;L=g.version;for(let R=0,C=b.length;R<C;R+=3){const w=b[R+0],P=b[R+1],y=b[R+2];S.push(w,P,P,y,y,w)}}else if(O!==void 0){const b=O.array;L=O.version;for(let R=0,C=b.length/3-1;R<C;R+=3){const w=R+0,P=R+1,y=R+2;S.push(w,P,P,y,y,w)}}else return;const u=new(Ao(S)?Mo:To)(S,1);u.version=L;const o=r.get(_);o&&n.remove(o),r.set(_,u)}function x(_){const S=r.get(_);if(S){const g=_.index;g!==null&&S.version<g.version&&m(_)}else m(_);return r.get(_)}return{get:f,update:E,getWireframeAttribute:x}}function Ic(e,n,t){let i;function s(S){i=S}let r,d;function f(S){r=S.type,d=S.bytesPerElement}function E(S,g){e.drawElements(i,g,r,S*d),t.update(g,i,1)}function m(S,g,O){O!==0&&(e.drawElementsInstanced(i,g,r,S*d,O),t.update(g,i,O))}function x(S,g,O){if(O===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,S,0,O);let u=0;for(let o=0;o<O;o++)u+=g[o];t.update(u,i,1)}function _(S,g,O,L){if(O===0)return;const u=n.get("WEBGL_multi_draw");if(u===null)for(let o=0;o<S.length;o++)m(S[o]/d,g[o],L[o]);else{u.multiDrawElementsInstancedWEBGL(i,g,0,r,S,0,L,0,O);let o=0;for(let b=0;b<O;b++)o+=g[b]*L[b];t.update(o,i,1)}}this.setMode=s,this.setIndex=f,this.render=E,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=_}function Nc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,d,f){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=f*(r/3);break;case e.LINES:t.lines+=f*(r/2);break;case e.LINE_STRIP:t.lines+=f*(r-1);break;case e.LINE_LOOP:t.lines+=f*r;break;case e.POINTS:t.points+=f*r;break;default:Qe("WebGLInfo: Unknown draw mode:",d);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Fc(e,n,t){const i=new WeakMap,s=new gt;function r(d,f,E){const m=d.morphTargetInfluences,x=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=x!==void 0?x.length:0;let S=i.get(f);if(S===void 0||S.count!==_){let c=function(){y.dispose(),i.delete(f),f.removeEventListener("dispose",c)};S!==void 0&&S.texture.dispose();const g=f.morphAttributes.position!==void 0,O=f.morphAttributes.normal!==void 0,L=f.morphAttributes.color!==void 0,u=f.morphAttributes.position||[],o=f.morphAttributes.normal||[],b=f.morphAttributes.color||[];let R=0;g===!0&&(R=1),O===!0&&(R=2),L===!0&&(R=3);let C=f.attributes.position.count*R,w=1;C>n.maxTextureSize&&(w=Math.ceil(C/n.maxTextureSize),C=n.maxTextureSize);const P=new Float32Array(C*w*4*_),y=new $a(P,C,w,_);y.type=bt,y.needsUpdate=!0;const B=R*4;for(let p=0;p<_;p++){const T=u[p],V=o[p],G=b[p],F=C*w*4*p;for(let W=0;W<T.count;W++){const I=W*B;g===!0&&(s.fromBufferAttribute(T,W),P[F+I+0]=s.x,P[F+I+1]=s.y,P[F+I+2]=s.z,P[F+I+3]=0),O===!0&&(s.fromBufferAttribute(V,W),P[F+I+4]=s.x,P[F+I+5]=s.y,P[F+I+6]=s.z,P[F+I+7]=0),L===!0&&(s.fromBufferAttribute(G,W),P[F+I+8]=s.x,P[F+I+9]=s.y,P[F+I+10]=s.z,P[F+I+11]=G.itemSize===4?s.w:1)}}S={count:_,texture:y,size:new Je(C,w)},i.set(f,S),f.addEventListener("dispose",c)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)E.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let g=0;for(let L=0;L<m.length;L++)g+=m[L];const O=f.morphTargetsRelative?1:1-g;E.getUniforms().setValue(e,"morphTargetBaseInfluence",O),E.getUniforms().setValue(e,"morphTargetInfluences",m)}E.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),E.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:r}}function Oc(e,n,t,i){let s=new WeakMap;function r(E){const m=i.render.frame,x=E.geometry,_=n.get(E,x);if(s.get(_)!==m&&(n.update(_),s.set(_,m)),E.isInstancedMesh&&(E.hasEventListener("dispose",f)===!1&&E.addEventListener("dispose",f),s.get(E)!==m&&(t.update(E.instanceMatrix,e.ARRAY_BUFFER),E.instanceColor!==null&&t.update(E.instanceColor,e.ARRAY_BUFFER),s.set(E,m))),E.isSkinnedMesh){const S=E.skeleton;s.get(S)!==m&&(S.update(),s.set(S,m))}return _}function d(){s=new WeakMap}function f(E){const m=E.target;m.removeEventListener("dispose",f),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:r,dispose:d}}const Bc={[rr]:"LINEAR_TONE_MAPPING",[ar]:"REINHARD_TONE_MAPPING",[ir]:"CINEON_TONE_MAPPING",[nr]:"ACES_FILMIC_TONE_MAPPING",[tr]:"AGX_TONE_MAPPING",[er]:"NEUTRAL_TONE_MAPPING",[Ja]:"CUSTOM_TONE_MAPPING"};function Gc(e,n,t,i,s){const r=new It(n,t,{type:e,depthBuffer:i,stencilBuffer:s}),d=new It(n,t,{type:Tt,depthBuffer:!1,stencilBuffer:!1}),f=new gn;f.setAttribute("position",new Ai([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ai([0,2,0,0,2,0],2));const E=new Rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ot(f,E),x=new Ga(-1,1,1,-1,0,1);let _=null,S=null,g=!1,O,L=null,u=[],o=!1;this.setSize=function(b,R){r.setSize(b,R),d.setSize(b,R);for(let C=0;C<u.length;C++){const w=u[C];w.setSize&&w.setSize(b,R)}},this.setEffects=function(b){u=b,o=u.length>0&&u[0].isRenderPass===!0;const R=r.width,C=r.height;for(let w=0;w<u.length;w++){const P=u[w];P.setSize&&P.setSize(R,C)}},this.begin=function(b,R){if(g||b.toneMapping===Lt&&u.length===0)return!1;if(L=R,R!==null){const C=R.width,w=R.height;(r.width!==C||r.height!==w)&&this.setSize(C,w)}return o===!1&&b.setRenderTarget(r),O=b.toneMapping,b.toneMapping=Lt,!0},this.hasRenderPass=function(){return o},this.end=function(b,R){b.toneMapping=O,g=!0;let C=r,w=d;for(let P=0;P<u.length;P++){const y=u[P];if(y.enabled!==!1&&(y.render(b,w,C,R),y.needsSwap!==!1)){const B=C;C=w,w=B}}if(_!==b.outputColorSpace||S!==b.toneMapping){_=b.outputColorSpace,S=b.toneMapping,E.defines={},rt.getTransfer(_)===je&&(E.defines.SRGB_TRANSFER="");const P=Bc[S];P&&(E.defines[P]=""),E.needsUpdate=!0}E.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(L),b.render(m,x),L=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),d.dispose(),f.dispose(),E.dispose()}}const lr=new Uo,li=new Dn(1,1),cr=new $a,fr=new Co,dr=new Ro,va=[],Sa=[],Ea=new Float32Array(16),xa=new Float32Array(9),Ma=new Float32Array(4);function tn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let r=va[s];if(r===void 0&&(r=new Float32Array(s),va[s]=r),n!==0){i.toArray(r,0);for(let d=1,f=0;d!==n;++d)f+=t,e[d].toArray(r,f)}return r}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ft(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function In(e,n){let t=Sa[n];t===void 0&&(t=new Int32Array(n),Sa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Hc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),ft(t,n)}}function kc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),ft(t,n)}}function zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),ft(t,n)}}function Wc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;Ma.set(i),e.uniformMatrix2fv(this.addr,!1,Ma),ft(t,i)}}function Xc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;xa.set(i),e.uniformMatrix3fv(this.addr,!1,xa),ft(t,i)}}function Yc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;Ea.set(i),e.uniformMatrix4fv(this.addr,!1,Ea),ft(t,i)}}function Kc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),ft(t,n)}}function Zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),ft(t,n)}}function $c(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),ft(t,n)}}function jc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),ft(t,n)}}function Jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),ft(t,n)}}function ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),ft(t,n)}}function tf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(li.compareFunction=t.isReversedDepthBuffer()?fi:di,r=li):r=lr,t.setTexture2D(n||r,s)}function nf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||fr,s)}function af(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(n||dr,s)}function rf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||cr,s)}function of(e){switch(e){case 5126:return Hc;case 35664:return Vc;case 35665:return kc;case 35666:return zc;case 35674:return Wc;case 35675:return Xc;case 35676:return Yc;case 5124:case 35670:return Kc;case 35667:case 35671:return qc;case 35668:case 35672:return Zc;case 35669:case 35673:return $c;case 5125:return jc;case 36294:return Qc;case 36295:return Jc;case 36296:return ef;case 35678:case 36198:case 36298:case 36306:case 35682:return tf;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return af;case 36289:case 36303:case 36311:case 36292:return rf}}function sf(e,n){e.uniform1fv(this.addr,n)}function lf(e,n){const t=tn(n,this.size,2);e.uniform2fv(this.addr,t)}function cf(e,n){const t=tn(n,this.size,3);e.uniform3fv(this.addr,t)}function ff(e,n){const t=tn(n,this.size,4);e.uniform4fv(this.addr,t)}function df(e,n){const t=tn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function uf(e,n){const t=tn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function pf(e,n){const t=tn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function hf(e,n){e.uniform1iv(this.addr,n)}function mf(e,n){e.uniform2iv(this.addr,n)}function _f(e,n){e.uniform3iv(this.addr,n)}function gf(e,n){e.uniform4iv(this.addr,n)}function vf(e,n){e.uniform1uiv(this.addr,n)}function Sf(e,n){e.uniform2uiv(this.addr,n)}function Ef(e,n){e.uniform3uiv(this.addr,n)}function xf(e,n){e.uniform4uiv(this.addr,n)}function Mf(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));let d;this.type===e.SAMPLER_2D_SHADOW?d=li:d=lr;for(let f=0;f!==s;++f)t.setTexture2D(n[f]||d,r[f])}function Tf(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let d=0;d!==s;++d)t.setTexture3D(n[d]||fr,r[d])}function Af(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let d=0;d!==s;++d)t.setTextureCube(n[d]||dr,r[d])}function bf(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let d=0;d!==s;++d)t.setTexture2DArray(n[d]||cr,r[d])}function Rf(e){switch(e){case 5126:return sf;case 35664:return lf;case 35665:return cf;case 35666:return ff;case 35674:return df;case 35675:return uf;case 35676:return pf;case 5124:case 35670:return hf;case 35667:case 35671:return mf;case 35668:case 35672:return _f;case 35669:case 35673:return gf;case 5125:return vf;case 36294:return Sf;case 36295:return Ef;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return Tf;case 35680:case 36300:case 36308:case 36293:return Af;case 36289:case 36303:case 36311:case 36292:return bf}}class Cf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=of(t.type)}}class Pf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rf(t.type)}}class Df{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let r=0,d=s.length;r!==d;++r){const f=s[r];f.setValue(n,t[f.id],i)}}}const qn=/(\w+)(\])?(\[|\.)?/g;function Ta(e,n){e.seq.push(n),e.map[n.id]=n}function Lf(e,n,t){const i=e.name,s=i.length;for(qn.lastIndex=0;;){const r=qn.exec(i),d=qn.lastIndex;let f=r[1];const E=r[2]==="]",m=r[3];if(E&&(f=f|0),m===void 0||m==="["&&d+2===s){Ta(t,m===void 0?new Cf(f,e,n):new Pf(f,e,n));break}else{let _=t.map[f];_===void 0&&(_=new Df(f),Ta(t,_)),t=_}}}class Pn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const f=n.getActiveUniform(t,d),E=n.getUniformLocation(t,f.name);Lf(f,E,this)}const s=[],r=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?s.push(d):r.push(d);s.length>0&&(this.seq=s.concat(r))}setValue(n,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let r=0,d=t.length;r!==d;++r){const f=t[r],E=i[f.id];E.needsUpdate!==!1&&f.setValue(n,E.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,r=n.length;s!==r;++s){const d=n[s];d.id in t&&i.push(d)}return i}}function Aa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const wf=37297;let Uf=0;function yf(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let d=s;d<r;d++){const f=d+1;i.push(`${f===n?">":" "} ${f}: ${t[d]}`)}return i.join(`
`)}const ba=new Be;function If(e){rt._getMatrix(ba,rt.workingColorSpace,e);const n=`mat3( ${ba.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case or:return[n,"LinearTransferOETF"];case je:return[n,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ra(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const d=/ERROR: 0:(\d+)/.exec(r);if(d){const f=parseInt(d[1]);return t.toUpperCase()+`

`+r+`

`+yf(e.getShaderSource(n),f)}else return r}function Nf(e,n){const t=If(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ff={[rr]:"Linear",[ar]:"Reinhard",[ir]:"Cineon",[nr]:"ACESFilmic",[tr]:"AgX",[er]:"Neutral",[Ja]:"Custom"};function Of(e,n){const t=Ff[n];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tn=new Re;function Bf(){rt.getLuminanceCoefficients(Tn);const e=Tn.x.toFixed(4),n=Tn.y.toFixed(4),t=Tn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function Hf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Vf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(n,s),d=r.name;let f=1;r.type===e.FLOAT_MAT2&&(f=2),r.type===e.FLOAT_MAT3&&(f=3),r.type===e.FLOAT_MAT4&&(f=4),t[d]={type:r.type,location:e.getAttribLocation(n,d),locationSize:f}}return t}function fn(e){return e!==""}function Ca(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Pa(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const kf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ci(e){return e.replace(kf,Wf)}const zf=new Map;function Wf(e,n){let t=we[n];if(t===void 0){const i=zf.get(n);if(i!==void 0)t=we[i],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ci(t)}const Xf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Da(e){return e.replace(Xf,Yf)}function Yf(e,n,t,i){let s="";for(let r=parseInt(n);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function La(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Kf={[Rn]:"SHADOWMAP_TYPE_PCF",[cn]:"SHADOWMAP_TYPE_VSM"};function qf(e){return Kf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zf={[mn]:"ENVMAP_TYPE_CUBE",[en]:"ENVMAP_TYPE_CUBE",[Un]:"ENVMAP_TYPE_CUBE_UV"};function $f(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Zf[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const jf={[en]:"ENVMAP_MODE_REFRACTION"};function Qf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":jf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Jf={[wo]:"ENVMAP_BLENDING_MULTIPLY",[Lo]:"ENVMAP_BLENDING_MIX",[Do]:"ENVMAP_BLENDING_ADD"};function ed(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Jf[e.combine]||"ENVMAP_BLENDING_NONE"}function td(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nd(e,n,t,i){const s=e.getContext(),r=t.defines;let d=t.vertexShader,f=t.fragmentShader;const E=qf(t),m=$f(t),x=Qf(t),_=ed(t),S=td(t),g=Gf(t),O=Hf(r),L=s.createProgram();let u,o,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O].filter(fn).join(`
`),u.length>0&&(u+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O].filter(fn).join(`
`),o.length>0&&(o+=`
`)):(u=[La(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+E:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),o=[La(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,O,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMap?"#define "+_:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+E:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Lt?"#define TONE_MAPPING":"",t.toneMapping!==Lt?we.tonemapping_pars_fragment:"",t.toneMapping!==Lt?Of("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Nf("linearToOutputTexel",t.outputColorSpace),Bf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),d=ci(d),d=Ca(d,t),d=Pa(d,t),f=ci(f),f=Ca(f,t),f=Pa(f,t),d=Da(d),f=Da(f),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,u=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,o=["#define varying in",t.glslVersion===ca?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ca?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const R=b+u+d,C=b+o+f,w=Aa(s,s.VERTEX_SHADER,R),P=Aa(s,s.FRAGMENT_SHADER,C);s.attachShader(L,w),s.attachShader(L,P),t.index0AttributeName!==void 0?s.bindAttribLocation(L,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(L,0,"position"),s.linkProgram(L);function y(T){if(e.debug.checkShaderErrors){const V=s.getProgramInfoLog(L)||"",G=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(P)||"",W=V.trim(),I=G.trim(),z=F.trim();let $=!0,ve=!0;if(s.getProgramParameter(L,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,L,w,P);else{const le=Ra(s,w,"vertex"),xe=Ra(s,P,"fragment");Qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(L,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+le+`
`+xe)}else W!==""?Ke("WebGLProgram: Program Info Log:",W):(I===""||z==="")&&(ve=!1);ve&&(T.diagnostics={runnable:$,programLog:W,vertexShader:{log:I,prefix:u},fragmentShader:{log:z,prefix:o}})}s.deleteShader(w),s.deleteShader(P),B=new Pn(s,L),c=Vf(s,L)}let B;this.getUniforms=function(){return B===void 0&&y(this),B};let c;this.getAttributes=function(){return c===void 0&&y(this),c};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(L,wf)),p},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(L),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uf++,this.cacheKey=n,this.usedTimes=1,this.program=L,this.vertexShader=w,this.fragmentShader=P,this}let id=0;class ad{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),d=this._getShaderCacheForMaterial(n);return d.has(s)===!1&&(d.add(s),s.usedTimes++),d.has(r)===!1&&(d.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new rd(n),t.set(n,i)),i}}class rd{constructor(n){this.id=id++,this.code=n,this.usedTimes=0}}function od(e,n,t,i,s,r,d){const f=new bo,E=new ad,m=new Set,x=[],_=new Map,S=s.logarithmicDepthBuffer;let g=s.precision;const O={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(c){return m.add(c),c===0?"uv":`uv${c}`}function u(c,p,T,V,G){const F=V.fog,W=G.geometry,I=c.isMeshStandardMaterial?V.environment:null,z=(c.isMeshStandardMaterial?t:n).get(c.envMap||I),$=z&&z.mapping===Un?z.image.height:null,ve=O[c.type];c.precision!==null&&(g=s.getMaxPrecision(c.precision),g!==c.precision&&Ke("WebGLProgram.getParameters:",c.precision,"not supported, using",g,"instead."));const le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xe=le!==void 0?le.length:0;let De=0;W.morphAttributes.position!==void 0&&(De=1),W.morphAttributes.normal!==void 0&&(De=2),W.morphAttributes.color!==void 0&&(De=3);let Ce,et,nt,Y;if(ve){const Ve=Pt[ve];Ce=Ve.vertexShader,et=Ve.fragmentShader}else Ce=c.vertexShader,et=c.fragmentShader,E.update(c),nt=E.getVertexShaderID(c),Y=E.getFragmentShaderID(c);const Z=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Le=G.isInstancedMesh===!0,he=G.isBatchedMesh===!0,Fe=!!c.map,dt=!!c.matcap,Ne=!!z,He=!!c.aoMap,Xe=!!c.lightMap,Ue=!!c.bumpMap,ot=!!c.normalMap,v=!!c.displacementMap,st=!!c.emissiveMap,Ge=!!c.metalnessMap,qe=!!c.roughnessMap,_e=c.anisotropy>0,h=c.clearcoat>0,a=c.dispersion>0,A=c.iridescence>0,X=c.sheen>0,q=c.transmission>0,k=_e&&!!c.anisotropyMap,Se=h&&!!c.clearcoatMap,te=h&&!!c.clearcoatNormalMap,me=h&&!!c.clearcoatRoughnessMap,be=A&&!!c.iridescenceMap,Q=A&&!!c.iridescenceThicknessMap,ie=X&&!!c.sheenColorMap,pe=X&&!!c.sheenRoughnessMap,ge=!!c.specularMap,ne=!!c.specularColorMap,ye=!!c.specularIntensityMap,M=q&&!!c.transmissionMap,se=q&&!!c.thicknessMap,J=!!c.gradientMap,ce=!!c.alphaMap,j=c.alphaTest>0,K=!!c.alphaHash,ee=!!c.extensions;let Pe=Lt;c.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Pe=e.toneMapping);const Ze={shaderID:ve,shaderType:c.type,shaderName:c.name,vertexShader:Ce,fragmentShader:et,defines:c.defines,customVertexShaderID:nt,customFragmentShaderID:Y,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:g,batching:he,batchingColor:he&&G._colorsTexture!==null,instancing:Le,instancingColor:Le&&G.instanceColor!==null,instancingMorph:Le&&G.morphTexture!==null,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_n,alphaToCoverage:!!c.alphaToCoverage,map:Fe,matcap:dt,envMap:Ne,envMapMode:Ne&&z.mapping,envMapCubeUVHeight:$,aoMap:He,lightMap:Xe,bumpMap:Ue,normalMap:ot,displacementMap:v,emissiveMap:st,normalMapObjectSpace:ot&&c.normalMapType===Eo,normalMapTangentSpace:ot&&c.normalMapType===So,metalnessMap:Ge,roughnessMap:qe,anisotropy:_e,anisotropyMap:k,clearcoat:h,clearcoatMap:Se,clearcoatNormalMap:te,clearcoatRoughnessMap:me,dispersion:a,iridescence:A,iridescenceMap:be,iridescenceThicknessMap:Q,sheen:X,sheenColorMap:ie,sheenRoughnessMap:pe,specularMap:ge,specularColorMap:ne,specularIntensityMap:ye,transmission:q,transmissionMap:M,thicknessMap:se,gradientMap:J,opaque:c.transparent===!1&&c.blending===Cn&&c.alphaToCoverage===!1,alphaMap:ce,alphaTest:j,alphaHash:K,combine:c.combine,mapUv:Fe&&L(c.map.channel),aoMapUv:He&&L(c.aoMap.channel),lightMapUv:Xe&&L(c.lightMap.channel),bumpMapUv:Ue&&L(c.bumpMap.channel),normalMapUv:ot&&L(c.normalMap.channel),displacementMapUv:v&&L(c.displacementMap.channel),emissiveMapUv:st&&L(c.emissiveMap.channel),metalnessMapUv:Ge&&L(c.metalnessMap.channel),roughnessMapUv:qe&&L(c.roughnessMap.channel),anisotropyMapUv:k&&L(c.anisotropyMap.channel),clearcoatMapUv:Se&&L(c.clearcoatMap.channel),clearcoatNormalMapUv:te&&L(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&L(c.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&L(c.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&L(c.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&L(c.sheenColorMap.channel),sheenRoughnessMapUv:pe&&L(c.sheenRoughnessMap.channel),specularMapUv:ge&&L(c.specularMap.channel),specularColorMapUv:ne&&L(c.specularColorMap.channel),specularIntensityMapUv:ye&&L(c.specularIntensityMap.channel),transmissionMapUv:M&&L(c.transmissionMap.channel),thicknessMapUv:se&&L(c.thicknessMap.channel),alphaMapUv:ce&&L(c.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ot||_e),vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(Fe||ce),fog:!!F,useFog:c.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:c.flatShading===!0&&c.wireframe===!1,sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:de,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:De,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:c.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Fe&&c.map.isVideoTexture===!0&&rt.getTransfer(c.map.colorSpace)===je,decodeVideoTextureEmissive:st&&c.emissiveMap.isVideoTexture===!0&&rt.getTransfer(c.emissiveMap.colorSpace)===je,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===Ut,flipSided:c.side===At,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:ee&&c.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&c.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return Ze.vertexUv1s=m.has(1),Ze.vertexUv2s=m.has(2),Ze.vertexUv3s=m.has(3),m.clear(),Ze}function o(c){const p=[];if(c.shaderID?p.push(c.shaderID):(p.push(c.customVertexShaderID),p.push(c.customFragmentShaderID)),c.defines!==void 0)for(const T in c.defines)p.push(T),p.push(c.defines[T]);return c.isRawShaderMaterial===!1&&(b(p,c),R(p,c),p.push(e.outputColorSpace)),p.push(c.customProgramCacheKey),p.join()}function b(c,p){c.push(p.precision),c.push(p.outputColorSpace),c.push(p.envMapMode),c.push(p.envMapCubeUVHeight),c.push(p.mapUv),c.push(p.alphaMapUv),c.push(p.lightMapUv),c.push(p.aoMapUv),c.push(p.bumpMapUv),c.push(p.normalMapUv),c.push(p.displacementMapUv),c.push(p.emissiveMapUv),c.push(p.metalnessMapUv),c.push(p.roughnessMapUv),c.push(p.anisotropyMapUv),c.push(p.clearcoatMapUv),c.push(p.clearcoatNormalMapUv),c.push(p.clearcoatRoughnessMapUv),c.push(p.iridescenceMapUv),c.push(p.iridescenceThicknessMapUv),c.push(p.sheenColorMapUv),c.push(p.sheenRoughnessMapUv),c.push(p.specularMapUv),c.push(p.specularColorMapUv),c.push(p.specularIntensityMapUv),c.push(p.transmissionMapUv),c.push(p.thicknessMapUv),c.push(p.combine),c.push(p.fogExp2),c.push(p.sizeAttenuation),c.push(p.morphTargetsCount),c.push(p.morphAttributeCount),c.push(p.numDirLights),c.push(p.numPointLights),c.push(p.numSpotLights),c.push(p.numSpotLightMaps),c.push(p.numHemiLights),c.push(p.numRectAreaLights),c.push(p.numDirLightShadows),c.push(p.numPointLightShadows),c.push(p.numSpotLightShadows),c.push(p.numSpotLightShadowsWithMaps),c.push(p.numLightProbes),c.push(p.shadowMapType),c.push(p.toneMapping),c.push(p.numClippingPlanes),c.push(p.numClipIntersection),c.push(p.depthPacking)}function R(c,p){f.disableAll(),p.instancing&&f.enable(0),p.instancingColor&&f.enable(1),p.instancingMorph&&f.enable(2),p.matcap&&f.enable(3),p.envMap&&f.enable(4),p.normalMapObjectSpace&&f.enable(5),p.normalMapTangentSpace&&f.enable(6),p.clearcoat&&f.enable(7),p.iridescence&&f.enable(8),p.alphaTest&&f.enable(9),p.vertexColors&&f.enable(10),p.vertexAlphas&&f.enable(11),p.vertexUv1s&&f.enable(12),p.vertexUv2s&&f.enable(13),p.vertexUv3s&&f.enable(14),p.vertexTangents&&f.enable(15),p.anisotropy&&f.enable(16),p.alphaHash&&f.enable(17),p.batching&&f.enable(18),p.dispersion&&f.enable(19),p.batchingColor&&f.enable(20),p.gradientMap&&f.enable(21),c.push(f.mask),f.disableAll(),p.fog&&f.enable(0),p.useFog&&f.enable(1),p.flatShading&&f.enable(2),p.logarithmicDepthBuffer&&f.enable(3),p.reversedDepthBuffer&&f.enable(4),p.skinning&&f.enable(5),p.morphTargets&&f.enable(6),p.morphNormals&&f.enable(7),p.morphColors&&f.enable(8),p.premultipliedAlpha&&f.enable(9),p.shadowMapEnabled&&f.enable(10),p.doubleSided&&f.enable(11),p.flipSided&&f.enable(12),p.useDepthPacking&&f.enable(13),p.dithering&&f.enable(14),p.transmission&&f.enable(15),p.sheen&&f.enable(16),p.opaque&&f.enable(17),p.pointsUvs&&f.enable(18),p.decodeVideoTexture&&f.enable(19),p.decodeVideoTextureEmissive&&f.enable(20),p.alphaToCoverage&&f.enable(21),c.push(f.mask)}function C(c){const p=O[c.type];let T;if(p){const V=Pt[p];T=vo.clone(V.uniforms)}else T=c.uniforms;return T}function w(c,p){let T=_.get(p);return T!==void 0?++T.usedTimes:(T=new nd(e,p,c,r),x.push(T),_.set(p,T)),T}function P(c){if(--c.usedTimes===0){const p=x.indexOf(c);x[p]=x[x.length-1],x.pop(),_.delete(c.cacheKey),c.destroy()}}function y(c){E.remove(c)}function B(){E.dispose()}return{getParameters:u,getProgramCacheKey:o,getUniforms:C,acquireProgram:w,releaseProgram:P,releaseShaderCache:y,programs:x,dispose:B}}function sd(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let f=e.get(d);return f===void 0&&(f={},e.set(d,f)),f}function i(d){e.delete(d)}function s(d,f,E){e.get(d)[f]=E}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:r}}function ld(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function wa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ua(){const e=[];let n=0;const t=[],i=[],s=[];function r(){n=0,t.length=0,i.length=0,s.length=0}function d(_,S,g,O,L,u){let o=e[n];return o===void 0?(o={id:_.id,object:_,geometry:S,material:g,groupOrder:O,renderOrder:_.renderOrder,z:L,group:u},e[n]=o):(o.id=_.id,o.object=_,o.geometry=S,o.material=g,o.groupOrder=O,o.renderOrder=_.renderOrder,o.z=L,o.group=u),n++,o}function f(_,S,g,O,L,u){const o=d(_,S,g,O,L,u);g.transmission>0?i.push(o):g.transparent===!0?s.push(o):t.push(o)}function E(_,S,g,O,L,u){const o=d(_,S,g,O,L,u);g.transmission>0?i.unshift(o):g.transparent===!0?s.unshift(o):t.unshift(o)}function m(_,S){t.length>1&&t.sort(_||ld),i.length>1&&i.sort(S||wa),s.length>1&&s.sort(S||wa)}function x(){for(let _=n,S=e.length;_<S;_++){const g=e[_];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:f,unshift:E,finish:x,sort:m}}function cd(){let e=new WeakMap;function n(i,s){const r=e.get(i);let d;return r===void 0?(d=new Ua,e.set(i,[d])):s>=r.length?(d=new Ua,r.push(d)):d=r[s],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function fd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Re,color:new tt};break;case"SpotLight":t={position:new Re,direction:new Re,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Re,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Re,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new Re,halfWidth:new Re,halfHeight:new Re};break}return e[n.id]=t,t}}}function dd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ud=0;function pd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function hd(e){const n=new fd,t=dd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)i.probe.push(new Re);const s=new Re,r=new Qt,d=new Qt;function f(m){let x=0,_=0,S=0;for(let c=0;c<9;c++)i.probe[c].set(0,0,0);let g=0,O=0,L=0,u=0,o=0,b=0,R=0,C=0,w=0,P=0,y=0;m.sort(pd);for(let c=0,p=m.length;c<p;c++){const T=m[c],V=T.color,G=T.intensity,F=T.distance;let W=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===hn?W=T.shadow.map.texture:W=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)x+=V.r*G,_+=V.g*G,S+=V.b*G;else if(T.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(T.sh.coefficients[I],G);y++}else if(T.isDirectionalLight){const I=n.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const z=T.shadow,$=t.get(T);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=T.shadow.matrix,b++}i.directional[g]=I,g++}else if(T.isSpotLight){const I=n.get(T);I.position.setFromMatrixPosition(T.matrixWorld),I.color.copy(V).multiplyScalar(G),I.distance=F,I.coneCos=Math.cos(T.angle),I.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),I.decay=T.decay,i.spot[L]=I;const z=T.shadow;if(T.map&&(i.spotLightMap[w]=T.map,w++,z.updateMatrices(T),T.castShadow&&P++),i.spotLightMatrix[L]=z.matrix,T.castShadow){const $=t.get(T);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,i.spotShadow[L]=$,i.spotShadowMap[L]=W,C++}L++}else if(T.isRectAreaLight){const I=n.get(T);I.color.copy(V).multiplyScalar(G),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),i.rectArea[u]=I,u++}else if(T.isPointLight){const I=n.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),I.distance=T.distance,I.decay=T.decay,T.castShadow){const z=T.shadow,$=t.get(T);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,$.shadowCameraNear=z.camera.near,$.shadowCameraFar=z.camera.far,i.pointShadow[O]=$,i.pointShadowMap[O]=W,i.pointShadowMatrix[O]=T.shadow.matrix,R++}i.point[O]=I,O++}else if(T.isHemisphereLight){const I=n.get(T);I.skyColor.copy(T.color).multiplyScalar(G),I.groundColor.copy(T.groundColor).multiplyScalar(G),i.hemi[o]=I,o++}}u>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=x,i.ambient[1]=_,i.ambient[2]=S;const B=i.hash;(B.directionalLength!==g||B.pointLength!==O||B.spotLength!==L||B.rectAreaLength!==u||B.hemiLength!==o||B.numDirectionalShadows!==b||B.numPointShadows!==R||B.numSpotShadows!==C||B.numSpotMaps!==w||B.numLightProbes!==y)&&(i.directional.length=g,i.spot.length=L,i.rectArea.length=u,i.point.length=O,i.hemi.length=o,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=C+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=y,B.directionalLength=g,B.pointLength=O,B.spotLength=L,B.rectAreaLength=u,B.hemiLength=o,B.numDirectionalShadows=b,B.numPointShadows=R,B.numSpotShadows=C,B.numSpotMaps=w,B.numLightProbes=y,i.version=ud++)}function E(m,x){let _=0,S=0,g=0,O=0,L=0;const u=x.matrixWorldInverse;for(let o=0,b=m.length;o<b;o++){const R=m[o];if(R.isDirectionalLight){const C=i.directional[_];C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),_++}else if(R.isSpotLight){const C=i.spot[g];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),g++}else if(R.isRectAreaLight){const C=i.rectArea[O];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(u),d.identity(),r.copy(R.matrixWorld),r.premultiply(u),d.extractRotation(r),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),O++}else if(R.isPointLight){const C=i.point[S];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(u),S++}else if(R.isHemisphereLight){const C=i.hemi[L];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(u),L++}}}return{setup:f,setupView:E,state:i}}function ya(e){const n=new hd(e),t=[],i=[];function s(x){m.camera=x,t.length=0,i.length=0}function r(x){t.push(x)}function d(x){i.push(x)}function f(){n.setup(t)}function E(x){n.setupView(t,x)}const m={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:s,state:m,setupLights:f,setupLightsView:E,pushLight:r,pushShadow:d}}function md(e){let n=new WeakMap;function t(s,r=0){const d=n.get(s);let f;return d===void 0?(f=new ya(e),n.set(s,[f])):r>=d.length?(f=new ya(e),d.push(f)):f=d[r],f}function i(){n=new WeakMap}return{get:t,dispose:i}}const _d=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gd=`uniform sampler2D shadow_pass;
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
}`,vd=[new Re(1,0,0),new Re(-1,0,0),new Re(0,1,0),new Re(0,-1,0),new Re(0,0,1),new Re(0,0,-1)],Sd=[new Re(0,-1,0),new Re(0,-1,0),new Re(0,0,1),new Re(0,0,-1),new Re(0,-1,0),new Re(0,-1,0)],Ia=new Qt,on=new Re,Zn=new Re;function Ed(e,n,t){let i=new Ba;const s=new Je,r=new Je,d=new gt,f=new io,E=new ao,m={},x=t.maxTextureSize,_={[un]:At,[At]:un,[Ut]:Ut},S=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:_d,fragmentShader:gd}),g=S.clone();g.defines.HORIZONTAL_PASS=1;const O=new gn;O.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new Ot(O,S),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rn;let o=this.type;this.render=function(P,y,B){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||P.length===0)return;P.type===ro&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),P.type=Rn);const c=e.getRenderTarget(),p=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),V=e.state;V.setBlending(Ft),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const G=o!==this.type;G&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=P.length;F<W;F++){const I=P[F],z=I.shadow;if(z===void 0){Ke("WebGLShadowMap:",I,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const $=z.getFrameExtents();if(s.multiply($),r.copy(z.mapSize),(s.x>x||s.y>x)&&(s.x>x&&(r.x=Math.floor(x/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>x&&(r.y=Math.floor(x/$.y),s.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===cn){if(I.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new It(s.x,s.y,{format:hn,type:Tt,minFilter:vt,magFilter:vt,generateMipmaps:!1}),z.map.texture.name=I.name+".shadowMap",z.map.depthTexture=new Dn(s.x,s.y,bt),z.map.depthTexture.name=I.name+".shadowMapDepth",z.map.depthTexture.format=Jt,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Wt,z.map.depthTexture.magFilter=Wt}else{I.isPointLight?(z.map=new Va(s.x),z.map.depthTexture=new oo(s.x,Xt)):(z.map=new It(s.x,s.y),z.map.depthTexture=new Dn(s.x,s.y,Xt)),z.map.depthTexture.name=I.name+".shadowMap",z.map.depthTexture.format=Jt;const le=e.state.buffers.depth.getReversed();this.type===Rn?(z.map.depthTexture.compareFunction=le?fi:di,z.map.depthTexture.minFilter=vt,z.map.depthTexture.magFilter=vt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Wt,z.map.depthTexture.magFilter=Wt)}z.camera.updateProjectionMatrix()}const ve=z.map.isWebGLCubeRenderTarget?6:1;for(let le=0;le<ve;le++){if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,le),e.clear();else{le===0&&(e.setRenderTarget(z.map),e.clear());const xe=z.getViewport(le);d.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),V.viewport(d)}if(I.isPointLight){const xe=z.camera,De=z.matrix,Ce=I.distance||xe.far;Ce!==xe.far&&(xe.far=Ce,xe.updateProjectionMatrix()),on.setFromMatrixPosition(I.matrixWorld),xe.position.copy(on),Zn.copy(xe.position),Zn.add(vd[le]),xe.up.copy(Sd[le]),xe.lookAt(Zn),xe.updateMatrixWorld(),De.makeTranslation(-on.x,-on.y,-on.z),Ia.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ia,xe.coordinateSystem,xe.reversedDepth)}else z.updateMatrices(I);i=z.getFrustum(),C(y,B,z.camera,I,this.type)}z.isPointLightShadow!==!0&&this.type===cn&&b(z,B),z.needsUpdate=!1}o=this.type,u.needsUpdate=!1,e.setRenderTarget(c,p,T)};function b(P,y){const B=n.update(L);S.defines.VSM_SAMPLES!==P.blurSamples&&(S.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,S.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new It(s.x,s.y,{format:hn,type:Tt})),S.uniforms.shadow_pass.value=P.map.depthTexture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(y,null,B,S,L,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(y,null,B,g,L,null)}function R(P,y,B,c){let p=null;const T=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)p=T;else if(p=B.isPointLight===!0?E:f,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const V=p.uuid,G=y.uuid;let F=m[V];F===void 0&&(F={},m[V]=F);let W=F[G];W===void 0&&(W=p.clone(),F[G]=W,y.addEventListener("dispose",w)),p=W}if(p.visible=y.visible,p.wireframe=y.wireframe,c===cn?p.side=y.shadowSide!==null?y.shadowSide:y.side:p.side=y.shadowSide!==null?y.shadowSide:_[y.side],p.alphaMap=y.alphaMap,p.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,p.map=y.map,p.clipShadows=y.clipShadows,p.clippingPlanes=y.clippingPlanes,p.clipIntersection=y.clipIntersection,p.displacementMap=y.displacementMap,p.displacementScale=y.displacementScale,p.displacementBias=y.displacementBias,p.wireframeLinewidth=y.wireframeLinewidth,p.linewidth=y.linewidth,B.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const V=e.properties.get(p);V.light=B}return p}function C(P,y,B,c,p){if(P.visible===!1)return;if(P.layers.test(y.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&p===cn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);const G=n.update(P),F=P.material;if(Array.isArray(F)){const W=G.groups;for(let I=0,z=W.length;I<z;I++){const $=W[I],ve=F[$.materialIndex];if(ve&&ve.visible){const le=R(P,ve,c,p);P.onBeforeShadow(e,P,y,B,G,le,$),e.renderBufferDirect(B,null,G,le,P,$),P.onAfterShadow(e,P,y,B,G,le,$)}}}else if(F.visible){const W=R(P,F,c,p);P.onBeforeShadow(e,P,y,B,G,W,null),e.renderBufferDirect(B,null,G,W,P,null),P.onAfterShadow(e,P,y,B,G,W,null)}}const V=P.children;for(let G=0,F=V.length;G<F;G++)C(V[G],y,B,c,p)}function w(P){P.target.removeEventListener("dispose",w);for(const B in m){const c=m[B],p=P.target.uuid;p in c&&(c[p].dispose(),delete c[p])}}}const xd={[ri]:ai,[ii]:ei,[ni]:Jn,[Ln]:ti,[ai]:ri,[ei]:ii,[Jn]:ni,[ti]:Ln};function Md(e,n){function t(){let M=!1;const se=new gt;let J=null;const ce=new gt(0,0,0,0);return{setMask:function(j){J!==j&&!M&&(e.colorMask(j,j,j,j),J=j)},setLocked:function(j){M=j},setClear:function(j,K,ee,Pe,Ze){Ze===!0&&(j*=Pe,K*=Pe,ee*=Pe),se.set(j,K,ee,Pe),ce.equals(se)===!1&&(e.clearColor(j,K,ee,Pe),ce.copy(se))},reset:function(){M=!1,J=null,ce.set(-1,0,0,0)}}}function i(){let M=!1,se=!1,J=null,ce=null,j=null;return{setReversed:function(K){if(se!==K){const ee=n.get("EXT_clip_control");K?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),se=K;const Pe=j;j=null,this.setClear(Pe)}},getReversed:function(){return se},setTest:function(K){K?Z(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(K){J!==K&&!M&&(e.depthMask(K),J=K)},setFunc:function(K){if(se&&(K=xd[K]),ce!==K){switch(K){case ri:e.depthFunc(e.NEVER);break;case ai:e.depthFunc(e.ALWAYS);break;case ii:e.depthFunc(e.LESS);break;case Ln:e.depthFunc(e.LEQUAL);break;case ni:e.depthFunc(e.EQUAL);break;case ti:e.depthFunc(e.GEQUAL);break;case ei:e.depthFunc(e.GREATER);break;case Jn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=K}},setLocked:function(K){M=K},setClear:function(K){j!==K&&(se&&(K=1-K),e.clearDepth(K),j=K)},reset:function(){M=!1,J=null,ce=null,j=null,se=!1}}}function s(){let M=!1,se=null,J=null,ce=null,j=null,K=null,ee=null,Pe=null,Ze=null;return{setTest:function(Ve){M||(Ve?Z(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!M&&(e.stencilMask(Ve),se=Ve)},setFunc:function(Ve,Rt,wt){(J!==Ve||ce!==Rt||j!==wt)&&(e.stencilFunc(Ve,Rt,wt),J=Ve,ce=Rt,j=wt)},setOp:function(Ve,Rt,wt){(K!==Ve||ee!==Rt||Pe!==wt)&&(e.stencilOp(Ve,Rt,wt),K=Ve,ee=Rt,Pe=wt)},setLocked:function(Ve){M=Ve},setClear:function(Ve){Ze!==Ve&&(e.clearStencil(Ve),Ze=Ve)},reset:function(){M=!1,se=null,J=null,ce=null,j=null,K=null,ee=null,Pe=null,Ze=null}}}const r=new t,d=new i,f=new s,E=new WeakMap,m=new WeakMap;let x={},_={},S=new WeakMap,g=[],O=null,L=!1,u=null,o=null,b=null,R=null,C=null,w=null,P=null,y=new tt(0,0,0),B=0,c=!1,p=null,T=null,V=null,G=null,F=null;const W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,z=0;const $=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec($)[1]),I=z>=1):$.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),I=z>=2);let ve=null,le={};const xe=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),Ce=new gt().fromArray(xe),et=new gt().fromArray(De);function nt(M,se,J,ce){const j=new Uint8Array(4),K=e.createTexture();e.bindTexture(M,K),e.texParameteri(M,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ee=0;ee<J;ee++)M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,j):e.texImage2D(se+ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,j);return K}const Y={};Y[e.TEXTURE_2D]=nt(e.TEXTURE_2D,e.TEXTURE_2D,1),Y[e.TEXTURE_CUBE_MAP]=nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[e.TEXTURE_2D_ARRAY]=nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Y[e.TEXTURE_3D]=nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),d.setClear(1),f.setClear(0),Z(e.DEPTH_TEST),d.setFunc(Ln),Ue(!1),ot(ia),Z(e.CULL_FACE),He(Ft);function Z(M){x[M]!==!0&&(e.enable(M),x[M]=!0)}function de(M){x[M]!==!1&&(e.disable(M),x[M]=!1)}function Le(M,se){return _[M]!==se?(e.bindFramebuffer(M,se),_[M]=se,M===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=se),M===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=se),!0):!1}function he(M,se){let J=g,ce=!1;if(M){J=S.get(se),J===void 0&&(J=[],S.set(se,J));const j=M.textures;if(J.length!==j.length||J[0]!==e.COLOR_ATTACHMENT0){for(let K=0,ee=j.length;K<ee;K++)J[K]=e.COLOR_ATTACHMENT0+K;J.length=j.length,ce=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,ce=!0);ce&&e.drawBuffers(J)}function Fe(M){return O!==M?(e.useProgram(M),O=M,!0):!1}const dt={[an]:e.FUNC_ADD,[Ur]:e.FUNC_SUBTRACT,[wr]:e.FUNC_REVERSE_SUBTRACT};dt[yo]=e.MIN,dt[Io]=e.MAX;const Ne={[Kr]:e.ZERO,[Yr]:e.ONE,[Xr]:e.SRC_COLOR,[Wr]:e.SRC_ALPHA,[zr]:e.SRC_ALPHA_SATURATE,[kr]:e.DST_COLOR,[Vr]:e.DST_ALPHA,[Hr]:e.ONE_MINUS_SRC_COLOR,[Gr]:e.ONE_MINUS_SRC_ALPHA,[Br]:e.ONE_MINUS_DST_COLOR,[Or]:e.ONE_MINUS_DST_ALPHA,[Fr]:e.CONSTANT_COLOR,[Nr]:e.ONE_MINUS_CONSTANT_COLOR,[Ir]:e.CONSTANT_ALPHA,[yr]:e.ONE_MINUS_CONSTANT_ALPHA};function He(M,se,J,ce,j,K,ee,Pe,Ze,Ve){if(M===Ft){L===!0&&(de(e.BLEND),L=!1);return}if(L===!1&&(Z(e.BLEND),L=!0),M!==go){if(M!==u||Ve!==c){if((o!==an||C!==an)&&(e.blendEquation(e.FUNC_ADD),o=an,C=an),Ve)switch(M){case Cn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case oa:e.blendFunc(e.ONE,e.ONE);break;case ra:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case aa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",M);break}else switch(M){case Cn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case oa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ra:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case aa:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",M);break}b=null,R=null,w=null,P=null,y.set(0,0,0),B=0,u=M,c=Ve}return}j=j||se,K=K||J,ee=ee||ce,(se!==o||j!==C)&&(e.blendEquationSeparate(dt[se],dt[j]),o=se,C=j),(J!==b||ce!==R||K!==w||ee!==P)&&(e.blendFuncSeparate(Ne[J],Ne[ce],Ne[K],Ne[ee]),b=J,R=ce,w=K,P=ee),(Pe.equals(y)===!1||Ze!==B)&&(e.blendColor(Pe.r,Pe.g,Pe.b,Ze),y.copy(Pe),B=Ze),u=M,c=!1}function Xe(M,se){M.side===Ut?de(e.CULL_FACE):Z(e.CULL_FACE);let J=M.side===At;se&&(J=!J),Ue(J),M.blending===Cn&&M.transparent===!1?He(Ft):He(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),d.setFunc(M.depthFunc),d.setTest(M.depthTest),d.setMask(M.depthWrite),r.setMask(M.colorWrite);const ce=M.stencilWrite;f.setTest(ce),ce&&(f.setMask(M.stencilWriteMask),f.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),f.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),st(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(M){p!==M&&(M?e.frontFace(e.CW):e.frontFace(e.CCW),p=M)}function ot(M){M!==mo?(Z(e.CULL_FACE),M!==T&&(M===ia?e.cullFace(e.BACK):M===_o?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),T=M}function v(M){M!==V&&(I&&e.lineWidth(M),V=M)}function st(M,se,J){M?(Z(e.POLYGON_OFFSET_FILL),(G!==se||F!==J)&&(e.polygonOffset(se,J),G=se,F=J)):de(e.POLYGON_OFFSET_FILL)}function Ge(M){M?Z(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function qe(M){M===void 0&&(M=e.TEXTURE0+W-1),ve!==M&&(e.activeTexture(M),ve=M)}function _e(M,se,J){J===void 0&&(ve===null?J=e.TEXTURE0+W-1:J=ve);let ce=le[J];ce===void 0&&(ce={type:void 0,texture:void 0},le[J]=ce),(ce.type!==M||ce.texture!==se)&&(ve!==J&&(e.activeTexture(J),ve=J),e.bindTexture(M,se||Y[M]),ce.type=M,ce.texture=se)}function h(){const M=le[ve];M!==void 0&&M.type!==void 0&&(e.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function a(){try{e.compressedTexImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function A(){try{e.compressedTexImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function X(){try{e.texSubImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function q(){try{e.texSubImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function k(){try{e.compressedTexSubImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function te(){try{e.texStorage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function me(){try{e.texStorage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function be(){try{e.texImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function Q(){try{e.texImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function ie(M){Ce.equals(M)===!1&&(e.scissor(M.x,M.y,M.z,M.w),Ce.copy(M))}function pe(M){et.equals(M)===!1&&(e.viewport(M.x,M.y,M.z,M.w),et.copy(M))}function ge(M,se){let J=m.get(se);J===void 0&&(J=new WeakMap,m.set(se,J));let ce=J.get(M);ce===void 0&&(ce=e.getUniformBlockIndex(se,M.name),J.set(M,ce))}function ne(M,se){const ce=m.get(se).get(M);E.get(se)!==ce&&(e.uniformBlockBinding(se,ce,M.__bindingPointIndex),E.set(se,ce))}function ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),x={},ve=null,le={},_={},S=new WeakMap,g=[],O=null,L=!1,u=null,o=null,b=null,R=null,C=null,w=null,P=null,y=new tt(0,0,0),B=0,c=!1,p=null,T=null,V=null,G=null,F=null,Ce.set(0,0,e.canvas.width,e.canvas.height),et.set(0,0,e.canvas.width,e.canvas.height),r.reset(),d.reset(),f.reset()}return{buffers:{color:r,depth:d,stencil:f},enable:Z,disable:de,bindFramebuffer:Le,drawBuffers:he,useProgram:Fe,setBlending:He,setMaterial:Xe,setFlipSided:Ue,setCullFace:ot,setLineWidth:v,setPolygonOffset:st,setScissorTest:Ge,activeTexture:qe,bindTexture:_e,unbindTexture:h,compressedTexImage2D:a,compressedTexImage3D:A,texImage2D:be,texImage3D:Q,updateUBOMapping:ge,uniformBlockBinding:ne,texStorage2D:te,texStorage3D:me,texSubImage2D:X,texSubImage3D:q,compressedTexSubImage2D:k,compressedTexSubImage3D:Se,scissor:ie,viewport:pe,reset:ye}}function Td(e,n,t,i,s,r,d){const f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,E=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Je,x=new WeakMap;let _;const S=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function O(h,a){return g?new OffscreenCanvas(h,a):Po("canvas")}function L(h,a,A){let X=1;const q=_e(h);if((q.width>A||q.height>A)&&(X=A/Math.max(q.width,q.height)),X<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const k=Math.floor(X*q.width),Se=Math.floor(X*q.height);_===void 0&&(_=O(k,Se));const te=a?O(k,Se):_;return te.width=k,te.height=Se,te.getContext("2d").drawImage(h,0,0,k,Se),Ke("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+k+"x"+Se+")."),te}else return"data"in h&&Ke("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),h;return h}function u(h){return h.generateMipmaps}function o(h){e.generateMipmap(h)}function b(h){return h.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?e.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(h,a,A,X,q=!1){if(h!==null){if(e[h]!==void 0)return e[h];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let k=a;if(a===e.RED&&(A===e.FLOAT&&(k=e.R32F),A===e.HALF_FLOAT&&(k=e.R16F),A===e.UNSIGNED_BYTE&&(k=e.R8)),a===e.RED_INTEGER&&(A===e.UNSIGNED_BYTE&&(k=e.R8UI),A===e.UNSIGNED_SHORT&&(k=e.R16UI),A===e.UNSIGNED_INT&&(k=e.R32UI),A===e.BYTE&&(k=e.R8I),A===e.SHORT&&(k=e.R16I),A===e.INT&&(k=e.R32I)),a===e.RG&&(A===e.FLOAT&&(k=e.RG32F),A===e.HALF_FLOAT&&(k=e.RG16F),A===e.UNSIGNED_BYTE&&(k=e.RG8)),a===e.RG_INTEGER&&(A===e.UNSIGNED_BYTE&&(k=e.RG8UI),A===e.UNSIGNED_SHORT&&(k=e.RG16UI),A===e.UNSIGNED_INT&&(k=e.RG32UI),A===e.BYTE&&(k=e.RG8I),A===e.SHORT&&(k=e.RG16I),A===e.INT&&(k=e.RG32I)),a===e.RGB_INTEGER&&(A===e.UNSIGNED_BYTE&&(k=e.RGB8UI),A===e.UNSIGNED_SHORT&&(k=e.RGB16UI),A===e.UNSIGNED_INT&&(k=e.RGB32UI),A===e.BYTE&&(k=e.RGB8I),A===e.SHORT&&(k=e.RGB16I),A===e.INT&&(k=e.RGB32I)),a===e.RGBA_INTEGER&&(A===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),A===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),A===e.UNSIGNED_INT&&(k=e.RGBA32UI),A===e.BYTE&&(k=e.RGBA8I),A===e.SHORT&&(k=e.RGBA16I),A===e.INT&&(k=e.RGBA32I)),a===e.RGB&&(A===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),A===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),a===e.RGBA){const Se=q?or:rt.getTransfer(X);A===e.FLOAT&&(k=e.RGBA32F),A===e.HALF_FLOAT&&(k=e.RGBA16F),A===e.UNSIGNED_BYTE&&(k=Se===je?e.SRGB8_ALPHA8:e.RGBA8),A===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),A===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&n.get("EXT_color_buffer_float"),k}function C(h,a){let A;return h?a===null||a===Xt||a===pn?A=e.DEPTH24_STENCIL8:a===bt?A=e.DEPTH32F_STENCIL8:a===wn&&(A=e.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===Xt||a===pn?A=e.DEPTH_COMPONENT24:a===bt?A=e.DEPTH_COMPONENT32F:a===wn&&(A=e.DEPTH_COMPONENT16),A}function w(h,a){return u(h)===!0||h.isFramebufferTexture&&h.minFilter!==Wt&&h.minFilter!==vt?Math.log2(Math.max(a.width,a.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?a.mipmaps.length:1}function P(h){const a=h.target;a.removeEventListener("dispose",P),B(a),a.isVideoTexture&&x.delete(a)}function y(h){const a=h.target;a.removeEventListener("dispose",y),p(a)}function B(h){const a=i.get(h);if(a.__webglInit===void 0)return;const A=h.source,X=S.get(A);if(X){const q=X[a.__cacheKey];q.usedTimes--,q.usedTimes===0&&c(h),Object.keys(X).length===0&&S.delete(A)}i.remove(h)}function c(h){const a=i.get(h);e.deleteTexture(a.__webglTexture);const A=h.source,X=S.get(A);delete X[a.__cacheKey],d.memory.textures--}function p(h){const a=i.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),i.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(a.__webglFramebuffer[X]))for(let q=0;q<a.__webglFramebuffer[X].length;q++)e.deleteFramebuffer(a.__webglFramebuffer[X][q]);else e.deleteFramebuffer(a.__webglFramebuffer[X]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[X])}else{if(Array.isArray(a.__webglFramebuffer))for(let X=0;X<a.__webglFramebuffer.length;X++)e.deleteFramebuffer(a.__webglFramebuffer[X]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let X=0;X<a.__webglColorRenderbuffer.length;X++)a.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[X]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const A=h.textures;for(let X=0,q=A.length;X<q;X++){const k=i.get(A[X]);k.__webglTexture&&(e.deleteTexture(k.__webglTexture),d.memory.textures--),i.remove(A[X])}i.remove(h)}let T=0;function V(){T=0}function G(){const h=T;return h>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+s.maxTextures),T+=1,h}function F(h){const a=[];return a.push(h.wrapS),a.push(h.wrapT),a.push(h.wrapR||0),a.push(h.magFilter),a.push(h.minFilter),a.push(h.anisotropy),a.push(h.internalFormat),a.push(h.format),a.push(h.type),a.push(h.generateMipmaps),a.push(h.premultiplyAlpha),a.push(h.flipY),a.push(h.unpackAlignment),a.push(h.colorSpace),a.join()}function W(h,a){const A=i.get(h);if(h.isVideoTexture&&Ge(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&A.__version!==h.version){const X=h.image;if(X===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(A,h,a);return}}else h.isExternalTexture&&(A.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,A.__webglTexture,e.TEXTURE0+a)}function I(h,a){const A=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&A.__version!==h.version){Y(A,h,a);return}else h.isExternalTexture&&(A.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,A.__webglTexture,e.TEXTURE0+a)}function z(h,a){const A=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&A.__version!==h.version){Y(A,h,a);return}t.bindTexture(e.TEXTURE_3D,A.__webglTexture,e.TEXTURE0+a)}function $(h,a){const A=i.get(h);if(h.isCubeDepthTexture!==!0&&h.version>0&&A.__version!==h.version){Z(A,h,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+a)}const ve={[Zr]:e.REPEAT,[Qn]:e.CLAMP_TO_EDGE,[qr]:e.MIRRORED_REPEAT},le={[Wt]:e.NEAREST,[$r]:e.NEAREST_MIPMAP_NEAREST,[En]:e.NEAREST_MIPMAP_LINEAR,[vt]:e.LINEAR,[Gn]:e.LINEAR_MIPMAP_NEAREST,[ln]:e.LINEAR_MIPMAP_LINEAR},xe={[no]:e.NEVER,[to]:e.ALWAYS,[eo]:e.LESS,[di]:e.LEQUAL,[Jr]:e.EQUAL,[fi]:e.GEQUAL,[Qr]:e.GREATER,[jr]:e.NOTEQUAL};function De(h,a){if(a.type===bt&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===vt||a.magFilter===Gn||a.magFilter===En||a.magFilter===ln||a.minFilter===vt||a.minFilter===Gn||a.minFilter===En||a.minFilter===ln)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(h,e.TEXTURE_WRAP_S,ve[a.wrapS]),e.texParameteri(h,e.TEXTURE_WRAP_T,ve[a.wrapT]),(h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY)&&e.texParameteri(h,e.TEXTURE_WRAP_R,ve[a.wrapR]),e.texParameteri(h,e.TEXTURE_MAG_FILTER,le[a.magFilter]),e.texParameteri(h,e.TEXTURE_MIN_FILTER,le[a.minFilter]),a.compareFunction&&(e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,xe[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Wt||a.minFilter!==En&&a.minFilter!==ln||a.type===bt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const A=n.get("EXT_texture_filter_anisotropic");e.texParameterf(h,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,s.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function Ce(h,a){let A=!1;h.__webglInit===void 0&&(h.__webglInit=!0,a.addEventListener("dispose",P));const X=a.source;let q=S.get(X);q===void 0&&(q={},S.set(X,q));const k=F(a);if(k!==h.__cacheKey){q[k]===void 0&&(q[k]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,A=!0),q[k].usedTimes++;const Se=q[h.__cacheKey];Se!==void 0&&(q[h.__cacheKey].usedTimes--,Se.usedTimes===0&&c(a)),h.__cacheKey=k,h.__webglTexture=q[k].texture}return A}function et(h,a,A){return Math.floor(Math.floor(h/A)/a)}function nt(h,a,A,X){const k=h.updateRanges;if(k.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,A,X,a.data);else{k.sort((Q,ie)=>Q.start-ie.start);let Se=0;for(let Q=1;Q<k.length;Q++){const ie=k[Se],pe=k[Q],ge=ie.start+ie.count,ne=et(pe.start,a.width,4),ye=et(ie.start,a.width,4);pe.start<=ge+1&&ne===ye&&et(pe.start+pe.count-1,a.width,4)===ne?ie.count=Math.max(ie.count,pe.start+pe.count-ie.start):(++Se,k[Se]=pe)}k.length=Se+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),me=e.getParameter(e.UNPACK_SKIP_PIXELS),be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let Q=0,ie=k.length;Q<ie;Q++){const pe=k[Q],ge=Math.floor(pe.start/4),ne=Math.ceil(pe.count/4),ye=ge%a.width,M=Math.floor(ge/a.width),se=ne,J=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),e.pixelStorei(e.UNPACK_SKIP_ROWS,M),t.texSubImage2D(e.TEXTURE_2D,0,ye,M,se,J,A,X,a.data)}h.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,me),e.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function Y(h,a,A){let X=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(X=e.TEXTURE_3D);const q=Ce(h,a),k=a.source;t.bindTexture(X,h.__webglTexture,e.TEXTURE0+A);const Se=i.get(k);if(k.version!==Se.__version||q===!0){t.activeTexture(e.TEXTURE0+A);const te=rt.getPrimaries(rt.workingColorSpace),me=a.colorSpace===qt?null:rt.getPrimaries(a.colorSpace),be=a.colorSpace===qt||te===me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Q=L(a.image,!1,s.maxTextureSize);Q=qe(a,Q);const ie=r.convert(a.format,a.colorSpace),pe=r.convert(a.type);let ge=R(a.internalFormat,ie,pe,a.colorSpace,a.isVideoTexture);De(X,a);let ne;const ye=a.mipmaps,M=a.isVideoTexture!==!0,se=Se.__version===void 0||q===!0,J=k.dataReady,ce=w(a,Q);if(a.isDepthTexture)ge=C(a.format===Zt,a.type),se&&(M?t.texStorage2D(e.TEXTURE_2D,1,ge,Q.width,Q.height):t.texImage2D(e.TEXTURE_2D,0,ge,Q.width,Q.height,0,ie,pe,null));else if(a.isDataTexture)if(ye.length>0){M&&se&&t.texStorage2D(e.TEXTURE_2D,ce,ge,ye[0].width,ye[0].height);for(let j=0,K=ye.length;j<K;j++)ne=ye[j],M?J&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ne.width,ne.height,ie,pe,ne.data):t.texImage2D(e.TEXTURE_2D,j,ge,ne.width,ne.height,0,ie,pe,ne.data);a.generateMipmaps=!1}else M?(se&&t.texStorage2D(e.TEXTURE_2D,ce,ge,Q.width,Q.height),J&&nt(a,Q,ie,pe)):t.texImage2D(e.TEXTURE_2D,0,ge,Q.width,Q.height,0,ie,pe,Q.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){M&&se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,ge,ye[0].width,ye[0].height,Q.depth);for(let j=0,K=ye.length;j<K;j++)if(ne=ye[j],a.format!==yt)if(ie!==null)if(M){if(J)if(a.layerUpdates.size>0){const ee=la(ne.width,ne.height,a.format,a.type);for(const Pe of a.layerUpdates){const Ze=ne.data.subarray(Pe*ee/ne.data.BYTES_PER_ELEMENT,(Pe+1)*ee/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,Pe,ne.width,ne.height,1,ie,Ze)}a.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ne.width,ne.height,Q.depth,ie,ne.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,ge,ne.width,ne.height,Q.depth,0,ne.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?J&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ne.width,ne.height,Q.depth,ie,pe,ne.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,ge,ne.width,ne.height,Q.depth,0,ie,pe,ne.data)}else{M&&se&&t.texStorage2D(e.TEXTURE_2D,ce,ge,ye[0].width,ye[0].height);for(let j=0,K=ye.length;j<K;j++)ne=ye[j],a.format!==yt?ie!==null?M?J&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,ne.width,ne.height,ie,ne.data):t.compressedTexImage2D(e.TEXTURE_2D,j,ge,ne.width,ne.height,0,ne.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?J&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ne.width,ne.height,ie,pe,ne.data):t.texImage2D(e.TEXTURE_2D,j,ge,ne.width,ne.height,0,ie,pe,ne.data)}else if(a.isDataArrayTexture)if(M){if(se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ce,ge,Q.width,Q.height,Q.depth),J)if(a.layerUpdates.size>0){const j=la(Q.width,Q.height,a.format,a.type);for(const K of a.layerUpdates){const ee=Q.data.subarray(K*j/Q.data.BYTES_PER_ELEMENT,(K+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,ie,pe,ee)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ie,pe,Q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ge,Q.width,Q.height,Q.depth,0,ie,pe,Q.data);else if(a.isData3DTexture)M?(se&&t.texStorage3D(e.TEXTURE_3D,ce,ge,Q.width,Q.height,Q.depth),J&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ie,pe,Q.data)):t.texImage3D(e.TEXTURE_3D,0,ge,Q.width,Q.height,Q.depth,0,ie,pe,Q.data);else if(a.isFramebufferTexture){if(se)if(M)t.texStorage2D(e.TEXTURE_2D,ce,ge,Q.width,Q.height);else{let j=Q.width,K=Q.height;for(let ee=0;ee<ce;ee++)t.texImage2D(e.TEXTURE_2D,ee,ge,j,K,0,ie,pe,null),j>>=1,K>>=1}}else if(ye.length>0){if(M&&se){const j=_e(ye[0]);t.texStorage2D(e.TEXTURE_2D,ce,ge,j.width,j.height)}for(let j=0,K=ye.length;j<K;j++)ne=ye[j],M?J&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ie,pe,ne):t.texImage2D(e.TEXTURE_2D,j,ge,ie,pe,ne);a.generateMipmaps=!1}else if(M){if(se){const j=_e(Q);t.texStorage2D(e.TEXTURE_2D,ce,ge,j.width,j.height)}J&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,pe,Q)}else t.texImage2D(e.TEXTURE_2D,0,ge,ie,pe,Q);u(a)&&o(X),Se.__version=k.version,a.onUpdate&&a.onUpdate(a)}h.__version=a.version}function Z(h,a,A){if(a.image.length!==6)return;const X=Ce(h,a),q=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,h.__webglTexture,e.TEXTURE0+A);const k=i.get(q);if(q.version!==k.__version||X===!0){t.activeTexture(e.TEXTURE0+A);const Se=rt.getPrimaries(rt.workingColorSpace),te=a.colorSpace===qt?null:rt.getPrimaries(a.colorSpace),me=a.colorSpace===qt||Se===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const be=a.isCompressedTexture||a.image[0].isCompressedTexture,Q=a.image[0]&&a.image[0].isDataTexture,ie=[];for(let K=0;K<6;K++)!be&&!Q?ie[K]=L(a.image[K],!0,s.maxCubemapSize):ie[K]=Q?a.image[K].image:a.image[K],ie[K]=qe(a,ie[K]);const pe=ie[0],ge=r.convert(a.format,a.colorSpace),ne=r.convert(a.type),ye=R(a.internalFormat,ge,ne,a.colorSpace),M=a.isVideoTexture!==!0,se=k.__version===void 0||X===!0,J=q.dataReady;let ce=w(a,pe);De(e.TEXTURE_CUBE_MAP,a);let j;if(be){M&&se&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,ye,pe.width,pe.height);for(let K=0;K<6;K++){j=ie[K].mipmaps;for(let ee=0;ee<j.length;ee++){const Pe=j[ee];a.format!==yt?ge!==null?M?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee,0,0,Pe.width,Pe.height,ge,Pe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee,ye,Pe.width,Pe.height,0,Pe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee,0,0,Pe.width,Pe.height,ge,ne,Pe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee,ye,Pe.width,Pe.height,0,ge,ne,Pe.data)}}}else{if(j=a.mipmaps,M&&se){j.length>0&&ce++;const K=_e(ie[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ce,ye,K.width,K.height)}for(let K=0;K<6;K++)if(Q){M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ie[K].width,ie[K].height,ge,ne,ie[K].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ye,ie[K].width,ie[K].height,0,ge,ne,ie[K].data);for(let ee=0;ee<j.length;ee++){const Ze=j[ee].image[K].image;M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee+1,0,0,Ze.width,Ze.height,ge,ne,Ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee+1,ye,Ze.width,Ze.height,0,ge,ne,Ze.data)}}else{M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge,ne,ie[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ye,ge,ne,ie[K]);for(let ee=0;ee<j.length;ee++){const Pe=j[ee];M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee+1,0,0,ge,ne,Pe.image[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee+1,ye,ge,ne,Pe.image[K])}}}u(a)&&o(e.TEXTURE_CUBE_MAP),k.__version=q.version,a.onUpdate&&a.onUpdate(a)}h.__version=a.version}function de(h,a,A,X,q,k){const Se=r.convert(A.format,A.colorSpace),te=r.convert(A.type),me=R(A.internalFormat,Se,te,A.colorSpace),be=i.get(a),Q=i.get(A);if(Q.__renderTarget=a,!be.__hasExternalTextures){const ie=Math.max(1,a.width>>k),pe=Math.max(1,a.height>>k);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?t.texImage3D(q,k,me,ie,pe,a.depth,0,Se,te,null):t.texImage2D(q,k,me,ie,pe,0,Se,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,h),st(a)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,q,Q.__webglTexture,0,v(a)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,q,Q.__webglTexture,k),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(h,a,A){if(e.bindRenderbuffer(e.RENDERBUFFER,h),a.depthBuffer){const X=a.depthTexture,q=X&&X.isDepthTexture?X.type:null,k=C(a.stencilBuffer,q),Se=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(a)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,v(a),k,a.width,a.height):A?e.renderbufferStorageMultisample(e.RENDERBUFFER,v(a),k,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,k,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,h)}else{const X=a.textures;for(let q=0;q<X.length;q++){const k=X[q],Se=r.convert(k.format,k.colorSpace),te=r.convert(k.type),me=R(k.internalFormat,Se,te,k.colorSpace);st(a)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,v(a),me,a.width,a.height):A?e.renderbufferStorageMultisample(e.RENDERBUFFER,v(a),me,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,me,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(h,a,A){const X=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,h),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(a.depthTexture);if(q.__renderTarget=a,(!q.__webglTexture||a.depthTexture.image.width!==a.width||a.depthTexture.image.height!==a.height)&&(a.depthTexture.image.width=a.width,a.depthTexture.image.height=a.height,a.depthTexture.needsUpdate=!0),X){if(q.__webglInit===void 0&&(q.__webglInit=!0,a.depthTexture.addEventListener("dispose",P)),q.__webglTexture===void 0){q.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),De(e.TEXTURE_CUBE_MAP,a.depthTexture);const be=r.convert(a.depthTexture.format),Q=r.convert(a.depthTexture.type);let ie;a.depthTexture.format===Jt?ie=e.DEPTH_COMPONENT24:a.depthTexture.format===Zt&&(ie=e.DEPTH24_STENCIL8);for(let pe=0;pe<6;pe++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ie,a.width,a.height,0,be,Q,null)}}else W(a.depthTexture,0);const k=q.__webglTexture,Se=v(a),te=X?e.TEXTURE_CUBE_MAP_POSITIVE_X+A:e.TEXTURE_2D,me=a.depthTexture.format===Zt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===Jt)st(a)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,te,k,0,Se):e.framebufferTexture2D(e.FRAMEBUFFER,me,te,k,0);else if(a.depthTexture.format===Zt)st(a)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,te,k,0,Se):e.framebufferTexture2D(e.FRAMEBUFFER,me,te,k,0);else throw new Error("Unknown depthTexture format")}function Fe(h){const a=i.get(h),A=h.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==h.depthTexture){const X=h.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),X){const q=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,X.removeEventListener("dispose",q)};X.addEventListener("dispose",q),a.__depthDisposeCallback=q}a.__boundDepthTexture=X}if(h.depthTexture&&!a.__autoAllocateDepthBuffer)if(A)for(let X=0;X<6;X++)he(a.__webglFramebuffer[X],h,X);else{const X=h.texture.mipmaps;X&&X.length>0?he(a.__webglFramebuffer[0],h,0):he(a.__webglFramebuffer,h,0)}else if(A){a.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[X]),a.__webglDepthbuffer[X]===void 0)a.__webglDepthbuffer[X]=e.createRenderbuffer(),Le(a.__webglDepthbuffer[X],h,!1);else{const q=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=a.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,k)}}else{const X=h.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),Le(a.__webglDepthbuffer,h,!1);else{const q=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,k)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(h,a,A){const X=i.get(h);a!==void 0&&de(X.__webglFramebuffer,h,h.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),A!==void 0&&Fe(h)}function Ne(h){const a=h.texture,A=i.get(h),X=i.get(a);h.addEventListener("dispose",y);const q=h.textures,k=h.isWebGLCubeRenderTarget===!0,Se=q.length>1;if(Se||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=a.version,d.memory.textures++),k){A.__webglFramebuffer=[];for(let te=0;te<6;te++)if(a.mipmaps&&a.mipmaps.length>0){A.__webglFramebuffer[te]=[];for(let me=0;me<a.mipmaps.length;me++)A.__webglFramebuffer[te][me]=e.createFramebuffer()}else A.__webglFramebuffer[te]=e.createFramebuffer()}else{if(a.mipmaps&&a.mipmaps.length>0){A.__webglFramebuffer=[];for(let te=0;te<a.mipmaps.length;te++)A.__webglFramebuffer[te]=e.createFramebuffer()}else A.__webglFramebuffer=e.createFramebuffer();if(Se)for(let te=0,me=q.length;te<me;te++){const be=i.get(q[te]);be.__webglTexture===void 0&&(be.__webglTexture=e.createTexture(),d.memory.textures++)}if(h.samples>0&&st(h)===!1){A.__webglMultisampledFramebuffer=e.createFramebuffer(),A.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let te=0;te<q.length;te++){const me=q[te];A.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,A.__webglColorRenderbuffer[te]);const be=r.convert(me.format,me.colorSpace),Q=r.convert(me.type),ie=R(me.internalFormat,be,Q,me.colorSpace,h.isXRRenderTarget===!0),pe=v(h);e.renderbufferStorageMultisample(e.RENDERBUFFER,pe,ie,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,A.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),h.depthBuffer&&(A.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(A.__webglDepthRenderbuffer,h,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(k){t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),De(e.TEXTURE_CUBE_MAP,a);for(let te=0;te<6;te++)if(a.mipmaps&&a.mipmaps.length>0)for(let me=0;me<a.mipmaps.length;me++)de(A.__webglFramebuffer[te][me],h,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,me);else de(A.__webglFramebuffer[te],h,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);u(a)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let te=0,me=q.length;te<me;te++){const be=q[te],Q=i.get(be);let ie=e.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ie=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,Q.__webglTexture),De(ie,be),de(A.__webglFramebuffer,h,be,e.COLOR_ATTACHMENT0+te,ie,0),u(be)&&o(ie)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(te=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,X.__webglTexture),De(te,a),a.mipmaps&&a.mipmaps.length>0)for(let me=0;me<a.mipmaps.length;me++)de(A.__webglFramebuffer[me],h,a,e.COLOR_ATTACHMENT0,te,me);else de(A.__webglFramebuffer,h,a,e.COLOR_ATTACHMENT0,te,0);u(a)&&o(te),t.unbindTexture()}h.depthBuffer&&Fe(h)}function He(h){const a=h.textures;for(let A=0,X=a.length;A<X;A++){const q=a[A];if(u(q)){const k=b(h),Se=i.get(q).__webglTexture;t.bindTexture(k,Se),o(k),t.unbindTexture()}}}const Xe=[],Ue=[];function ot(h){if(h.samples>0){if(st(h)===!1){const a=h.textures,A=h.width,X=h.height;let q=e.COLOR_BUFFER_BIT;const k=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(h),te=a.length>1;if(te)for(let be=0;be<a.length;be++)t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const me=h.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let be=0;be<a.length;be++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);const Q=i.get(a[be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Q,0)}e.blitFramebuffer(0,0,A,X,0,0,A,X,q,e.NEAREST),E===!0&&(Xe.length=0,Ue.length=0,Xe.push(e.COLOR_ATTACHMENT0+be),h.depthBuffer&&h.resolveDepthBuffer===!1&&(Xe.push(k),Ue.push(k),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ue)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<a.length;be++){t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);const Q=i.get(a[be]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,Q,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&E){const a=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function v(h){return Math.min(s.maxSamples,h.samples)}function st(h){const a=i.get(h);return h.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function Ge(h){const a=d.render.frame;x.get(h)!==a&&(x.set(h,a),h.update())}function qe(h,a){const A=h.colorSpace,X=h.format,q=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||A!==_n&&A!==qt&&(rt.getTransfer(A)===je?(X!==yt||q!==Dt)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",A)),a}function _e(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(m.width=h.naturalWidth||h.width,m.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(m.width=h.displayWidth,m.height=h.displayHeight):(m.width=h.width,m.height=h.height),m}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=$,this.rebindTextures=dt,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=st,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ad(e,n){function t(i,s=qt){let r;const d=rt.getTransfer(s);if(i===Dt)return e.UNSIGNED_BYTE;if(i===Xa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return e.UNSIGNED_SHORT_5_5_5_1;if(i===so)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===lo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===co)return e.BYTE;if(i===fo)return e.SHORT;if(i===wn)return e.UNSIGNED_SHORT;if(i===Za)return e.INT;if(i===Xt)return e.UNSIGNED_INT;if(i===bt)return e.FLOAT;if(i===Tt)return e.HALF_FLOAT;if(i===uo)return e.ALPHA;if(i===po)return e.RGB;if(i===yt)return e.RGBA;if(i===Jt)return e.DEPTH_COMPONENT;if(i===Zt)return e.DEPTH_STENCIL;if(i===ho)return e.RED;if(i===Wa)return e.RED_INTEGER;if(i===hn)return e.RG;if(i===za)return e.RG_INTEGER;if(i===ka)return e.RGBA_INTEGER;if(i===Hn||i===Vn||i===kn||i===zn)if(d===je)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bi||i===Ri||i===Ci||i===Pi)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bi)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ri)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ci)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pi)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Di||i===Li||i===wi||i===Ui||i===yi||i===Ii||i===Ni)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Di||i===Li)return d===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ui)return r.COMPRESSED_R11_EAC;if(i===yi)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ii)return r.COMPRESSED_RG11_EAC;if(i===Ni)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fi||i===Oi||i===Bi||i===Gi||i===Hi||i===Vi||i===ki||i===zi||i===Wi||i===Xi||i===Yi||i===Ki||i===qi||i===Zi)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ki)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ki)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zi)return d===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$i||i===ji||i===Qi)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===$i)return d===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ji)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qi)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ji||i===ea||i===ta||i===na)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ji)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const bd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rd=`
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

}`;class Cd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ka(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Bt({vertexShader:bd,fragmentShader:Rd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new qa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pd extends Cr{constructor(n,t){super();const i=this;let s=null,r=1,d=null,f="local-floor",E=1,m=null,x=null,_=null,S=null,g=null,O=null;const L=typeof XRWebGLBinding<"u",u=new Cd,o={},b=t.getContextAttributes();let R=null,C=null;const w=[],P=[],y=new Je;let B=null;const c=new bn;c.viewport=new gt;const p=new bn;p.viewport=new gt;const T=[c,p],V=new Pr;let G=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Bn,w[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Bn,w[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Bn,w[Y]=Z),Z.getHandSpace()};function W(Y){const Z=P.indexOf(Y.inputSource);if(Z===-1)return;const de=w[Z];de!==void 0&&(de.update(Y.inputSource,Y.frame,m||d),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<w.length;Y++){const Z=P[Y];Z!==null&&(P[Y]=null,w[Y].disconnect(Z))}G=null,F=null,u.reset();for(const Y in o)delete o[Y];n.setRenderTarget(R),g=null,S=null,_=null,s=null,C=null,nt.stop(),i.isPresenting=!1,n.setPixelRatio(B),n.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){f=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(Y){m=Y},this.getBaseLayer=function(){return S!==null?S:g},this.getBinding=function(){return _===null&&L&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return O},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=n.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),B=n.getPixelRatio(),n.getSize(y),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Le=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=b.stencil?Zt:Jt,Le=b.stencil?pn:Xt);const Fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};_=this.getBinding(),S=_.createProjectionLayer(Fe),s.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),C=new It(S.textureWidth,S.textureHeight,{format:yt,type:Dt,depthTexture:new Dn(S.textureWidth,S.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:b.stencil,colorSpace:n.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const de={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new It(g.framebufferWidth,g.framebufferHeight,{format:yt,type:Dt,colorSpace:n.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(E),m=null,d=await s.requestReferenceSpace(f),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function z(Y){for(let Z=0;Z<Y.removed.length;Z++){const de=Y.removed[Z],Le=P.indexOf(de);Le>=0&&(P[Le]=null,w[Le].disconnect(de))}for(let Z=0;Z<Y.added.length;Z++){const de=Y.added[Z];let Le=P.indexOf(de);if(Le===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=P.length){P.push(de),Le=Fe;break}else if(P[Fe]===null){P[Fe]=de,Le=Fe;break}if(Le===-1)break}const he=w[Le];he&&he.connect(de)}}const $=new Re,ve=new Re;function le(Y,Z,de){$.setFromMatrixPosition(Z.matrixWorld),ve.setFromMatrixPosition(de.matrixWorld);const Le=$.distanceTo(ve),he=Z.projectionMatrix.elements,Fe=de.projectionMatrix.elements,dt=he[14]/(he[10]-1),Ne=he[14]/(he[10]+1),He=(he[9]+1)/he[5],Xe=(he[9]-1)/he[5],Ue=(he[8]-1)/he[0],ot=(Fe[8]+1)/Fe[0],v=dt*Ue,st=dt*ot,Ge=Le/(-Ue+ot),qe=Ge*-Ue;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(qe),Y.translateZ(Ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),he[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const _e=dt+Ge,h=Ne+Ge,a=v-qe,A=st+(Le-qe),X=He*Ne/h*_e,q=Xe*Ne/h*_e;Y.projectionMatrix.makePerspective(a,A,X,q,_e,h),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function xe(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,de=Y.far;u.texture!==null&&(u.depthNear>0&&(Z=u.depthNear),u.depthFar>0&&(de=u.depthFar)),V.near=p.near=c.near=Z,V.far=p.far=c.far=de,(G!==V.near||F!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),G=V.near,F=V.far),V.layers.mask=Y.layers.mask|6,c.layers.mask=V.layers.mask&3,p.layers.mask=V.layers.mask&5;const Le=Y.parent,he=V.cameras;xe(V,Le);for(let Fe=0;Fe<he.length;Fe++)xe(he[Fe],Le);he.length===2?le(V,c,p):V.projectionMatrix.copy(c.projectionMatrix),De(Y,V,Le)};function De(Y,Z,de){de===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Dr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(S===null&&g===null))return E},this.setFoveation=function(Y){E=Y,S!==null&&(S.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(V)},this.getCameraTexture=function(Y){return o[Y]};let Ce=null;function et(Y,Z){if(x=Z.getViewerPose(m||d),O=Z,x!==null){const de=x.views;g!==null&&(n.setRenderTargetFramebuffer(C,g.framebuffer),n.setRenderTarget(C));let Le=!1;de.length!==V.cameras.length&&(V.cameras.length=0,Le=!0);for(let Ne=0;Ne<de.length;Ne++){const He=de[Ne];let Xe=null;if(g!==null)Xe=g.getViewport(He);else{const ot=_.getViewSubImage(S,He);Xe=ot.viewport,Ne===0&&(n.setRenderTargetTextures(C,ot.colorTexture,ot.depthStencilTexture),n.setRenderTarget(C))}let Ue=T[Ne];Ue===void 0&&(Ue=new bn,Ue.layers.enable(Ne),Ue.viewport=new gt,T[Ne]=Ue),Ue.matrix.fromArray(He.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(He.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ne===0&&(V.matrix.copy(Ue.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Le===!0&&V.cameras.push(Ue)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&L){_=i.getBinding();const Ne=_.getDepthInformation(de[0]);Ne&&Ne.isValid&&Ne.texture&&u.init(Ne,s.renderState)}if(he&&he.includes("camera-access")&&L){n.state.unbindTexture(),_=i.getBinding();for(let Ne=0;Ne<de.length;Ne++){const He=de[Ne].camera;if(He){let Xe=o[He];Xe||(Xe=new Ka,o[He]=Xe);const Ue=_.getCameraImage(He);Xe.sourceTexture=Ue}}}}for(let de=0;de<w.length;de++){const Le=P[de],he=w[de];Le!==null&&he!==void 0&&he.update(Le,Z,m||d)}Ce&&Ce(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),O=null}const nt=new sr;nt.setAnimationLoop(et),this.setAnimationLoop=function(Y){Ce=Y},this.dispose=function(){}}}const kt=new Qa,Dd=new Qt;function Ld(e,n){function t(u,o){u.matrixAutoUpdate===!0&&u.updateMatrix(),o.value.copy(u.matrix)}function i(u,o){o.color.getRGB(u.fogColor.value,ja(e)),o.isFog?(u.fogNear.value=o.near,u.fogFar.value=o.far):o.isFogExp2&&(u.fogDensity.value=o.density)}function s(u,o,b,R,C){o.isMeshBasicMaterial||o.isMeshLambertMaterial?r(u,o):o.isMeshToonMaterial?(r(u,o),_(u,o)):o.isMeshPhongMaterial?(r(u,o),x(u,o)):o.isMeshStandardMaterial?(r(u,o),S(u,o),o.isMeshPhysicalMaterial&&g(u,o,C)):o.isMeshMatcapMaterial?(r(u,o),O(u,o)):o.isMeshDepthMaterial?r(u,o):o.isMeshDistanceMaterial?(r(u,o),L(u,o)):o.isMeshNormalMaterial?r(u,o):o.isLineBasicMaterial?(d(u,o),o.isLineDashedMaterial&&f(u,o)):o.isPointsMaterial?E(u,o,b,R):o.isSpriteMaterial?m(u,o):o.isShadowMaterial?(u.color.value.copy(o.color),u.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(u,o){u.opacity.value=o.opacity,o.color&&u.diffuse.value.copy(o.color),o.emissive&&u.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(u.map.value=o.map,t(o.map,u.mapTransform)),o.alphaMap&&(u.alphaMap.value=o.alphaMap,t(o.alphaMap,u.alphaMapTransform)),o.bumpMap&&(u.bumpMap.value=o.bumpMap,t(o.bumpMap,u.bumpMapTransform),u.bumpScale.value=o.bumpScale,o.side===At&&(u.bumpScale.value*=-1)),o.normalMap&&(u.normalMap.value=o.normalMap,t(o.normalMap,u.normalMapTransform),u.normalScale.value.copy(o.normalScale),o.side===At&&u.normalScale.value.negate()),o.displacementMap&&(u.displacementMap.value=o.displacementMap,t(o.displacementMap,u.displacementMapTransform),u.displacementScale.value=o.displacementScale,u.displacementBias.value=o.displacementBias),o.emissiveMap&&(u.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,u.emissiveMapTransform)),o.specularMap&&(u.specularMap.value=o.specularMap,t(o.specularMap,u.specularMapTransform)),o.alphaTest>0&&(u.alphaTest.value=o.alphaTest);const b=n.get(o),R=b.envMap,C=b.envMapRotation;R&&(u.envMap.value=R,kt.copy(C),kt.x*=-1,kt.y*=-1,kt.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(kt.y*=-1,kt.z*=-1),u.envMapRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(kt)),u.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=o.reflectivity,u.ior.value=o.ior,u.refractionRatio.value=o.refractionRatio),o.lightMap&&(u.lightMap.value=o.lightMap,u.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,u.lightMapTransform)),o.aoMap&&(u.aoMap.value=o.aoMap,u.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,u.aoMapTransform))}function d(u,o){u.diffuse.value.copy(o.color),u.opacity.value=o.opacity,o.map&&(u.map.value=o.map,t(o.map,u.mapTransform))}function f(u,o){u.dashSize.value=o.dashSize,u.totalSize.value=o.dashSize+o.gapSize,u.scale.value=o.scale}function E(u,o,b,R){u.diffuse.value.copy(o.color),u.opacity.value=o.opacity,u.size.value=o.size*b,u.scale.value=R*.5,o.map&&(u.map.value=o.map,t(o.map,u.uvTransform)),o.alphaMap&&(u.alphaMap.value=o.alphaMap,t(o.alphaMap,u.alphaMapTransform)),o.alphaTest>0&&(u.alphaTest.value=o.alphaTest)}function m(u,o){u.diffuse.value.copy(o.color),u.opacity.value=o.opacity,u.rotation.value=o.rotation,o.map&&(u.map.value=o.map,t(o.map,u.mapTransform)),o.alphaMap&&(u.alphaMap.value=o.alphaMap,t(o.alphaMap,u.alphaMapTransform)),o.alphaTest>0&&(u.alphaTest.value=o.alphaTest)}function x(u,o){u.specular.value.copy(o.specular),u.shininess.value=Math.max(o.shininess,1e-4)}function _(u,o){o.gradientMap&&(u.gradientMap.value=o.gradientMap)}function S(u,o){u.metalness.value=o.metalness,o.metalnessMap&&(u.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,u.metalnessMapTransform)),u.roughness.value=o.roughness,o.roughnessMap&&(u.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,u.roughnessMapTransform)),o.envMap&&(u.envMapIntensity.value=o.envMapIntensity)}function g(u,o,b){u.ior.value=o.ior,o.sheen>0&&(u.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),u.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(u.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,u.sheenColorMapTransform)),o.sheenRoughnessMap&&(u.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,u.sheenRoughnessMapTransform))),o.clearcoat>0&&(u.clearcoat.value=o.clearcoat,u.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(u.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,u.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(u.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===At&&u.clearcoatNormalScale.value.negate())),o.dispersion>0&&(u.dispersion.value=o.dispersion),o.iridescence>0&&(u.iridescence.value=o.iridescence,u.iridescenceIOR.value=o.iridescenceIOR,u.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(u.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,u.iridescenceMapTransform)),o.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),o.transmission>0&&(u.transmission.value=o.transmission,u.transmissionSamplerMap.value=b.texture,u.transmissionSamplerSize.value.set(b.width,b.height),o.transmissionMap&&(u.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,u.transmissionMapTransform)),u.thickness.value=o.thickness,o.thicknessMap&&(u.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=o.attenuationDistance,u.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(u.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(u.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=o.specularIntensity,u.specularColor.value.copy(o.specularColor),o.specularColorMap&&(u.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,u.specularColorMapTransform)),o.specularIntensityMap&&(u.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,u.specularIntensityMapTransform))}function O(u,o){o.matcap&&(u.matcap.value=o.matcap)}function L(u,o){const b=n.get(o).light;u.referencePosition.value.setFromMatrixPosition(b.matrixWorld),u.nearDistance.value=b.shadow.camera.near,u.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wd(e,n,t,i){let s={},r={},d=[];const f=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function E(b,R){const C=R.program;i.uniformBlockBinding(b,C)}function m(b,R){let C=s[b.id];C===void 0&&(O(b),C=x(b),s[b.id]=C,b.addEventListener("dispose",u));const w=R.program;i.updateUBOMapping(b,w);const P=n.render.frame;r[b.id]!==P&&(S(b),r[b.id]=P)}function x(b){const R=_();b.__bindingPointIndex=R;const C=e.createBuffer(),w=b.__size,P=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,w,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,R,C),C}function _(){for(let b=0;b<f;b++)if(d.indexOf(b)===-1)return d.push(b),b;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(b){const R=s[b.id],C=b.uniforms,w=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let P=0,y=C.length;P<y;P++){const B=Array.isArray(C[P])?C[P]:[C[P]];for(let c=0,p=B.length;c<p;c++){const T=B[c];if(g(T,P,c,w)===!0){const V=T.__offset,G=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let W=0;W<G.length;W++){const I=G[W],z=L(I);typeof I=="number"||typeof I=="boolean"?(T.__data[0]=I,e.bufferSubData(e.UNIFORM_BUFFER,V+F,T.__data)):I.isMatrix3?(T.__data[0]=I.elements[0],T.__data[1]=I.elements[1],T.__data[2]=I.elements[2],T.__data[3]=0,T.__data[4]=I.elements[3],T.__data[5]=I.elements[4],T.__data[6]=I.elements[5],T.__data[7]=0,T.__data[8]=I.elements[6],T.__data[9]=I.elements[7],T.__data[10]=I.elements[8],T.__data[11]=0):(I.toArray(T.__data,F),F+=z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,T.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(b,R,C,w){const P=b.value,y=R+"_"+C;if(w[y]===void 0)return typeof P=="number"||typeof P=="boolean"?w[y]=P:w[y]=P.clone(),!0;{const B=w[y];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return w[y]=P,!0}else if(B.equals(P)===!1)return B.copy(P),!0}return!1}function O(b){const R=b.uniforms;let C=0;const w=16;for(let y=0,B=R.length;y<B;y++){const c=Array.isArray(R[y])?R[y]:[R[y]];for(let p=0,T=c.length;p<T;p++){const V=c[p],G=Array.isArray(V.value)?V.value:[V.value];for(let F=0,W=G.length;F<W;F++){const I=G[F],z=L(I),$=C%w,ve=$%z.boundary,le=$+ve;C+=ve,le!==0&&w-le<z.storage&&(C+=w-le),V.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=C,C+=z.storage}}}const P=C%w;return P>0&&(C+=w-P),b.__size=C,b.__cache={},this}function L(b){const R={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(R.boundary=4,R.storage=4):b.isVector2?(R.boundary=8,R.storage=8):b.isVector3||b.isColor?(R.boundary=16,R.storage=12):b.isVector4?(R.boundary=16,R.storage=16):b.isMatrix3?(R.boundary=48,R.storage=48):b.isMatrix4?(R.boundary=64,R.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",b),R}function u(b){const R=b.target;R.removeEventListener("dispose",u);const C=d.indexOf(R.__bindingPointIndex);d.splice(C,1),e.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function o(){for(const b in s)e.deleteBuffer(s[b]);d=[],s={},r={}}return{bind:E,update:m,dispose:o}}const Ud=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ct=null;function yd(){return Ct===null&&(Ct=new Lr(Ud,16,16,hn,Tt),Ct.name="DFG_LUT",Ct.minFilter=vt,Ct.magFilter=vt,Ct.wrapS=Qn,Ct.wrapT=Qn,Ct.generateMipmaps=!1,Ct.needsUpdate=!0),Ct}class qd{constructor(n={}){const{canvas:t=Mr(),context:i=null,depth:s=!0,stencil:r=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:E=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:S=!1,outputBufferType:g=Dt}=n;this.isWebGLRenderer=!0;let O;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=i.getContextAttributes().alpha}else O=d;const L=g,u=new Set([ka,za,Wa]),o=new Set([Dt,Xt,wn,pn,Xa,Ya]),b=new Uint32Array(4),R=new Int32Array(4);let C=null,w=null;const P=[],y=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Lt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const c=this;let p=!1;this._outputColorSpace=Tr;let T=0,V=0,G=null,F=-1,W=null;const I=new gt,z=new gt;let $=null;const ve=new tt(0);let le=0,xe=t.width,De=t.height,Ce=1,et=null,nt=null;const Y=new gt(0,0,xe,De),Z=new gt(0,0,xe,De);let de=!1;const Le=new Ba;let he=!1,Fe=!1;const dt=new Qt,Ne=new Re,He=new gt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function ot(){return G===null?Ce:1}let v=i;function st(l,D){return t.getContext(l,D)}try{const l={alpha:!0,depth:s,stencil:r,antialias:f,premultipliedAlpha:E,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ar}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),v===null){const D="webgl2";if(v=st(D,l),v===null)throw st(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(l){throw Qe("WebGLRenderer: "+l.message),l}let Ge,qe,_e,h,a,A,X,q,k,Se,te,me,be,Q,ie,pe,ge,ne,ye,M,se,J,ce,j;function K(){Ge=new Uc(v),Ge.init(),J=new Ad(v,Ge),qe=new Tc(v,Ge,n,J),_e=new Md(v,Ge),qe.reversedDepthBuffer&&S&&_e.buffers.depth.setReversed(!0),h=new Nc(v),a=new sd,A=new Td(v,Ge,_e,a,qe,J,h),X=new bc(c),q=new wc(c),k=new Go(v),ce=new xc(v,k),Se=new yc(v,k,h,ce),te=new Oc(v,Se,k,h),ye=new Fc(v,qe,A),pe=new Ac(a),me=new od(c,X,q,Ge,qe,ce,pe),be=new Ld(c,a),Q=new cd,ie=new md(Ge),ne=new Ec(c,X,q,_e,te,O,E),ge=new Ed(c,te,qe),j=new wd(v,h,qe,_e),M=new Mc(v,Ge,h),se=new Ic(v,Ge,h),h.programs=me.programs,c.capabilities=qe,c.extensions=Ge,c.properties=a,c.renderLists=Q,c.shadowMap=ge,c.state=_e,c.info=h}K(),L!==Dt&&(B=new Gc(L,t.width,t.height,s,r));const ee=new Pd(c,v);this.xr=ee,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const l=Ge.get("WEBGL_lose_context");l&&l.loseContext()},this.forceContextRestore=function(){const l=Ge.get("WEBGL_lose_context");l&&l.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(l){l!==void 0&&(Ce=l,this.setSize(xe,De,!1))},this.getSize=function(l){return l.set(xe,De)},this.setSize=function(l,D,H=!0){if(ee.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=l,De=D,t.width=Math.floor(l*Ce),t.height=Math.floor(D*Ce),H===!0&&(t.style.width=l+"px",t.style.height=D+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,l,D)},this.getDrawingBufferSize=function(l){return l.set(xe*Ce,De*Ce).floor()},this.setDrawingBufferSize=function(l,D,H){xe=l,De=D,Ce=H,t.width=Math.floor(l*H),t.height=Math.floor(D*H),this.setViewport(0,0,l,D)},this.setEffects=function(l){if(L===Dt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(l){for(let D=0;D<l.length;D++)if(l[D].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(l||[])},this.getCurrentViewport=function(l){return l.copy(I)},this.getViewport=function(l){return l.copy(Y)},this.setViewport=function(l,D,H,N){l.isVector4?Y.set(l.x,l.y,l.z,l.w):Y.set(l,D,H,N),_e.viewport(I.copy(Y).multiplyScalar(Ce).round())},this.getScissor=function(l){return l.copy(Z)},this.setScissor=function(l,D,H,N){l.isVector4?Z.set(l.x,l.y,l.z,l.w):Z.set(l,D,H,N),_e.scissor(z.copy(Z).multiplyScalar(Ce).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(l){_e.setScissorTest(de=l)},this.setOpaqueSort=function(l){et=l},this.setTransparentSort=function(l){nt=l},this.getClearColor=function(l){return l.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(l=!0,D=!0,H=!0){let N=0;if(l){let U=!1;if(G!==null){const ae=G.texture.format;U=u.has(ae)}if(U){const ae=G.texture.type,fe=o.has(ae),oe=ne.getClearColor(),ue=ne.getClearAlpha(),Ee=oe.r,Ae=oe.g,Me=oe.b;fe?(b[0]=Ee,b[1]=Ae,b[2]=Me,b[3]=ue,v.clearBufferuiv(v.COLOR,0,b)):(R[0]=Ee,R[1]=Ae,R[2]=Me,R[3]=ue,v.clearBufferiv(v.COLOR,0,R))}else N|=v.COLOR_BUFFER_BIT}D&&(N|=v.DEPTH_BUFFER_BIT),H&&(N|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ne.dispose(),Q.dispose(),ie.dispose(),a.dispose(),X.dispose(),q.dispose(),te.dispose(),ce.dispose(),j.dispose(),me.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",mi),ee.removeEventListener("sessionend",_i),Gt.stop()};function Pe(l){l.preventDefault(),Mi("WebGLRenderer: Context Lost."),p=!0}function Ze(){Mi("WebGLRenderer: Context Restored."),p=!1;const l=h.autoReset,D=ge.enabled,H=ge.autoUpdate,N=ge.needsUpdate,U=ge.type;K(),h.autoReset=l,ge.enabled=D,ge.autoUpdate=H,ge.needsUpdate=N,ge.type=U}function Ve(l){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",l.statusMessage)}function Rt(l){const D=l.target;D.removeEventListener("dispose",Rt),wt(D)}function wt(l){hr(l),a.remove(l)}function hr(l){const D=a.get(l).programs;D!==void 0&&(D.forEach(function(H){me.releaseProgram(H)}),l.isShaderMaterial&&me.releaseShaderCache(l))}this.renderBufferDirect=function(l,D,H,N,U,ae){D===null&&(D=Xe);const fe=U.isMesh&&U.matrixWorld.determinant()<0,oe=_r(l,D,H,N,U);_e.setMaterial(N,fe);let ue=H.index,Ee=1;if(N.wireframe===!0){if(ue=Se.getWireframeAttribute(H),ue===void 0)return;Ee=2}const Ae=H.drawRange,Me=H.attributes.position;let Ie=Ae.start*Ee,ze=(Ae.start+Ae.count)*Ee;ae!==null&&(Ie=Math.max(Ie,ae.start*Ee),ze=Math.min(ze,(ae.start+ae.count)*Ee)),ue!==null?(Ie=Math.max(Ie,0),ze=Math.min(ze,ue.count)):Me!=null&&(Ie=Math.max(Ie,0),ze=Math.min(ze,Me.count));const it=ze-Ie;if(it<0||it===1/0)return;ce.setup(U,N,oe,H,ue);let at,Ye=M;if(ue!==null&&(at=k.get(ue),Ye=se,Ye.setIndex(at)),U.isMesh)N.wireframe===!0?(_e.setLineWidth(N.wireframeLinewidth*ot()),Ye.setMode(v.LINES)):Ye.setMode(v.TRIANGLES);else if(U.isLine){let Te=N.linewidth;Te===void 0&&(Te=1),_e.setLineWidth(Te*ot()),U.isLineSegments?Ye.setMode(v.LINES):U.isLineLoop?Ye.setMode(v.LINE_LOOP):Ye.setMode(v.LINE_STRIP)}else U.isPoints?Ye.setMode(v.POINTS):U.isSprite&&Ye.setMode(v.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)jn("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Ye.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Te=U._multiDrawStarts,ke=U._multiDrawCounts,Oe=U._multiDrawCount,St=ue?k.get(ue).bytesPerElement:1,Yt=a.get(N).currentProgram.getUniforms();for(let Et=0;Et<Oe;Et++)Yt.setValue(v,"_gl_DrawID",Et),Ye.render(Te[Et]/St,ke[Et])}else if(U.isInstancedMesh)Ye.renderInstances(Ie,it,U.count);else if(H.isInstancedBufferGeometry){const Te=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ke=Math.min(H.instanceCount,Te);Ye.renderInstances(Ie,it,ke)}else Ye.render(Ie,it)};function hi(l,D,H){l.transparent===!0&&l.side===Ut&&l.forceSinglePass===!1?(l.side=At,l.needsUpdate=!0,Sn(l,D,H),l.side=un,l.needsUpdate=!0,Sn(l,D,H),l.side=Ut):Sn(l,D,H)}this.compile=function(l,D,H=null){H===null&&(H=l),w=ie.get(H),w.init(D),y.push(w),H.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(w.pushLight(U),U.castShadow&&w.pushShadow(U))}),l!==H&&l.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(w.pushLight(U),U.castShadow&&w.pushShadow(U))}),w.setupLights();const N=new Set;return l.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ae=U.material;if(ae)if(Array.isArray(ae))for(let fe=0;fe<ae.length;fe++){const oe=ae[fe];hi(oe,H,U),N.add(oe)}else hi(ae,H,U),N.add(ae)}),w=y.pop(),N},this.compileAsync=function(l,D,H=null){const N=this.compile(l,D,H);return new Promise(U=>{function ae(){if(N.forEach(function(fe){a.get(fe).currentProgram.isReady()&&N.delete(fe)}),N.size===0){U(l);return}setTimeout(ae,10)}Ge.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Nn=null;function mr(l){Nn&&Nn(l)}function mi(){Gt.stop()}function _i(){Gt.start()}const Gt=new sr;Gt.setAnimationLoop(mr),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(l){Nn=l,ee.setAnimationLoop(l),l===null?Gt.stop():Gt.start()},ee.addEventListener("sessionstart",mi),ee.addEventListener("sessionend",_i),this.render=function(l,D){if(D!==void 0&&D.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;const H=ee.enabled===!0&&ee.isPresenting===!0,N=B!==null&&(G===null||H)&&B.begin(c,G);if(l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(D),D=ee.getCamera()),l.isScene===!0&&l.onBeforeRender(c,l,D,G),w=ie.get(l,y.length),w.init(D),y.push(w),dt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Le.setFromProjectionMatrix(dt,Ti,D.reversedDepth),Fe=this.localClippingEnabled,he=pe.init(this.clippingPlanes,Fe),C=Q.get(l,P.length),C.init(),P.push(C),ee.enabled===!0&&ee.isPresenting===!0){const fe=c.xr.getDepthSensingMesh();fe!==null&&Fn(fe,D,-1/0,c.sortObjects)}Fn(l,D,0,c.sortObjects),C.finish(),c.sortObjects===!0&&C.sort(et,nt),Ue=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ue&&ne.addToRenderList(C,l),this.info.render.frame++,he===!0&&pe.beginShadows();const U=w.state.shadowsArray;if(ge.render(U,l,D),he===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(N&&B.hasRenderPass())===!1){const fe=C.opaque,oe=C.transmissive;if(w.setupLights(),D.isArrayCamera){const ue=D.cameras;if(oe.length>0)for(let Ee=0,Ae=ue.length;Ee<Ae;Ee++){const Me=ue[Ee];vi(fe,oe,l,Me)}Ue&&ne.render(l);for(let Ee=0,Ae=ue.length;Ee<Ae;Ee++){const Me=ue[Ee];gi(C,l,Me,Me.viewport)}}else oe.length>0&&vi(fe,oe,l,D),Ue&&ne.render(l),gi(C,l,D)}G!==null&&V===0&&(A.updateMultisampleRenderTarget(G),A.updateRenderTargetMipmap(G)),N&&B.end(c),l.isScene===!0&&l.onAfterRender(c,l,D),ce.resetDefaultState(),F=-1,W=null,y.pop(),y.length>0?(w=y[y.length-1],he===!0&&pe.setGlobalState(c.clippingPlanes,w.state.camera)):w=null,P.pop(),P.length>0?C=P[P.length-1]:C=null};function Fn(l,D,H,N){if(l.visible===!1)return;if(l.layers.test(D.layers)){if(l.isGroup)H=l.renderOrder;else if(l.isLOD)l.autoUpdate===!0&&l.update(D);else if(l.isLight)w.pushLight(l),l.castShadow&&w.pushShadow(l);else if(l.isSprite){if(!l.frustumCulled||Le.intersectsSprite(l)){N&&He.setFromMatrixPosition(l.matrixWorld).applyMatrix4(dt);const fe=te.update(l),oe=l.material;oe.visible&&C.push(l,fe,oe,H,He.z,null)}}else if((l.isMesh||l.isLine||l.isPoints)&&(!l.frustumCulled||Le.intersectsObject(l))){const fe=te.update(l),oe=l.material;if(N&&(l.boundingSphere!==void 0?(l.boundingSphere===null&&l.computeBoundingSphere(),He.copy(l.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),He.copy(fe.boundingSphere.center)),He.applyMatrix4(l.matrixWorld).applyMatrix4(dt)),Array.isArray(oe)){const ue=fe.groups;for(let Ee=0,Ae=ue.length;Ee<Ae;Ee++){const Me=ue[Ee],Ie=oe[Me.materialIndex];Ie&&Ie.visible&&C.push(l,fe,Ie,H,He.z,Me)}}else oe.visible&&C.push(l,fe,oe,H,He.z,null)}}const ae=l.children;for(let fe=0,oe=ae.length;fe<oe;fe++)Fn(ae[fe],D,H,N)}function gi(l,D,H,N){const{opaque:U,transmissive:ae,transparent:fe}=l;w.setupLightsView(H),he===!0&&pe.setGlobalState(c.clippingPlanes,H),N&&_e.viewport(I.copy(N)),U.length>0&&vn(U,D,H),ae.length>0&&vn(ae,D,H),fe.length>0&&vn(fe,D,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function vi(l,D,H,N){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[N.id]===void 0){const Ie=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[N.id]=new It(1,1,{generateMipmaps:!0,type:Ie?Tt:Dt,minFilter:ln,samples:qe.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const ae=w.state.transmissionRenderTarget[N.id],fe=N.viewport||I;ae.setSize(fe.z*c.transmissionResolutionScale,fe.w*c.transmissionResolutionScale);const oe=c.getRenderTarget(),ue=c.getActiveCubeFace(),Ee=c.getActiveMipmapLevel();c.setRenderTarget(ae),c.getClearColor(ve),le=c.getClearAlpha(),le<1&&c.setClearColor(16777215,.5),c.clear(),Ue&&ne.render(H);const Ae=c.toneMapping;c.toneMapping=Lt;const Me=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),w.setupLightsView(N),he===!0&&pe.setGlobalState(c.clippingPlanes,N),vn(l,H,N),A.updateMultisampleRenderTarget(ae),A.updateRenderTargetMipmap(ae),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ze=0,it=D.length;ze<it;ze++){const at=D[ze],{object:Ye,geometry:Te,material:ke,group:Oe}=at;if(ke.side===Ut&&Ye.layers.test(N.layers)){const St=ke.side;ke.side=At,ke.needsUpdate=!0,Si(Ye,H,N,Te,ke,Oe),ke.side=St,ke.needsUpdate=!0,Ie=!0}}Ie===!0&&(A.updateMultisampleRenderTarget(ae),A.updateRenderTargetMipmap(ae))}c.setRenderTarget(oe,ue,Ee),c.setClearColor(ve,le),Me!==void 0&&(N.viewport=Me),c.toneMapping=Ae}function vn(l,D,H){const N=D.isScene===!0?D.overrideMaterial:null;for(let U=0,ae=l.length;U<ae;U++){const fe=l[U],{object:oe,geometry:ue,group:Ee}=fe;let Ae=fe.material;Ae.allowOverride===!0&&N!==null&&(Ae=N),oe.layers.test(H.layers)&&Si(oe,D,H,ue,Ae,Ee)}}function Si(l,D,H,N,U,ae){l.onBeforeRender(c,D,H,N,U,ae),l.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,l.matrixWorld),l.normalMatrix.getNormalMatrix(l.modelViewMatrix),U.onBeforeRender(c,D,H,N,l,ae),U.transparent===!0&&U.side===Ut&&U.forceSinglePass===!1?(U.side=At,U.needsUpdate=!0,c.renderBufferDirect(H,D,N,U,l,ae),U.side=un,U.needsUpdate=!0,c.renderBufferDirect(H,D,N,U,l,ae),U.side=Ut):c.renderBufferDirect(H,D,N,U,l,ae),l.onAfterRender(c,D,H,N,U,ae)}function Sn(l,D,H){D.isScene!==!0&&(D=Xe);const N=a.get(l),U=w.state.lights,ae=w.state.shadowsArray,fe=U.state.version,oe=me.getParameters(l,U.state,ae,D,H),ue=me.getProgramCacheKey(oe);let Ee=N.programs;N.environment=l.isMeshStandardMaterial?D.environment:null,N.fog=D.fog,N.envMap=(l.isMeshStandardMaterial?q:X).get(l.envMap||N.environment),N.envMapRotation=N.environment!==null&&l.envMap===null?D.environmentRotation:l.envMapRotation,Ee===void 0&&(l.addEventListener("dispose",Rt),Ee=new Map,N.programs=Ee);let Ae=Ee.get(ue);if(Ae!==void 0){if(N.currentProgram===Ae&&N.lightsStateVersion===fe)return xi(l,oe),Ae}else oe.uniforms=me.getUniforms(l),l.onBeforeCompile(oe,c),Ae=me.acquireProgram(oe,ue),Ee.set(ue,Ae),N.uniforms=oe.uniforms;const Me=N.uniforms;return(!l.isShaderMaterial&&!l.isRawShaderMaterial||l.clipping===!0)&&(Me.clippingPlanes=pe.uniform),xi(l,oe),N.needsLights=vr(l),N.lightsStateVersion=fe,N.needsLights&&(Me.ambientLightColor.value=U.state.ambient,Me.lightProbe.value=U.state.probe,Me.directionalLights.value=U.state.directional,Me.directionalLightShadows.value=U.state.directionalShadow,Me.spotLights.value=U.state.spot,Me.spotLightShadows.value=U.state.spotShadow,Me.rectAreaLights.value=U.state.rectArea,Me.ltc_1.value=U.state.rectAreaLTC1,Me.ltc_2.value=U.state.rectAreaLTC2,Me.pointLights.value=U.state.point,Me.pointLightShadows.value=U.state.pointShadow,Me.hemisphereLights.value=U.state.hemi,Me.directionalShadowMap.value=U.state.directionalShadowMap,Me.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Me.spotShadowMap.value=U.state.spotShadowMap,Me.spotLightMatrix.value=U.state.spotLightMatrix,Me.spotLightMap.value=U.state.spotLightMap,Me.pointShadowMap.value=U.state.pointShadowMap,Me.pointShadowMatrix.value=U.state.pointShadowMatrix),N.currentProgram=Ae,N.uniformsList=null,Ae}function Ei(l){if(l.uniformsList===null){const D=l.currentProgram.getUniforms();l.uniformsList=Pn.seqWithValue(D.seq,l.uniforms)}return l.uniformsList}function xi(l,D){const H=a.get(l);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function _r(l,D,H,N,U){D.isScene!==!0&&(D=Xe),A.resetTextureUnits();const ae=D.fog,fe=N.isMeshStandardMaterial?D.environment:null,oe=G===null?c.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:_n,ue=(N.isMeshStandardMaterial?q:X).get(N.envMap||fe),Ee=N.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ae=!!H.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Me=!!H.morphAttributes.position,Ie=!!H.morphAttributes.normal,ze=!!H.morphAttributes.color;let it=Lt;N.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(it=c.toneMapping);const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ye=at!==void 0?at.length:0,Te=a.get(N),ke=w.state.lights;if(he===!0&&(Fe===!0||l!==W)){const ut=l===W&&N.id===F;pe.setState(N,l,ut)}let Oe=!1;N.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ke.state.version||Te.outputColorSpace!==oe||U.isBatchedMesh&&Te.batching===!1||!U.isBatchedMesh&&Te.batching===!0||U.isBatchedMesh&&Te.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Te.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Te.instancing===!1||!U.isInstancedMesh&&Te.instancing===!0||U.isSkinnedMesh&&Te.skinning===!1||!U.isSkinnedMesh&&Te.skinning===!0||U.isInstancedMesh&&Te.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Te.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Te.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Te.instancingMorph===!1&&U.morphTexture!==null||Te.envMap!==ue||N.fog===!0&&Te.fog!==ae||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==pe.numPlanes||Te.numIntersection!==pe.numIntersection)||Te.vertexAlphas!==Ee||Te.vertexTangents!==Ae||Te.morphTargets!==Me||Te.morphNormals!==Ie||Te.morphColors!==ze||Te.toneMapping!==it||Te.morphTargetsCount!==Ye)&&(Oe=!0):(Oe=!0,Te.__version=N.version);let St=Te.currentProgram;Oe===!0&&(St=Sn(N,D,U));let Yt=!1,Et=!1,nn=!1;const $e=St.getUniforms(),pt=Te.uniforms;if(_e.useProgram(St.program)&&(Yt=!0,Et=!0,nn=!0),N.id!==F&&(F=N.id,Et=!0),Yt||W!==l){_e.buffers.depth.getReversed()&&l.reversedDepth!==!0&&(l._reversedDepth=!0,l.updateProjectionMatrix()),$e.setValue(v,"projectionMatrix",l.projectionMatrix),$e.setValue(v,"viewMatrix",l.matrixWorldInverse);const ht=$e.map.cameraPosition;ht!==void 0&&ht.setValue(v,Ne.setFromMatrixPosition(l.matrixWorld)),qe.logarithmicDepthBuffer&&$e.setValue(v,"logDepthBufFC",2/(Math.log(l.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&$e.setValue(v,"isOrthographic",l.isOrthographicCamera===!0),W!==l&&(W=l,Et=!0,nn=!0)}if(Te.needsLights&&(ke.state.directionalShadowMap.length>0&&$e.setValue(v,"directionalShadowMap",ke.state.directionalShadowMap,A),ke.state.spotShadowMap.length>0&&$e.setValue(v,"spotShadowMap",ke.state.spotShadowMap,A),ke.state.pointShadowMap.length>0&&$e.setValue(v,"pointShadowMap",ke.state.pointShadowMap,A)),U.isSkinnedMesh){$e.setOptional(v,U,"bindMatrix"),$e.setOptional(v,U,"bindMatrixInverse");const ut=U.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),$e.setValue(v,"boneTexture",ut.boneTexture,A))}U.isBatchedMesh&&($e.setOptional(v,U,"batchingTexture"),$e.setValue(v,"batchingTexture",U._matricesTexture,A),$e.setOptional(v,U,"batchingIdTexture"),$e.setValue(v,"batchingIdTexture",U._indirectTexture,A),$e.setOptional(v,U,"batchingColorTexture"),U._colorsTexture!==null&&$e.setValue(v,"batchingColorTexture",U._colorsTexture,A));const xt=H.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&ye.update(U,H,St),(Et||Te.receiveShadow!==U.receiveShadow)&&(Te.receiveShadow=U.receiveShadow,$e.setValue(v,"receiveShadow",U.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(pt.envMap.value=ue,pt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&D.environment!==null&&(pt.envMapIntensity.value=D.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=yd()),Et&&($e.setValue(v,"toneMappingExposure",c.toneMappingExposure),Te.needsLights&&gr(pt,nn),ae&&N.fog===!0&&be.refreshFogUniforms(pt,ae),be.refreshMaterialUniforms(pt,N,Ce,De,w.state.transmissionRenderTarget[l.id]),Pn.upload(v,Ei(Te),pt,A)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Pn.upload(v,Ei(Te),pt,A),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&$e.setValue(v,"center",U.center),$e.setValue(v,"modelViewMatrix",U.modelViewMatrix),$e.setValue(v,"normalMatrix",U.normalMatrix),$e.setValue(v,"modelMatrix",U.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const ut=N.uniformsGroups;for(let ht=0,On=ut.length;ht<On;ht++){const Ht=ut[ht];j.update(Ht,St),j.bind(Ht,St)}}return St}function gr(l,D){l.ambientLightColor.needsUpdate=D,l.lightProbe.needsUpdate=D,l.directionalLights.needsUpdate=D,l.directionalLightShadows.needsUpdate=D,l.pointLights.needsUpdate=D,l.pointLightShadows.needsUpdate=D,l.spotLights.needsUpdate=D,l.spotLightShadows.needsUpdate=D,l.rectAreaLights.needsUpdate=D,l.hemisphereLights.needsUpdate=D}function vr(l){return l.isMeshLambertMaterial||l.isMeshToonMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isShadowMaterial||l.isShaderMaterial&&l.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(l,D,H){const N=a.get(l);N.__autoAllocateDepthBuffer=l.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),a.get(l.texture).__webglTexture=D,a.get(l.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:H,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(l,D){const H=a.get(l);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0};const Sr=v.createFramebuffer();this.setRenderTarget=function(l,D=0,H=0){G=l,T=D,V=H;let N=null,U=!1,ae=!1;if(l){const oe=a.get(l);if(oe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(v.FRAMEBUFFER,oe.__webglFramebuffer),I.copy(l.viewport),z.copy(l.scissor),$=l.scissorTest,_e.viewport(I),_e.scissor(z),_e.setScissorTest($),F=-1;return}else if(oe.__webglFramebuffer===void 0)A.setupRenderTarget(l);else if(oe.__hasExternalTextures)A.rebindTextures(l,a.get(l.texture).__webglTexture,a.get(l.depthTexture).__webglTexture);else if(l.depthBuffer){const Ae=l.depthTexture;if(oe.__boundDepthTexture!==Ae){if(Ae!==null&&a.has(Ae)&&(l.width!==Ae.image.width||l.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(l)}}const ue=l.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(ae=!0);const Ee=a.get(l).__webglFramebuffer;l.isWebGLCubeRenderTarget?(Array.isArray(Ee[D])?N=Ee[D][H]:N=Ee[D],U=!0):l.samples>0&&A.useMultisampledRTT(l)===!1?N=a.get(l).__webglMultisampledFramebuffer:Array.isArray(Ee)?N=Ee[H]:N=Ee,I.copy(l.viewport),z.copy(l.scissor),$=l.scissorTest}else I.copy(Y).multiplyScalar(Ce).floor(),z.copy(Z).multiplyScalar(Ce).floor(),$=de;if(H!==0&&(N=Sr),_e.bindFramebuffer(v.FRAMEBUFFER,N)&&_e.drawBuffers(l,N),_e.viewport(I),_e.scissor(z),_e.setScissorTest($),U){const oe=a.get(l.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+D,oe.__webglTexture,H)}else if(ae){const oe=D;for(let ue=0;ue<l.textures.length;ue++){const Ee=a.get(l.textures[ue]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+ue,Ee.__webglTexture,H,oe)}}else if(l!==null&&H!==0){const oe=a.get(l.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,oe.__webglTexture,H)}F=-1},this.readRenderTargetPixels=function(l,D,H,N,U,ae,fe,oe=0){if(!(l&&l.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=a.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&fe!==void 0&&(ue=ue[fe]),ue){_e.bindFramebuffer(v.FRAMEBUFFER,ue);try{const Ee=l.textures[oe],Ae=Ee.format,Me=Ee.type;if(!qe.textureFormatReadable(Ae)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Me)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=l.width-N&&H>=0&&H<=l.height-U&&(l.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+oe),v.readPixels(D,H,N,U,J.convert(Ae),J.convert(Me),ae))}finally{const Ee=G!==null?a.get(G).__webglFramebuffer:null;_e.bindFramebuffer(v.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(l,D,H,N,U,ae,fe,oe=0){if(!(l&&l.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=a.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&fe!==void 0&&(ue=ue[fe]),ue)if(D>=0&&D<=l.width-N&&H>=0&&H<=l.height-U){_e.bindFramebuffer(v.FRAMEBUFFER,ue);const Ee=l.textures[oe],Ae=Ee.format,Me=Ee.type;if(!qe.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Ie),v.bufferData(v.PIXEL_PACK_BUFFER,ae.byteLength,v.STREAM_READ),l.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+oe),v.readPixels(D,H,N,U,J.convert(Ae),J.convert(Me),0);const ze=G!==null?a.get(G).__webglFramebuffer:null;_e.bindFramebuffer(v.FRAMEBUFFER,ze);const it=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await br(v,it,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Ie),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,ae),v.deleteBuffer(Ie),v.deleteSync(it),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(l,D=null,H=0){const N=Math.pow(2,-H),U=Math.floor(l.image.width*N),ae=Math.floor(l.image.height*N),fe=D!==null?D.x:0,oe=D!==null?D.y:0;A.setTexture2D(l,0),v.copyTexSubImage2D(v.TEXTURE_2D,H,0,0,fe,oe,U,ae),_e.unbindTexture()};const Er=v.createFramebuffer(),xr=v.createFramebuffer();this.copyTextureToTexture=function(l,D,H=null,N=null,U=0,ae=null){ae===null&&(U!==0?(jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=U,U=0):ae=0);let fe,oe,ue,Ee,Ae,Me,Ie,ze,it;const at=l.isCompressedTexture?l.mipmaps[ae]:l.image;if(H!==null)fe=H.max.x-H.min.x,oe=H.max.y-H.min.y,ue=H.isBox3?H.max.z-H.min.z:1,Ee=H.min.x,Ae=H.min.y,Me=H.isBox3?H.min.z:0;else{const xt=Math.pow(2,-U);fe=Math.floor(at.width*xt),oe=Math.floor(at.height*xt),l.isDataArrayTexture?ue=at.depth:l.isData3DTexture?ue=Math.floor(at.depth*xt):ue=1,Ee=0,Ae=0,Me=0}N!==null?(Ie=N.x,ze=N.y,it=N.z):(Ie=0,ze=0,it=0);const Ye=J.convert(D.format),Te=J.convert(D.type);let ke;D.isData3DTexture?(A.setTexture3D(D,0),ke=v.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),ke=v.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),ke=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,D.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,D.unpackAlignment);const Oe=v.getParameter(v.UNPACK_ROW_LENGTH),St=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Yt=v.getParameter(v.UNPACK_SKIP_PIXELS),Et=v.getParameter(v.UNPACK_SKIP_ROWS),nn=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,at.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,at.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ee),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ae),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Me);const $e=l.isDataArrayTexture||l.isData3DTexture,pt=D.isDataArrayTexture||D.isData3DTexture;if(l.isDepthTexture){const xt=a.get(l),ut=a.get(D),ht=a.get(xt.__renderTarget),On=a.get(ut.__renderTarget);_e.bindFramebuffer(v.READ_FRAMEBUFFER,ht.__webglFramebuffer),_e.bindFramebuffer(v.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Ht=0;Ht<ue;Ht++)$e&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,a.get(l).__webglTexture,U,Me+Ht),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,a.get(D).__webglTexture,ae,it+Ht)),v.blitFramebuffer(Ee,Ae,fe,oe,Ie,ze,fe,oe,v.DEPTH_BUFFER_BIT,v.NEAREST);_e.bindFramebuffer(v.READ_FRAMEBUFFER,null),_e.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(U!==0||l.isRenderTargetTexture||a.has(l)){const xt=a.get(l),ut=a.get(D);_e.bindFramebuffer(v.READ_FRAMEBUFFER,Er),_e.bindFramebuffer(v.DRAW_FRAMEBUFFER,xr);for(let ht=0;ht<ue;ht++)$e?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,xt.__webglTexture,U,Me+ht):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,xt.__webglTexture,U),pt?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ut.__webglTexture,ae,it+ht):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,ut.__webglTexture,ae),U!==0?v.blitFramebuffer(Ee,Ae,fe,oe,Ie,ze,fe,oe,v.COLOR_BUFFER_BIT,v.NEAREST):pt?v.copyTexSubImage3D(ke,ae,Ie,ze,it+ht,Ee,Ae,fe,oe):v.copyTexSubImage2D(ke,ae,Ie,ze,Ee,Ae,fe,oe);_e.bindFramebuffer(v.READ_FRAMEBUFFER,null),_e.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else pt?l.isDataTexture||l.isData3DTexture?v.texSubImage3D(ke,ae,Ie,ze,it,fe,oe,ue,Ye,Te,at.data):D.isCompressedArrayTexture?v.compressedTexSubImage3D(ke,ae,Ie,ze,it,fe,oe,ue,Ye,at.data):v.texSubImage3D(ke,ae,Ie,ze,it,fe,oe,ue,Ye,Te,at):l.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,ae,Ie,ze,fe,oe,Ye,Te,at.data):l.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,ae,Ie,ze,at.width,at.height,Ye,at.data):v.texSubImage2D(v.TEXTURE_2D,ae,Ie,ze,fe,oe,Ye,Te,at);v.pixelStorei(v.UNPACK_ROW_LENGTH,Oe),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,St),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Yt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Et),v.pixelStorei(v.UNPACK_SKIP_IMAGES,nn),ae===0&&D.generateMipmaps&&v.generateMipmap(ke),_e.unbindTexture()},this.initRenderTarget=function(l){a.get(l).__webglFramebuffer===void 0&&A.setupRenderTarget(l)},this.initTexture=function(l){l.isCubeTexture?A.setTextureCube(l,0):l.isData3DTexture?A.setTexture3D(l,0):l.isDataArrayTexture||l.isCompressedArrayTexture?A.setTexture2DArray(l,0):A.setTexture2D(l,0),_e.unbindTexture()},this.resetState=function(){T=0,V=0,G=null,_e.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}const Na={type:"change"},pi={type:"start"},ur={type:"end"},An=new Fo,Fa=new Ha,Id=Math.cos(70*Oo.DEG2RAD),lt=new Re,mt=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$n=1e-6;class Zd extends No{constructor(n,t=null){super(n,t),this.state=We.NONE,this.target=new Re,this.cursor=new Re,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:jt.ROTATE,MIDDLE:jt.DOLLY,RIGHT:jt.PAN},this.touches={ONE:$t.ROTATE,TWO:$t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Re,this._lastQuaternion=new fa,this._lastTargetPosition=new Re,this._quat=new fa().setFromUnitVectors(n.up,new Re(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new da,this._sphericalDelta=new da,this._scale=1,this._panOffset=new Re,this._rotateStart=new Je,this._rotateEnd=new Je,this._rotateDelta=new Je,this._panStart=new Je,this._panEnd=new Je,this._panDelta=new Je,this._dollyStart=new Je,this._dollyEnd=new Je,this._dollyDelta=new Je,this._dollyDirection=new Re,this._mouse=new Je,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fd.bind(this),this._onPointerDown=Nd.bind(this),this._onPointerUp=Od.bind(this),this._onContextMenu=Wd.bind(this),this._onMouseWheel=Hd.bind(this),this._onKeyDown=Vd.bind(this),this._onTouchStart=kd.bind(this),this._onTouchMove=zd.bind(this),this._onMouseDown=Bd.bind(this),this._onMouseMove=Gd.bind(this),this._interceptControlDown=Xd.bind(this),this._interceptControlUp=Yd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Na),this.update(),this.state=We.NONE}update(n=null){const t=this.object.position;lt.copy(t).sub(this.target),lt.applyQuaternion(this._quat),this._spherical.setFromVector3(lt),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mt:i>Math.PI&&(i-=mt),s<-Math.PI?s+=mt:s>Math.PI&&(s-=mt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=d!=this._spherical.radius}if(lt.setFromSpherical(this._spherical),lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const f=lt.length();d=this._clampDistance(f*this._scale);const E=f-d;this.object.position.addScaledVector(this._dollyDirection,E),this.object.updateMatrixWorld(),r=!!E}else if(this.object.isOrthographicCamera){const f=new Re(this._mouse.x,this._mouse.y,0);f.unproject(this.object);const E=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=E!==this.object.zoom;const m=new Re(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(f),this.object.updateMatrixWorld(),d=lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(An.origin.copy(this.object.position),An.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(An.direction))<Id?this.object.lookAt(this.target):(Fa.setFromNormalAndCoplanarPoint(this.object.up,this.target),An.intersectPlane(Fa,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$n||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$n||this._lastTargetPosition.distanceToSquared(this.target)>$n?(this.dispatchEvent(Na),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?mt/60*this.autoRotateSpeed*n:mt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){lt.setFromMatrixColumn(t,0),lt.multiplyScalar(-n),this._panOffset.add(lt)}_panUp(n,t){this.screenSpacePanning===!0?lt.setFromMatrixColumn(t,1):(lt.setFromMatrixColumn(t,0),lt.crossVectors(this.object.up,lt)),lt.multiplyScalar(n),this._panOffset.add(lt)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;lt.copy(s).sub(this.target);let r=lt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=n-i.left,r=t-i.top,d=i.width,f=i.height;this._mouse.x=s/d*2-1,this._mouse.y=-(r/f)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(mt*this._rotateDelta.x/t.clientHeight),this._rotateUp(mt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),s=.5*(n.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),s=.5*(n.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,s=n.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),s=.5*(n.pageX+i.x),r=.5*(n.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(mt*this._rotateDelta.x/t.clientHeight),this._rotateUp(mt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),s=.5*(n.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,s=n.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(n.pageX+t.x)*.5,f=(n.pageY+t.y)*.5;this._updateZoomParameters(d,f)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new Je,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Nd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Fd(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Od(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ur),this.state=We.NONE;break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Bd(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case jt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=We.DOLLY;break;case jt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=We.ROTATE}break;case jt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(pi)}function Gd(e){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Hd(e){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(e.preventDefault(),this.dispatchEvent(pi),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ur))}function Vd(e){this.enabled!==!1&&this._handleKeyDown(e)}function kd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case $t.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=We.TOUCH_ROTATE;break;case $t.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case $t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=We.TOUCH_DOLLY_PAN;break;case $t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(pi)}function zd(e){switch(this._trackPointer(e),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=We.NONE}}function Wd(e){this.enabled!==!1&&e.preventDefault()}function Xd(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yd(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $d(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},d={},f=e[0].morphTargetsRelative,E=new gn;let m=0;for(let x=0;x<e.length;++x){const _=e[x];let S=0;if(t!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in _.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(_.attributes[g]),S++}if(S!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of attributes."),null;if(f!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in _.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+".  .morphAttributes must be consistent throughout all geometries."),null;d[g]===void 0&&(d[g]=[]),d[g].push(_.morphAttributes[g])}if(n){let g;if(t)g=_.index.count;else if(_.attributes.position!==void 0)g=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". The geometry must have either an index or a position attribute"),null;E.addGroup(m,g,x),m+=g}}if(t){let x=0;const _=[];for(let S=0;S<e.length;++S){const g=e[S].index;for(let O=0;O<g.count;++O)_.push(g.getX(O)+x);x+=e[S].attributes.position.count}E.setIndex(_)}for(const x in r){const _=Oa(r[x]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" attribute."),null;E.setAttribute(x,_)}for(const x in d){const _=d[x][0].length;if(_===0)break;E.morphAttributes=E.morphAttributes||{},E.morphAttributes[x]=[];for(let S=0;S<_;++S){const g=[];for(let L=0;L<d[x].length;++L)g.push(d[x][L][S]);const O=Oa(g);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" morphAttribute."),null;E.morphAttributes[x].push(O)}}return E}function Oa(e){let n,t,i,s=-1,r=0;for(let m=0;m<e.length;++m){const x=e[m];if(n===void 0&&(n=x.array.constructor),n!==x.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=x.itemSize),t!==x.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=x.normalized),i!==x.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=x.gpuType),s!==x.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=x.count*t}const d=new n(r),f=new dn(d,t,i);let E=0;for(let m=0;m<e.length;++m){const x=e[m];if(x.isInterleavedBufferAttribute){const _=E/t;for(let S=0,g=x.count;S<g;S++)for(let O=0;O<t;O++){const L=x.getComponent(S,O);f.setComponent(S+_,O,L)}}else d.set(x.array,E);E+=x.count*t}return s!==void 0&&(f.gpuType=s),f}const sn=new Re;function Mt(e,n,t,i,s,r){const d=2*Math.PI*s/4,f=Math.max(r-2*s,0),E=Math.PI/4;sn.copy(n),sn[i]=0,sn.normalize();const m=.5*d/(d+f),x=1-sn.angleTo(e)/E;return Math.sign(sn[t])===1?x*m:f/(d+f)+m+m*(1-x)}class pr extends ui{constructor(n=1,t=1,i=1,s=2,r=.1){const d=s*2+1;if(r=Math.min(n/2,t/2,i/2,r),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:s,radius:r},d===1)return;const f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;const E=new Re,m=new Re,x=new Re(n,t,i).divideScalar(2).subScalar(r),_=this.attributes.position.array,S=this.attributes.normal.array,g=this.attributes.uv.array,O=_.length/6,L=new Re,u=.5/d;for(let o=0,b=0;o<_.length;o+=3,b+=2)switch(E.fromArray(_,o),m.copy(E),m.x-=Math.sign(m.x)*u,m.y-=Math.sign(m.y)*u,m.z-=Math.sign(m.z)*u,m.normalize(),_[o+0]=x.x*Math.sign(E.x)+m.x*r,_[o+1]=x.y*Math.sign(E.y)+m.y*r,_[o+2]=x.z*Math.sign(E.z)+m.z*r,S[o+0]=m.x,S[o+1]=m.y,S[o+2]=m.z,Math.floor(o/O)){case 0:L.set(1,0,0),g[b+0]=Mt(L,m,"z","y",r,i),g[b+1]=1-Mt(L,m,"y","z",r,t);break;case 1:L.set(-1,0,0),g[b+0]=1-Mt(L,m,"z","y",r,i),g[b+1]=1-Mt(L,m,"y","z",r,t);break;case 2:L.set(0,1,0),g[b+0]=1-Mt(L,m,"x","z",r,n),g[b+1]=Mt(L,m,"z","x",r,i);break;case 3:L.set(0,-1,0),g[b+0]=1-Mt(L,m,"x","z",r,n),g[b+1]=1-Mt(L,m,"z","x",r,i);break;case 4:L.set(0,0,1),g[b+0]=1-Mt(L,m,"x","y",r,n),g[b+1]=1-Mt(L,m,"y","x",r,t);break;case 5:L.set(0,0,-1),g[b+0]=Mt(L,m,"x","y",r,n),g[b+1]=1-Mt(L,m,"y","x",r,t);break}}static fromJSON(n){return new pr(n.width,n.height,n.depth,n.segments,n.radius)}}class jd extends Bo{constructor(n){super(n),this.type=Tt}parse(n){const d=function(B,c){switch(B){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(c||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(c||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(c||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(c||""))}},_=function(B,c,p){c=c||1024;let V=B.pos,G=-1,F=0,W="",I=String.fromCharCode.apply(null,new Uint16Array(B.subarray(V,V+128)));for(;0>(G=I.indexOf(`
`))&&F<c&&V<B.byteLength;)W+=I,F+=I.length,V+=128,I+=String.fromCharCode.apply(null,new Uint16Array(B.subarray(V,V+128)));return-1<G?(B.pos+=F+G+1,W+I.slice(0,G)):!1},S=function(B){const c=/^#\?(\S+)/,p=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,V=/^\s*FORMAT=(\S+)\s*$/,G=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let W,I;for((B.pos>=B.byteLength||!(W=_(B)))&&d(1,"no header found"),(I=W.match(c))||d(3,"bad initial token"),F.valid|=1,F.programtype=I[1],F.string+=W+`
`;W=_(B),W!==!1;){if(F.string+=W+`
`,W.charAt(0)==="#"){F.comments+=W+`
`;continue}if((I=W.match(p))&&(F.gamma=parseFloat(I[1])),(I=W.match(T))&&(F.exposure=parseFloat(I[1])),(I=W.match(V))&&(F.valid|=2,F.format=I[1]),(I=W.match(G))&&(F.valid|=4,F.height=parseInt(I[1],10),F.width=parseInt(I[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||d(3,"missing format specifier"),F.valid&4||d(3,"missing image size specifier"),F},g=function(B,c,p){const T=c;if(T<8||T>32767||B[0]!==2||B[1]!==2||B[2]&128)return new Uint8Array(B);T!==(B[2]<<8|B[3])&&d(3,"wrong scanline width");const V=new Uint8Array(4*c*p);V.length||d(4,"unable to allocate buffer space");let G=0,F=0;const W=4*T,I=new Uint8Array(4),z=new Uint8Array(W);let $=p;for(;$>0&&F<B.byteLength;){F+4>B.byteLength&&d(1),I[0]=B[F++],I[1]=B[F++],I[2]=B[F++],I[3]=B[F++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=T)&&d(3,"bad rgbe scanline format");let ve=0,le;for(;ve<W&&F<B.byteLength;){le=B[F++];const De=le>128;if(De&&(le-=128),(le===0||ve+le>W)&&d(3,"bad scanline data"),De){const Ce=B[F++];for(let et=0;et<le;et++)z[ve++]=Ce}else z.set(B.subarray(F,F+le),ve),ve+=le,F+=le}const xe=T;for(let De=0;De<xe;De++){let Ce=0;V[G]=z[De+Ce],Ce+=T,V[G+1]=z[De+Ce],Ce+=T,V[G+2]=z[De+Ce],Ce+=T,V[G+3]=z[De+Ce],G+=4}$--}return V},O=function(B,c,p,T){const V=B[c+3],G=Math.pow(2,V-128)/255;p[T+0]=B[c+0]*G,p[T+1]=B[c+1]*G,p[T+2]=B[c+2]*G,p[T+3]=1},L=function(B,c,p,T){const V=B[c+3],G=Math.pow(2,V-128)/255;p[T+0]=xn.toHalfFloat(Math.min(B[c+0]*G,65504)),p[T+1]=xn.toHalfFloat(Math.min(B[c+1]*G,65504)),p[T+2]=xn.toHalfFloat(Math.min(B[c+2]*G,65504)),p[T+3]=xn.toHalfFloat(1)},u=new Uint8Array(n);u.pos=0;const o=S(u),b=o.width,R=o.height,C=g(u.subarray(u.pos),b,R);let w,P,y;switch(this.type){case bt:y=C.length/4;const B=new Float32Array(y*4);for(let p=0;p<y;p++)O(C,p*4,B,p*4);w=B,P=bt;break;case Tt:y=C.length/4;const c=new Uint16Array(y*4);for(let p=0;p<y;p++)L(C,p*4,c,p*4);w=c,P=Tt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:R,data:w,header:o.string,gamma:o.gamma,exposure:o.exposure,type:P}}setDataType(n){return this.type=n,this}load(n,t,i,s){function r(d,f){switch(d.type){case bt:case Tt:d.colorSpace=_n,d.minFilter=vt,d.magFilter=vt,d.generateMipmaps=!1,d.flipY=!0;break}t&&t(d,f)}return super.load(n,r,i,s)}}export{jd as H,Zd as O,pr as R,qd as W,$d as m};
