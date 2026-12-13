import{U as Ct,c as xr,N as Pt,S as Mr,C as et,F as Oa,M as Qt,V as Re,R as Tr,e as Qe,w as Ke,a as gt,l as xi,b as $n,W as Mi,d as wt,f as rt,L as ln,H as Ft,D as Lt,B as Tt,g as un,h as Ln,p as Ar,i as _n,j as Ti,k as br,m as Ot,O as Ba,n as je,E as Rr,o as Je,P as Tn,A as Cr,q as On,r as Ut,s as Zt,t as Jt,u as pn,v as Xt,x as Cn,y as Pr,z as Dr,G as hn,I as Mt,J as jn,K as qt,Q as Pn,T as Lr,X as Ur,Y as an,Z as wr,_ as Ir,$ as yr,a0 as Nr,a1 as Fr,a2 as Or,a3 as Br,a4 as Gr,a5 as Hr,a6 as Vr,a7 as kr,a8 as zr,a9 as Wr,aa as Xr,ab as Yr,ac as Kr,ad as qr,ae as Bn,af as Sn,ag as Zr,ah as Wt,ai as $r,aj as jr,ak as ci,al as Qr,am as fi,an as Jr,ao as eo,ap as to,aq as Ga,ar as Oe,as as no,at as io,au as Bt,av as dn,aw as An,ax as ao,ay as Nt,az as cn,aA as It,aB as Ha,aC as ro,aD as Va,aE as ka,aF as za,aG as Dn,aH as Wa,aI as Xa,aJ as Ya,aK as Ka,aL as oo,aM as so,aN as lo,aO as co,aP as qa,aQ as fo,aR as uo,aS as po,aT as Gn,aU as Hn,aV as Vn,aW as kn,aX as Ai,aY as bi,aZ as Ri,a_ as Ci,a$ as Pi,b0 as Di,b1 as Li,b2 as Ui,b3 as wi,b4 as Ii,b5 as yi,b6 as Ni,b7 as Fi,b8 as Oi,b9 as Bi,ba as Gi,bb as Hi,bc as Vi,bd as ki,be as zi,bf as Wi,bg as Xi,bh as Yi,bi as Ki,bj as qi,bk as Zi,bl as $i,bm as ji,bn as Qi,bo as Ji,bp as ea,bq as ta,br as Qn,bs as Jn,bt as ei,bu as ti,bv as ni,bw as ii,bx as ai,by as ho,bz as na,bA as mo,bB as bn,bC as _o,bD as ia,bE as aa,bF as ra,bG as ri,bH as oi,bI as Za,bJ as go,bK as Un,bL as vo,bM as So,bN as $a,bO as di,bP as oa,bQ as ja,bR as Qa,bS as Ja,bT as er,bU as tr,bV as nr,bW as ir,bX as ar,bY as sa,bZ as rr,b_ as mn,b$ as en,c0 as Eo,c1 as xo,c2 as Mo,c3 as To,c4 as la,c5 as _t,c6 as Ao,c7 as bo,c8 as Ro,c9 as Co,ca as Po,cb as Do,cc as Lo,cd as Uo,ce as wo,cf as Io,cg as yo,ch as jt,ci as $t,cj as ca,ck as fa,cl as No,cm as Fo}from"./three-core-B9qm3fNe.js";function or(){let e=null,n=!1,t=null,i=null;function s(r,u){t(r,u),i=e.requestAnimationFrame(s)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Oo(e){const n=new WeakMap;function t(c,E){const m=c.array,x=c.usage,_=m.byteLength,S=e.createBuffer();e.bindBuffer(E,S),e.bufferData(E,m,x),c.onUploadCallback();let g;if(m instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)g=e.HALF_FLOAT;else if(m instanceof Uint16Array)c.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)g=e.SHORT;else if(m instanceof Uint32Array)g=e.UNSIGNED_INT;else if(m instanceof Int32Array)g=e.INT;else if(m instanceof Int8Array)g=e.BYTE;else if(m instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:g,bytesPerElement:m.BYTES_PER_ELEMENT,version:c.version,size:_}}function i(c,E,m){const x=E.array,_=E.updateRanges;if(e.bindBuffer(m,c),_.length===0)e.bufferSubData(m,0,x);else{_.sort((g,N)=>g.start-N.start);let S=0;for(let g=1;g<_.length;g++){const N=_[S],R=_[g];R.start<=N.start+N.count+1?N.count=Math.max(N.count,R.start+R.count-N.start):(++S,_[S]=R)}_.length=S+1;for(let g=0,N=_.length;g<N;g++){const R=_[g];e.bufferSubData(m,R.start*x.BYTES_PER_ELEMENT,x,R.start,R.count)}E.clearUpdateRanges()}E.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const E=n.get(c);E&&(e.deleteBuffer(E.buffer),n.delete(c))}function u(c,E){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const x=n.get(c);(!x||x.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const m=n.get(c);if(m===void 0)n.set(c,t(c,E));else if(m.version<c.version){if(m.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,c,E),m.version=c.version}}return{get:s,remove:r,update:u}}var Bo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Go=`#ifdef USE_ALPHAHASH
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
#endif`,Ho=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ko=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wo=`#ifdef USE_AOMAP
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
#endif`,Xo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yo=`#ifdef USE_BATCHING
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
#endif`,Ko=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$o=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jo=`#ifdef USE_IRIDESCENCE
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
#endif`,Qo=`#ifdef USE_BUMPMAP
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
#endif`,Jo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,es=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ts=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ns=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,is=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,as=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,os=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ss=`#define PI 3.141592653589793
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
} // validated`,ls=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cs=`vec3 transformedNormal = objectNormal;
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
#endif`,fs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ds=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,us=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ps=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hs="gl_FragColor = linearToOutputTexel( gl_FragColor );",ms=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_s=`#ifdef USE_ENVMAP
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
#endif`,gs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vs=`#ifdef USE_ENVMAP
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
#endif`,Ss=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Es=`#ifdef USE_ENVMAP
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
#endif`,xs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ms=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ts=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,As=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bs=`#ifdef USE_GRADIENTMAP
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
}`,Rs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ps=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ds=`uniform bool receiveShadow;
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
#endif`,Ls=`#ifdef USE_ENVMAP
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
#endif`,Us=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ws=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Is=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ys=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ns=`PhysicalMaterial material;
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
#endif`,Fs=`uniform sampler2D dfgLUT;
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
}`,Os=`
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
#endif`,Bs=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ks=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ws=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xs=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ys=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ks=`#if defined( USE_POINTS_UV )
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
#endif`,qs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$s=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,js=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Js=`#ifdef USE_MORPHTARGETS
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
#endif`,el=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,il=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ol=`#ifdef USE_NORMALMAP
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
#endif`,sl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ll=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ul=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ml=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_l=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,El=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ml=`float getShadowMask() {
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
}`,Tl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Al=`#ifdef USE_SKINNING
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
#endif`,bl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rl=`#ifdef USE_SKINNING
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
#endif`,Cl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ll=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ul=`#ifdef USE_TRANSMISSION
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
#endif`,wl=`#ifdef USE_TRANSMISSION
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
#endif`,Il=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ol=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bl=`uniform sampler2D t2D;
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
}`,Gl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zl=`#include <common>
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
}`,Wl=`#if DEPTH_PACKING == 3200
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
}`,Xl=`#define DISTANCE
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
}`,Yl=`#define DISTANCE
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
}`,Kl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ql=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zl=`uniform float scale;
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
}`,$l=`uniform vec3 diffuse;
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
}`,jl=`#include <common>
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
}`,Ql=`uniform vec3 diffuse;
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
}`,Jl=`#define LAMBERT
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
}`,ec=`#define LAMBERT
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
}`,tc=`#define MATCAP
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
}`,nc=`#define MATCAP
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
}`,ic=`#define NORMAL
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
}`,ac=`#define NORMAL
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
}`,rc=`#define PHONG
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
}`,oc=`#define PHONG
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
}`,sc=`#define STANDARD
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
}`,lc=`#define STANDARD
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
}`,cc=`#define TOON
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
}`,fc=`#define TOON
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
}`,dc=`uniform float size;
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
}`,uc=`uniform vec3 diffuse;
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
}`,pc=`#include <common>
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
}`,hc=`uniform vec3 color;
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
}`,mc=`uniform float rotation;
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
}`,_c=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Bo,alphahash_pars_fragment:Go,alphamap_fragment:Ho,alphamap_pars_fragment:Vo,alphatest_fragment:ko,alphatest_pars_fragment:zo,aomap_fragment:Wo,aomap_pars_fragment:Xo,batching_pars_vertex:Yo,batching_vertex:Ko,begin_vertex:qo,beginnormal_vertex:Zo,bsdfs:$o,iridescence_fragment:jo,bumpmap_pars_fragment:Qo,clipping_planes_fragment:Jo,clipping_planes_pars_fragment:es,clipping_planes_pars_vertex:ts,clipping_planes_vertex:ns,color_fragment:is,color_pars_fragment:as,color_pars_vertex:rs,color_vertex:os,common:ss,cube_uv_reflection_fragment:ls,defaultnormal_vertex:cs,displacementmap_pars_vertex:fs,displacementmap_vertex:ds,emissivemap_fragment:us,emissivemap_pars_fragment:ps,colorspace_fragment:hs,colorspace_pars_fragment:ms,envmap_fragment:_s,envmap_common_pars_fragment:gs,envmap_pars_fragment:vs,envmap_pars_vertex:Ss,envmap_physical_pars_fragment:Ls,envmap_vertex:Es,fog_vertex:xs,fog_pars_vertex:Ms,fog_fragment:Ts,fog_pars_fragment:As,gradientmap_pars_fragment:bs,lightmap_pars_fragment:Rs,lights_lambert_fragment:Cs,lights_lambert_pars_fragment:Ps,lights_pars_begin:Ds,lights_toon_fragment:Us,lights_toon_pars_fragment:ws,lights_phong_fragment:Is,lights_phong_pars_fragment:ys,lights_physical_fragment:Ns,lights_physical_pars_fragment:Fs,lights_fragment_begin:Os,lights_fragment_maps:Bs,lights_fragment_end:Gs,logdepthbuf_fragment:Hs,logdepthbuf_pars_fragment:Vs,logdepthbuf_pars_vertex:ks,logdepthbuf_vertex:zs,map_fragment:Ws,map_pars_fragment:Xs,map_particle_fragment:Ys,map_particle_pars_fragment:Ks,metalnessmap_fragment:qs,metalnessmap_pars_fragment:Zs,morphinstance_vertex:$s,morphcolor_vertex:js,morphnormal_vertex:Qs,morphtarget_pars_vertex:Js,morphtarget_vertex:el,normal_fragment_begin:tl,normal_fragment_maps:nl,normal_pars_fragment:il,normal_pars_vertex:al,normal_vertex:rl,normalmap_pars_fragment:ol,clearcoat_normal_fragment_begin:sl,clearcoat_normal_fragment_maps:ll,clearcoat_pars_fragment:cl,iridescence_pars_fragment:fl,opaque_fragment:dl,packing:ul,premultiplied_alpha_fragment:pl,project_vertex:hl,dithering_fragment:ml,dithering_pars_fragment:_l,roughnessmap_fragment:gl,roughnessmap_pars_fragment:vl,shadowmap_pars_fragment:Sl,shadowmap_pars_vertex:El,shadowmap_vertex:xl,shadowmask_pars_fragment:Ml,skinbase_vertex:Tl,skinning_pars_vertex:Al,skinning_vertex:bl,skinnormal_vertex:Rl,specularmap_fragment:Cl,specularmap_pars_fragment:Pl,tonemapping_fragment:Dl,tonemapping_pars_fragment:Ll,transmission_fragment:Ul,transmission_pars_fragment:wl,uv_pars_fragment:Il,uv_pars_vertex:yl,uv_vertex:Nl,worldpos_vertex:Fl,background_vert:Ol,background_frag:Bl,backgroundCube_vert:Gl,backgroundCube_frag:Hl,cube_vert:Vl,cube_frag:kl,depth_vert:zl,depth_frag:Wl,distance_vert:Xl,distance_frag:Yl,equirect_vert:Kl,equirect_frag:ql,linedashed_vert:Zl,linedashed_frag:$l,meshbasic_vert:jl,meshbasic_frag:Ql,meshlambert_vert:Jl,meshlambert_frag:ec,meshmatcap_vert:tc,meshmatcap_frag:nc,meshnormal_vert:ic,meshnormal_frag:ac,meshphong_vert:rc,meshphong_frag:oc,meshphysical_vert:sc,meshphysical_frag:lc,meshtoon_vert:cc,meshtoon_frag:fc,points_vert:dc,points_frag:uc,shadow_vert:pc,shadow_frag:hc,sprite_vert:mc,sprite_frag:_c},re={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Rt={basic:{uniforms:_t([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:_t([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new et(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:_t([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:_t([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:_t([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new et(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:_t([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:_t([re.points,re.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:_t([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:_t([re.common,re.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:_t([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:_t([re.sprite,re.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:_t([re.common,re.displacementmap,{referencePosition:{value:new Re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:_t([re.lights,re.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Rt.physical={uniforms:_t([Rt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const En={r:0,b:0,g:0},Vt=new ja,gc=new Qt;function vc(e,n,t,i,s,r,u){const c=new et(0);let E=r===!0?0:1,m,x,_=null,S=0,g=null;function N(C){let D=C.isScene===!0?C.background:null;return D&&D.isTexture&&(D=(C.backgroundBlurriness>0?t:n).get(D)),D}function R(C){let D=!1;const L=N(C);L===null?o(c,E):L&&L.isColor&&(o(L,1),D=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,u):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(e.autoClear||D)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function d(C,D){const L=N(D);L&&(L.isCubeTexture||L.mapping===Un)?(x===void 0&&(x=new Ot(new di(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:oa(Rt.backgroundCube.uniforms),vertexShader:Rt.backgroundCube.vertexShader,fragmentShader:Rt.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(P,y,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(x)),Vt.copy(D.backgroundRotation),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),x.material.uniforms.envMap.value=L,x.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(gc.makeRotationFromEuler(Vt)),x.material.toneMapped=rt.getTransfer(L.colorSpace)!==je,(_!==L||S!==L.version||g!==e.toneMapping)&&(x.material.needsUpdate=!0,_=L,S=L.version,g=e.toneMapping),x.layers.enableAll(),C.unshift(x,x.geometry,x.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new Ot(new Ka(2,2),new Bt({name:"BackgroundMaterial",uniforms:oa(Rt.background.uniforms),vertexShader:Rt.background.vertexShader,fragmentShader:Rt.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=rt.getTransfer(L.colorSpace)!==je,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(_!==L||S!==L.version||g!==e.toneMapping)&&(m.material.needsUpdate=!0,_=L,S=L.version,g=e.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function o(C,D){C.getRGB(En,$a(e)),i.buffers.color.setClear(En.r,En.g,En.b,D,u)}function b(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return c},setClearColor:function(C,D=1){c.set(C),E=D,o(c,E)},getClearAlpha:function(){return E},setClearAlpha:function(C){E=C,o(c,E)},render:R,addToRenderList:d,dispose:b}}function Sc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=S(null);let r=s,u=!1;function c(h,U,k,G,W){let q=!1;const B=_(G,k,U);r!==B&&(r=B,m(r.object)),q=g(h,G,k,W),q&&N(h,G,k,W),W!==null&&n.update(W,e.ELEMENT_ARRAY_BUFFER),(q||u)&&(u=!1,D(h,U,k,G),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function E(){return e.createVertexArray()}function m(h){return e.bindVertexArray(h)}function x(h){return e.deleteVertexArray(h)}function _(h,U,k){const G=k.wireframe===!0;let W=i[h.id];W===void 0&&(W={},i[h.id]=W);let q=W[U.id];q===void 0&&(q={},W[U.id]=q);let B=q[G];return B===void 0&&(B=S(E()),q[G]=B),B}function S(h){const U=[],k=[],G=[];for(let W=0;W<t;W++)U[W]=0,k[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:G,object:h,attributes:{},index:null}}function g(h,U,k,G){const W=r.attributes,q=U.attributes;let B=0;const V=k.getAttributes();for(const Q in V)if(V[Q].location>=0){const ge=W[Q];let Ee=q[Q];if(Ee===void 0&&(Q==="instanceMatrix"&&h.instanceMatrix&&(Ee=h.instanceMatrix),Q==="instanceColor"&&h.instanceColor&&(Ee=h.instanceColor)),ge===void 0||ge.attribute!==Ee||Ee&&ge.data!==Ee.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function N(h,U,k,G){const W={},q=U.attributes;let B=0;const V=k.getAttributes();for(const Q in V)if(V[Q].location>=0){let ge=q[Q];ge===void 0&&(Q==="instanceMatrix"&&h.instanceMatrix&&(ge=h.instanceMatrix),Q==="instanceColor"&&h.instanceColor&&(ge=h.instanceColor));const Ee={};Ee.attribute=ge,ge&&ge.data&&(Ee.data=ge.data),W[Q]=Ee,B++}r.attributes=W,r.attributesNum=B,r.index=G}function R(){const h=r.newAttributes;for(let U=0,k=h.length;U<k;U++)h[U]=0}function d(h){o(h,0)}function o(h,U){const k=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;k[h]=1,G[h]===0&&(e.enableVertexAttribArray(h),G[h]=1),W[h]!==U&&(e.vertexAttribDivisor(h,U),W[h]=U)}function b(){const h=r.newAttributes,U=r.enabledAttributes;for(let k=0,G=U.length;k<G;k++)U[k]!==h[k]&&(e.disableVertexAttribArray(k),U[k]=0)}function C(h,U,k,G,W,q,B){B===!0?e.vertexAttribIPointer(h,U,k,W,q):e.vertexAttribPointer(h,U,k,G,W,q)}function D(h,U,k,G){R();const W=G.attributes,q=k.getAttributes(),B=U.defaultAttributeValues;for(const V in q){const Q=q[V];if(Q.location>=0){let xe=W[V];if(xe===void 0&&(V==="instanceMatrix"&&h.instanceMatrix&&(xe=h.instanceMatrix),V==="instanceColor"&&h.instanceColor&&(xe=h.instanceColor)),xe!==void 0){const ge=xe.normalized,Ee=xe.itemSize,Be=n.get(xe);if(Be===void 0)continue;const Ie=Be.buffer,at=Be.type,tt=Be.bytesPerElement,z=at===e.INT||at===e.UNSIGNED_INT||xe.gpuType===qa;if(xe.isInterleavedBufferAttribute){const Z=xe.data,fe=Z.stride,Pe=xe.offset;if(Z.isInstancedInterleavedBuffer){for(let pe=0;pe<Q.locationSize;pe++)o(Q.location+pe,Z.meshPerAttribute);h.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pe=0;pe<Q.locationSize;pe++)d(Q.location+pe);e.bindBuffer(e.ARRAY_BUFFER,Ie);for(let pe=0;pe<Q.locationSize;pe++)C(Q.location+pe,Ee/Q.locationSize,at,ge,fe*tt,(Pe+Ee/Q.locationSize*pe)*tt,z)}else{if(xe.isInstancedBufferAttribute){for(let Z=0;Z<Q.locationSize;Z++)o(Q.location+Z,xe.meshPerAttribute);h.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Z=0;Z<Q.locationSize;Z++)d(Q.location+Z);e.bindBuffer(e.ARRAY_BUFFER,Ie);for(let Z=0;Z<Q.locationSize;Z++)C(Q.location+Z,Ee/Q.locationSize,at,ge,Ee*tt,Ee/Q.locationSize*Z*tt,z)}}else if(B!==void 0){const ge=B[V];if(ge!==void 0)switch(ge.length){case 2:e.vertexAttrib2fv(Q.location,ge);break;case 3:e.vertexAttrib3fv(Q.location,ge);break;case 4:e.vertexAttrib4fv(Q.location,ge);break;default:e.vertexAttrib1fv(Q.location,ge)}}}}b()}function L(){K();for(const h in i){const U=i[h];for(const k in U){const G=U[k];for(const W in G)x(G[W].object),delete G[W];delete U[k]}delete i[h]}}function P(h){if(i[h.id]===void 0)return;const U=i[h.id];for(const k in U){const G=U[k];for(const W in G)x(G[W].object),delete G[W];delete U[k]}delete i[h.id]}function y(h){for(const U in i){const k=i[U];if(k[h.id]===void 0)continue;const G=k[h.id];for(const W in G)x(G[W].object),delete G[W];delete k[h.id]}}function K(){f(),u=!0,r!==s&&(r=s,m(r.object))}function f(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:K,resetDefaultState:f,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:y,initAttributes:R,enableAttribute:d,disableUnusedAttributes:b}}function Ec(e,n,t){let i;function s(m){i=m}function r(m,x){e.drawArrays(i,m,x),t.update(x,i,1)}function u(m,x,_){_!==0&&(e.drawArraysInstanced(i,m,x,_),t.update(x,i,_))}function c(m,x,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,m,0,x,0,_);let g=0;for(let N=0;N<_;N++)g+=x[N];t.update(g,i,1)}function E(m,x,_,S){if(_===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let N=0;N<m.length;N++)u(m[N],x[N],S[N]);else{g.multiDrawArraysInstancedWEBGL(i,m,0,x,0,S,0,_);let N=0;for(let R=0;R<_;R++)N+=x[R]*S[R];t.update(N,i,1)}}this.setMode=s,this.render=r,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=E}function xc(e,n,t,i){let s;function r(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const y=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(y){return!(y!==Ut&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){const K=y===Ft&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(y!==Ct&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==It&&!K)}function E(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const x=E(m);x!==m&&(Ke("WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const _=t.logarithmicDepthBuffer===!0,S=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),D=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:E,textureFormatReadable:u,textureTypeReadable:c,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:S,maxTextures:g,maxVertexTextures:N,maxTextureSize:R,maxCubemapSize:d,maxAttributes:o,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:D,maxSamples:L,samples:P}}function Mc(e){const n=this;let t=null,i=0,s=!1,r=!1;const u=new Ga,c=new Oe,E={value:null,needsUpdate:!1};this.uniform=E,this.numPlanes=0,this.numIntersection=0,this.init=function(_,S){const g=_.length!==0||S||i!==0||s;return s=S,i=_.length,g},this.beginShadows=function(){r=!0,x(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,S){t=x(_,S,0)},this.setState=function(_,S,g){const N=_.clippingPlanes,R=_.clipIntersection,d=_.clipShadows,o=e.get(_);if(!s||N===null||N.length===0||r&&!d)r?x(null):m();else{const b=r?0:i,C=b*4;let D=o.clippingState||null;E.value=D,D=x(N,S,C,g);for(let L=0;L!==C;++L)D[L]=t[L];o.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=b}};function m(){E.value!==t&&(E.value=t,E.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function x(_,S,g,N){const R=_!==null?_.length:0;let d=null;if(R!==0){if(d=E.value,N!==!0||d===null){const o=g+R*4,b=S.matrixWorldInverse;c.getNormalMatrix(b),(d===null||d.length<o)&&(d=new Float32Array(o));for(let C=0,D=g;C!==R;++C,D+=4)u.copy(_[C]).applyMatrix4(b,c),u.normal.toArray(d,D),d[D+3]=u.constant}E.value=d,E.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,d}}function Tc(e){let n=new WeakMap;function t(u,c){return c===ri?u.mapping=mn:c===oi&&(u.mapping=en),u}function i(u){if(u&&u.isTexture){const c=u.mapping;if(c===ri||c===oi)if(n.has(u)){const E=n.get(u).texture;return t(E,u.mapping)}else{const E=u.image;if(E&&E.height>0){const m=new Ha(E.height);return m.fromEquirectangularTexture(e,u),n.set(u,m),u.addEventListener("dispose",s),t(m.texture,u.mapping)}else return null}}return u}function s(u){const c=u.target;c.removeEventListener("dispose",s);const E=n.get(c);E!==void 0&&(n.delete(c),E.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const yt=4,da=[.125,.215,.35,.446,.526,.582],zt=20,Ac=256,rn=new Ba,ua=new et;let zn=null,Wn=0,Xn=0,Yn=!1;const bc=new Re;class pa{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,s=100,r={}){const{size:u=256,position:c=bc}=r;zn=this._renderer.getRenderTarget(),Wn=this._renderer.getActiveCubeFace(),Xn=this._renderer.getActiveMipmapLevel(),Yn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const E=this._allocateTargets();return E.depthBuffer=!0,this._sceneToCubeUV(n,i,s,E,c),t>0&&this._blur(E,0,0,t),this._applyPMREM(E),this._cleanup(E),E}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_a(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ma(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(zn,Wn,Xn),this._renderer.xr.enabled=Yn,n.scissorTest=!1,Kt(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===mn||n.mapping===en?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),zn=this._renderer.getRenderTarget(),Wn=this._renderer.getActiveCubeFace(),Xn=this._renderer.getActiveMipmapLevel(),Yn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Ft,format:Ut,colorSpace:Ln,depthBuffer:!1},s=ha(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ha(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Rc(r)),this._blurMaterial=Pc(r,n,t),this._ggxMaterial=Cc(r,n,t)}return s}_compileMaterial(n){const t=new Ot(new _n,n);this._renderer.compile(t,rn)}_sceneToCubeUV(n,t,i,s,r){const E=new Tn(90,1,t,i),m=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],_=this._renderer,S=_.autoClear,g=_.toneMapping;_.getClearColor(ua),_.toneMapping=Pt,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(s),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ot(new di,new Eo({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,d=R.material;let o=!1;const b=n.background;b?b.isColor&&(d.color.copy(b),n.background=null,o=!0):(d.color.copy(ua),o=!0);for(let C=0;C<6;C++){const D=C%3;D===0?(E.up.set(0,m[C],0),E.position.set(r.x,r.y,r.z),E.lookAt(r.x+x[C],r.y,r.z)):D===1?(E.up.set(0,0,m[C]),E.position.set(r.x,r.y,r.z),E.lookAt(r.x,r.y+x[C],r.z)):(E.up.set(0,m[C],0),E.position.set(r.x,r.y,r.z),E.lookAt(r.x,r.y,r.z+x[C]));const L=this._cubeSize;Kt(s,D*L,C>2?L:0,L,L),_.setRenderTarget(s),o&&_.render(R,E),_.render(n,E)}_.toneMapping=g,_.autoClear=S,n.background=b}_textureToCubeUV(n,t){const i=this._renderer,s=n.mapping===mn||n.mapping===en;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_a()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ma());const r=s?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=r;const c=r.uniforms;c.envMap.value=n;const E=this._cubeSize;Kt(t,0,0,3*E,2*E),i.setRenderTarget(t),i.render(u,rn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const s=this._renderer,r=this._pingPongRenderTarget,u=this._ggxMaterial,c=this._lodMeshes[i];c.material=u;const E=u.uniforms,m=i/(this._lodMeshes.length-1),x=t/(this._lodMeshes.length-1),_=Math.sqrt(m*m-x*x),S=0+m*1.25,g=_*S,{_lodMax:N}=this,R=this._sizeLods[i],d=3*R*(i>N-yt?i-N+yt:0),o=4*(this._cubeSize-R);E.envMap.value=n.texture,E.roughness.value=g,E.mipInt.value=N-t,Kt(r,d,o,3*R,2*R),s.setRenderTarget(r),s.render(c,rn),E.envMap.value=r.texture,E.roughness.value=0,E.mipInt.value=N-i,Kt(n,d,o,3*R,2*R),s.setRenderTarget(n),s.render(c,rn)}_blur(n,t,i,s,r){const u=this._pingPongRenderTarget;this._halfBlur(n,u,t,i,s,"latitudinal",r),this._halfBlur(u,n,i,i,s,"longitudinal",r)}_halfBlur(n,t,i,s,r,u,c){const E=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");const x=3,_=this._lodMeshes[s];_.material=m;const S=m.uniforms,g=this._sizeLods[i]-1,N=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*zt-1),R=r/N,d=isFinite(r)?1+Math.floor(x*R):zt;d>zt&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${zt}`);const o=[];let b=0;for(let y=0;y<zt;++y){const K=y/R,f=Math.exp(-K*K/2);o.push(f),y===0?b+=f:y<d&&(b+=2*f)}for(let y=0;y<o.length;y++)o[y]=o[y]/b;S.envMap.value=n.texture,S.samples.value=d,S.weights.value=o,S.latitudinal.value=u==="latitudinal",c&&(S.poleAxis.value=c);const{_lodMax:C}=this;S.dTheta.value=N,S.mipInt.value=C-i;const D=this._sizeLods[s],L=3*D*(s>C-yt?s-C+yt:0),P=4*(this._cubeSize-D);Kt(t,L,P,3*D,2*D),E.setRenderTarget(t),E.render(_,rn)}}function Rc(e){const n=[],t=[],i=[];let s=e;const r=e-yt+1+da.length;for(let u=0;u<r;u++){const c=Math.pow(2,s);n.push(c);let E=1/c;u>e-yt?E=da[u-e+yt-1]:u===0&&(E=0),t.push(E);const m=1/(c-2),x=-m,_=1+m,S=[x,x,_,x,_,_,x,x,_,_,x,_],g=6,N=6,R=3,d=2,o=1,b=new Float32Array(R*N*g),C=new Float32Array(d*N*g),D=new Float32Array(o*N*g);for(let P=0;P<g;P++){const y=P%3*2/3-1,K=P>2?0:-1,f=[y,K,0,y+2/3,K,0,y+2/3,K+1,0,y,K,0,y+2/3,K+1,0,y,K+1,0];b.set(f,R*N*P),C.set(S,d*N*P);const h=[P,P,P,P,P,P];D.set(h,o*N*P)}const L=new _n;L.setAttribute("position",new dn(b,R)),L.setAttribute("uv",new dn(C,d)),L.setAttribute("faceIndex",new dn(D,o)),i.push(new Ot(L,null)),s>yt&&s--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function ha(e,n,t){const i=new wt(e,n,t);return i.texture.mapping=Un,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kt(e,n,t,i,s){e.viewport.set(n,t,i,s),e.scissor.set(n,t,i,s)}function Cc(e,n,t){return new Bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ac,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wn(),fragmentShader:`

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
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function Pc(e,n,t){const i=new Float32Array(zt),s=new Re(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:zt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wn(),fragmentShader:`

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
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function ma(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wn(),fragmentShader:`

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
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function _a(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function wn(){return`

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
	`}function Dc(e){let n=new WeakMap,t=null;function i(c){if(c&&c.isTexture){const E=c.mapping,m=E===ri||E===oi,x=E===mn||E===en;if(m||x){let _=n.get(c);const S=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==S)return t===null&&(t=new pa(e)),_=m?t.fromEquirectangular(c,_):t.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),_.texture;if(_!==void 0)return _.texture;{const g=c.image;return m&&g&&g.height>0||x&&g&&s(g)?(t===null&&(t=new pa(e)),_=m?t.fromEquirectangular(c):t.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),c.addEventListener("dispose",r),_.texture):null}}}return c}function s(c){let E=0;const m=6;for(let x=0;x<m;x++)c[x]!==void 0&&E++;return E===m}function r(c){const E=c.target;E.removeEventListener("dispose",r);const m=n.get(E);m!==void 0&&(n.delete(E),m.dispose())}function u(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:u}}function Lc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const s=e.getExtension(i);return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&$n("WebGLRenderer: "+i+" extension not supported."),s}}}function Uc(e,n,t,i){const s={},r=new WeakMap;function u(_){const S=_.target;S.index!==null&&n.remove(S.index);for(const N in S.attributes)n.remove(S.attributes[N]);S.removeEventListener("dispose",u),delete s[S.id];const g=r.get(S);g&&(n.remove(g),r.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]===!0||(S.addEventListener("dispose",u),s[S.id]=!0,t.memory.geometries++),S}function E(_){const S=_.attributes;for(const g in S)n.update(S[g],e.ARRAY_BUFFER)}function m(_){const S=[],g=_.index,N=_.attributes.position;let R=0;if(g!==null){const b=g.array;R=g.version;for(let C=0,D=b.length;C<D;C+=3){const L=b[C+0],P=b[C+1],y=b[C+2];S.push(L,P,P,y,y,L)}}else if(N!==void 0){const b=N.array;R=N.version;for(let C=0,D=b.length/3-1;C<D;C+=3){const L=C+0,P=C+1,y=C+2;S.push(L,P,P,y,y,L)}}else return;const d=new(To(S)?xo:Mo)(S,1);d.version=R;const o=r.get(_);o&&n.remove(o),r.set(_,d)}function x(_){const S=r.get(_);if(S){const g=_.index;g!==null&&S.version<g.version&&m(_)}else m(_);return r.get(_)}return{get:c,update:E,getWireframeAttribute:x}}function wc(e,n,t){let i;function s(S){i=S}let r,u;function c(S){r=S.type,u=S.bytesPerElement}function E(S,g){e.drawElements(i,g,r,S*u),t.update(g,i,1)}function m(S,g,N){N!==0&&(e.drawElementsInstanced(i,g,r,S*u,N),t.update(g,i,N))}function x(S,g,N){if(N===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,S,0,N);let d=0;for(let o=0;o<N;o++)d+=g[o];t.update(d,i,1)}function _(S,g,N,R){if(N===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let o=0;o<S.length;o++)m(S[o]/u,g[o],R[o]);else{d.multiDrawElementsInstancedWEBGL(i,g,0,r,S,0,R,0,N);let o=0;for(let b=0;b<N;b++)o+=g[b]*R[b];t.update(o,i,1)}}this.setMode=s,this.setIndex=c,this.render=E,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=_}function Ic(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,u,c){switch(t.calls++,u){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:Qe("WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yc(e,n,t){const i=new WeakMap,s=new gt;function r(u,c,E){const m=u.morphTargetInfluences,x=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=x!==void 0?x.length:0;let S=i.get(c);if(S===void 0||S.count!==_){let f=function(){y.dispose(),i.delete(c),c.removeEventListener("dispose",f)};S!==void 0&&S.texture.dispose();const g=c.morphAttributes.position!==void 0,N=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,d=c.morphAttributes.position||[],o=c.morphAttributes.normal||[],b=c.morphAttributes.color||[];let C=0;g===!0&&(C=1),N===!0&&(C=2),R===!0&&(C=3);let D=c.attributes.position.count*C,L=1;D>n.maxTextureSize&&(L=Math.ceil(D/n.maxTextureSize),D=n.maxTextureSize);const P=new Float32Array(D*L*4*_),y=new Za(P,D,L,_);y.type=It,y.needsUpdate=!0;const K=C*4;for(let h=0;h<_;h++){const U=d[h],k=o[h],G=b[h],W=D*L*4*h;for(let q=0;q<U.count;q++){const B=q*K;g===!0&&(s.fromBufferAttribute(U,q),P[W+B+0]=s.x,P[W+B+1]=s.y,P[W+B+2]=s.z,P[W+B+3]=0),N===!0&&(s.fromBufferAttribute(k,q),P[W+B+4]=s.x,P[W+B+5]=s.y,P[W+B+6]=s.z,P[W+B+7]=0),R===!0&&(s.fromBufferAttribute(G,q),P[W+B+8]=s.x,P[W+B+9]=s.y,P[W+B+10]=s.z,P[W+B+11]=G.itemSize===4?s.w:1)}}S={count:_,texture:y,size:new Je(D,L)},i.set(c,S),c.addEventListener("dispose",f)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)E.getUniforms().setValue(e,"morphTexture",u.morphTexture,t);else{let g=0;for(let R=0;R<m.length;R++)g+=m[R];const N=c.morphTargetsRelative?1:1-g;E.getUniforms().setValue(e,"morphTargetBaseInfluence",N),E.getUniforms().setValue(e,"morphTargetInfluences",m)}E.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),E.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:r}}function Nc(e,n,t,i){let s=new WeakMap;function r(E){const m=i.render.frame,x=E.geometry,_=n.get(E,x);if(s.get(_)!==m&&(n.update(_),s.set(_,m)),E.isInstancedMesh&&(E.hasEventListener("dispose",c)===!1&&E.addEventListener("dispose",c),s.get(E)!==m&&(t.update(E.instanceMatrix,e.ARRAY_BUFFER),E.instanceColor!==null&&t.update(E.instanceColor,e.ARRAY_BUFFER),s.set(E,m))),E.isSkinnedMesh){const S=E.skeleton;s.get(S)!==m&&(S.update(),s.set(S,m))}return _}function u(){s=new WeakMap}function c(E){const m=E.target;m.removeEventListener("dispose",c),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:r,dispose:u}}const Fc={[ar]:"LINEAR_TONE_MAPPING",[ir]:"REINHARD_TONE_MAPPING",[nr]:"CINEON_TONE_MAPPING",[tr]:"ACES_FILMIC_TONE_MAPPING",[er]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function Oc(e,n,t,i,s){const r=new wt(n,t,{type:e,depthBuffer:i,stencilBuffer:s}),u=new wt(n,t,{type:Ft,depthBuffer:!1,stencilBuffer:!1}),c=new _n;c.setAttribute("position",new Ti([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ti([0,2,0,0,2,0],2));const E=new br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ot(c,E),x=new Ba(-1,1,1,-1,0,1);let _=null,S=null,g=!1,N,R=null,d=[],o=!1;this.setSize=function(b,C){r.setSize(b,C),u.setSize(b,C);for(let D=0;D<d.length;D++){const L=d[D];L.setSize&&L.setSize(b,C)}},this.setEffects=function(b){d=b,o=d.length>0&&d[0].isRenderPass===!0;const C=r.width,D=r.height;for(let L=0;L<d.length;L++){const P=d[L];P.setSize&&P.setSize(C,D)}},this.begin=function(b,C){if(g||b.toneMapping===Pt&&d.length===0)return!1;if(R=C,C!==null){const D=C.width,L=C.height;(r.width!==D||r.height!==L)&&this.setSize(D,L)}return o===!1&&b.setRenderTarget(r),N=b.toneMapping,b.toneMapping=Pt,!0},this.hasRenderPass=function(){return o},this.end=function(b,C){b.toneMapping=N,g=!0;let D=r,L=u;for(let P=0;P<d.length;P++){const y=d[P];if(y.enabled!==!1&&(y.render(b,L,D,C),y.needsSwap!==!1)){const K=D;D=L,L=K}}if(_!==b.outputColorSpace||S!==b.toneMapping){_=b.outputColorSpace,S=b.toneMapping,E.defines={},rt.getTransfer(_)===je&&(E.defines.SRGB_TRANSFER="");const P=Fc[S];P&&(E.defines[P]=""),E.needsUpdate=!0}E.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(R),b.render(m,x),R=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),u.dispose(),c.dispose(),E.dispose()}}const sr=new Uo,si=new Cn(1,1),lr=new Za,cr=new Ro,fr=new bo,ga=[],va=[],Sa=new Float32Array(16),Ea=new Float32Array(9),xa=new Float32Array(4);function tn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let r=ga[s];if(r===void 0&&(r=new Float32Array(s),ga[s]=r),n!==0){i.toArray(r,0);for(let u=1,c=0;u!==n;++u)c+=t,e[u].toArray(r,c)}return r}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ft(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function In(e,n){let t=va[n];t===void 0&&(t=new Int32Array(n),va[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Bc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Gc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),ft(t,n)}}function Hc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),ft(t,n)}}function Vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),ft(t,n)}}function kc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;xa.set(i),e.uniformMatrix2fv(this.addr,!1,xa),ft(t,i)}}function zc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;Ea.set(i),e.uniformMatrix3fv(this.addr,!1,Ea),ft(t,i)}}function Wc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;Sa.set(i),e.uniformMatrix4fv(this.addr,!1,Sa),ft(t,i)}}function Xc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Yc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),ft(t,n)}}function Kc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),ft(t,n)}}function qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),ft(t,n)}}function Zc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function $c(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),ft(t,n)}}function jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),ft(t,n)}}function Qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),ft(t,n)}}function Jc(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(si.compareFunction=t.isReversedDepthBuffer()?ci:fi,r=si):r=sr,t.setTexture2D(n||r,s)}function ef(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||cr,s)}function tf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(n||fr,s)}function nf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||lr,s)}function af(e){switch(e){case 5126:return Bc;case 35664:return Gc;case 35665:return Hc;case 35666:return Vc;case 35674:return kc;case 35675:return zc;case 35676:return Wc;case 5124:case 35670:return Xc;case 35667:case 35671:return Yc;case 35668:case 35672:return Kc;case 35669:case 35673:return qc;case 5125:return Zc;case 36294:return $c;case 36295:return jc;case 36296:return Qc;case 35678:case 36198:case 36298:case 36306:case 35682:return Jc;case 35679:case 36299:case 36307:return ef;case 35680:case 36300:case 36308:case 36293:return tf;case 36289:case 36303:case 36311:case 36292:return nf}}function rf(e,n){e.uniform1fv(this.addr,n)}function of(e,n){const t=tn(n,this.size,2);e.uniform2fv(this.addr,t)}function sf(e,n){const t=tn(n,this.size,3);e.uniform3fv(this.addr,t)}function lf(e,n){const t=tn(n,this.size,4);e.uniform4fv(this.addr,t)}function cf(e,n){const t=tn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function ff(e,n){const t=tn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function df(e,n){const t=tn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function uf(e,n){e.uniform1iv(this.addr,n)}function pf(e,n){e.uniform2iv(this.addr,n)}function hf(e,n){e.uniform3iv(this.addr,n)}function mf(e,n){e.uniform4iv(this.addr,n)}function _f(e,n){e.uniform1uiv(this.addr,n)}function gf(e,n){e.uniform2uiv(this.addr,n)}function vf(e,n){e.uniform3uiv(this.addr,n)}function Sf(e,n){e.uniform4uiv(this.addr,n)}function Ef(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));let u;this.type===e.SAMPLER_2D_SHADOW?u=si:u=sr;for(let c=0;c!==s;++c)t.setTexture2D(n[c]||u,r[c])}function xf(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let u=0;u!==s;++u)t.setTexture3D(n[u]||cr,r[u])}function Mf(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let u=0;u!==s;++u)t.setTextureCube(n[u]||fr,r[u])}function Tf(e,n,t){const i=this.cache,s=n.length,r=In(t,s);ct(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let u=0;u!==s;++u)t.setTexture2DArray(n[u]||lr,r[u])}function Af(e){switch(e){case 5126:return rf;case 35664:return of;case 35665:return sf;case 35666:return lf;case 35674:return cf;case 35675:return ff;case 35676:return df;case 5124:case 35670:return uf;case 35667:case 35671:return pf;case 35668:case 35672:return hf;case 35669:case 35673:return mf;case 5125:return _f;case 36294:return gf;case 36295:return vf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return Tf}}class bf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=af(t.type)}}class Rf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Af(t.type)}}class Cf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let r=0,u=s.length;r!==u;++r){const c=s[r];c.setValue(n,t[c.id],i)}}}const Kn=/(\w+)(\])?(\[|\.)?/g;function Ma(e,n){e.seq.push(n),e.map[n.id]=n}function Pf(e,n,t){const i=e.name,s=i.length;for(Kn.lastIndex=0;;){const r=Kn.exec(i),u=Kn.lastIndex;let c=r[1];const E=r[2]==="]",m=r[3];if(E&&(c=c|0),m===void 0||m==="["&&u+2===s){Ma(t,m===void 0?new bf(c,e,n):new Rf(c,e,n));break}else{let _=t.map[c];_===void 0&&(_=new Cf(c),Ma(t,_)),t=_}}}class Rn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){const c=n.getActiveUniform(t,u),E=n.getUniformLocation(t,c.name);Pf(c,E,this)}const s=[],r=[];for(const u of this.seq)u.type===n.SAMPLER_2D_SHADOW||u.type===n.SAMPLER_CUBE_SHADOW||u.type===n.SAMPLER_2D_ARRAY_SHADOW?s.push(u):r.push(u);s.length>0&&(this.seq=s.concat(r))}setValue(n,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let r=0,u=t.length;r!==u;++r){const c=t[r],E=i[c.id];E.needsUpdate!==!1&&c.setValue(n,E.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,r=n.length;s!==r;++s){const u=n[s];u.id in t&&i.push(u)}return i}}function Ta(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Df=37297;let Lf=0;function Uf(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let u=s;u<r;u++){const c=u+1;i.push(`${c===n?">":" "} ${c}: ${t[u]}`)}return i.join(`
`)}const Aa=new Oe;function wf(e){rt._getMatrix(Aa,rt.workingColorSpace,e);const n=`mat3( ${Aa.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case rr:return[n,"LinearTransferOETF"];case je:return[n,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ba(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const u=/ERROR: 0:(\d+)/.exec(r);if(u){const c=parseInt(u[1]);return t.toUpperCase()+`

`+r+`

`+Uf(e.getShaderSource(n),c)}else return r}function If(e,n){const t=wf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const yf={[ar]:"Linear",[ir]:"Reinhard",[nr]:"Cineon",[tr]:"ACESFilmic",[er]:"AgX",[Ja]:"Neutral",[Qa]:"Custom"};function Nf(e,n){const t=yf[n];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xn=new Re;function Ff(){rt.getLuminanceCoefficients(xn);const e=xn.x.toFixed(4),n=xn.y.toFixed(4),t=xn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Of(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function Bf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Gf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(n,s),u=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[u]={type:r.type,location:e.getAttribLocation(n,u),locationSize:c}}return t}function fn(e){return e!==""}function Ra(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ca(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Hf=/^[ \t]*#include +<([\w\d./]+)>/gm;function li(e){return e.replace(Hf,kf)}const Vf=new Map;function kf(e,n){let t=De[n];if(t===void 0){const i=Vf.get(n);if(i!==void 0)t=De[i],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return li(t)}const zf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pa(e){return e.replace(zf,Wf)}function Wf(e,n,t,i){let s="";for(let r=parseInt(n);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Da(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Xf={[An]:"SHADOWMAP_TYPE_PCF",[cn]:"SHADOWMAP_TYPE_VSM"};function Yf(e){return Xf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kf={[mn]:"ENVMAP_TYPE_CUBE",[en]:"ENVMAP_TYPE_CUBE",[Un]:"ENVMAP_TYPE_CUBE_UV"};function qf(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Kf[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Zf={[en]:"ENVMAP_MODE_REFRACTION"};function $f(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Zf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jf={[Lo]:"ENVMAP_BLENDING_MULTIPLY",[Do]:"ENVMAP_BLENDING_MIX",[Po]:"ENVMAP_BLENDING_ADD"};function Qf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":jf[e.combine]||"ENVMAP_BLENDING_NONE"}function Jf(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ed(e,n,t,i){const s=e.getContext(),r=t.defines;let u=t.vertexShader,c=t.fragmentShader;const E=Yf(t),m=qf(t),x=$f(t),_=Qf(t),S=Jf(t),g=Of(t),N=Bf(r),R=s.createProgram();let d,o,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N].filter(fn).join(`
`),d.length>0&&(d+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N].filter(fn).join(`
`),o.length>0&&(o+=`
`)):(d=[Da(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+E:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),o=[Da(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,N,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMap?"#define "+_:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+E:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pt?"#define TONE_MAPPING":"",t.toneMapping!==Pt?De.tonemapping_pars_fragment:"",t.toneMapping!==Pt?Nf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,If("linearToOutputTexel",t.outputColorSpace),Ff(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),u=li(u),u=Ra(u,t),u=Ca(u,t),c=li(c),c=Ra(c,t),c=Ca(c,t),u=Pa(u),c=Pa(c),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,d=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,o=["#define varying in",t.glslVersion===la?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===la?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const C=b+d+u,D=b+o+c,L=Ta(s,s.VERTEX_SHADER,C),P=Ta(s,s.FRAGMENT_SHADER,D);s.attachShader(R,L),s.attachShader(R,P),t.index0AttributeName!==void 0?s.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(R,0,"position"),s.linkProgram(R);function y(U){if(e.debug.checkShaderErrors){const k=s.getProgramInfoLog(R)||"",G=s.getShaderInfoLog(L)||"",W=s.getShaderInfoLog(P)||"",q=k.trim(),B=G.trim(),V=W.trim();let Q=!0,xe=!0;if(s.getProgramParameter(R,s.LINK_STATUS)===!1)if(Q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,R,L,P);else{const ge=ba(s,L,"vertex"),Ee=ba(s,P,"fragment");Qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(R,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+q+`
`+ge+`
`+Ee)}else q!==""?Ke("WebGLProgram: Program Info Log:",q):(B===""||V==="")&&(xe=!1);xe&&(U.diagnostics={runnable:Q,programLog:q,vertexShader:{log:B,prefix:d},fragmentShader:{log:V,prefix:o}})}s.deleteShader(L),s.deleteShader(P),K=new Rn(s,R),f=Gf(s,R)}let K;this.getUniforms=function(){return K===void 0&&y(this),K};let f;this.getAttributes=function(){return f===void 0&&y(this),f};let h=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return h===!1&&(h=s.getProgramParameter(R,Df)),h},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lf++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=L,this.fragmentShader=P,this}let td=0;class nd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),u=this._getShaderCacheForMaterial(n);return u.has(s)===!1&&(u.add(s),s.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new id(n),t.set(n,i)),i}}class id{constructor(n){this.id=td++,this.code=n,this.usedTimes=0}}function ad(e,n,t,i,s,r,u){const c=new Ao,E=new nd,m=new Set,x=[],_=new Map,S=s.logarithmicDepthBuffer;let g=s.precision;const N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(f){return m.add(f),f===0?"uv":`uv${f}`}function d(f,h,U,k,G){const W=k.fog,q=G.geometry,B=f.isMeshStandardMaterial?k.environment:null,V=(f.isMeshStandardMaterial?t:n).get(f.envMap||B),Q=V&&V.mapping===Un?V.image.height:null,xe=N[f.type];f.precision!==null&&(g=s.getMaxPrecision(f.precision),g!==f.precision&&Ke("WebGLProgram.getParameters:",f.precision,"not supported, using",g,"instead."));const ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ee=ge!==void 0?ge.length:0;let Be=0;q.morphAttributes.position!==void 0&&(Be=1),q.morphAttributes.normal!==void 0&&(Be=2),q.morphAttributes.color!==void 0&&(Be=3);let Ie,at,tt,z;if(xe){const Ve=Rt[xe];Ie=Ve.vertexShader,at=Ve.fragmentShader}else Ie=f.vertexShader,at=f.fragmentShader,E.update(f),tt=E.getVertexShaderID(f),z=E.getFragmentShaderID(f);const Z=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Pe=G.isInstancedMesh===!0,pe=G.isBatchedMesh===!0,Ne=!!f.map,dt=!!f.matcap,ye=!!V,He=!!f.aoMap,Xe=!!f.lightMap,Le=!!f.bumpMap,ot=!!f.normalMap,v=!!f.displacementMap,st=!!f.emissiveMap,Ge=!!f.metalnessMap,qe=!!f.roughnessMap,me=f.anisotropy>0,p=f.clearcoat>0,a=f.dispersion>0,T=f.iridescence>0,H=f.sheen>0,Y=f.transmission>0,O=me&&!!f.anisotropyMap,ve=p&&!!f.clearcoatMap,te=p&&!!f.clearcoatNormalMap,he=p&&!!f.clearcoatRoughnessMap,be=T&&!!f.iridescenceMap,j=T&&!!f.iridescenceThicknessMap,ie=H&&!!f.sheenColorMap,ue=H&&!!f.sheenRoughnessMap,_e=!!f.specularMap,ne=!!f.specularColorMap,Ue=!!f.specularIntensityMap,M=Y&&!!f.transmissionMap,se=Y&&!!f.thicknessMap,J=!!f.gradientMap,le=!!f.alphaMap,$=f.alphaTest>0,X=!!f.alphaHash,ee=!!f.extensions;let Ce=Pt;f.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ce=e.toneMapping);const Ze={shaderID:xe,shaderType:f.type,shaderName:f.name,vertexShader:Ie,fragmentShader:at,defines:f.defines,customVertexShaderID:tt,customFragmentShaderID:z,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:g,batching:pe,batchingColor:pe&&G._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&G.instanceColor!==null,instancingMorph:Pe&&G.morphTexture!==null,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ln,alphaToCoverage:!!f.alphaToCoverage,map:Ne,matcap:dt,envMap:ye,envMapMode:ye&&V.mapping,envMapCubeUVHeight:Q,aoMap:He,lightMap:Xe,bumpMap:Le,normalMap:ot,displacementMap:v,emissiveMap:st,normalMapObjectSpace:ot&&f.normalMapType===So,normalMapTangentSpace:ot&&f.normalMapType===vo,metalnessMap:Ge,roughnessMap:qe,anisotropy:me,anisotropyMap:O,clearcoat:p,clearcoatMap:ve,clearcoatNormalMap:te,clearcoatRoughnessMap:he,dispersion:a,iridescence:T,iridescenceMap:be,iridescenceThicknessMap:j,sheen:H,sheenColorMap:ie,sheenRoughnessMap:ue,specularMap:_e,specularColorMap:ne,specularIntensityMap:Ue,transmission:Y,transmissionMap:M,thicknessMap:se,gradientMap:J,opaque:f.transparent===!1&&f.blending===bn&&f.alphaToCoverage===!1,alphaMap:le,alphaTest:$,alphaHash:X,combine:f.combine,mapUv:Ne&&R(f.map.channel),aoMapUv:He&&R(f.aoMap.channel),lightMapUv:Xe&&R(f.lightMap.channel),bumpMapUv:Le&&R(f.bumpMap.channel),normalMapUv:ot&&R(f.normalMap.channel),displacementMapUv:v&&R(f.displacementMap.channel),emissiveMapUv:st&&R(f.emissiveMap.channel),metalnessMapUv:Ge&&R(f.metalnessMap.channel),roughnessMapUv:qe&&R(f.roughnessMap.channel),anisotropyMapUv:O&&R(f.anisotropyMap.channel),clearcoatMapUv:ve&&R(f.clearcoatMap.channel),clearcoatNormalMapUv:te&&R(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&R(f.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&R(f.iridescenceMap.channel),iridescenceThicknessMapUv:j&&R(f.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&R(f.sheenColorMap.channel),sheenRoughnessMapUv:ue&&R(f.sheenRoughnessMap.channel),specularMapUv:_e&&R(f.specularMap.channel),specularColorMapUv:ne&&R(f.specularColorMap.channel),specularIntensityMapUv:Ue&&R(f.specularIntensityMap.channel),transmissionMapUv:M&&R(f.transmissionMap.channel),thicknessMapUv:se&&R(f.thicknessMap.channel),alphaMapUv:le&&R(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ot||me),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(Ne||le),fog:!!W,useFog:f.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:fe,skinning:G.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Be,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ne&&f.map.isVideoTexture===!0&&rt.getTransfer(f.map.colorSpace)===je,decodeVideoTextureEmissive:st&&f.emissiveMap.isVideoTexture===!0&&rt.getTransfer(f.emissiveMap.colorSpace)===je,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Lt,flipSided:f.side===Tt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ee&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&f.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ze.vertexUv1s=m.has(1),Ze.vertexUv2s=m.has(2),Ze.vertexUv3s=m.has(3),m.clear(),Ze}function o(f){const h=[];if(f.shaderID?h.push(f.shaderID):(h.push(f.customVertexShaderID),h.push(f.customFragmentShaderID)),f.defines!==void 0)for(const U in f.defines)h.push(U),h.push(f.defines[U]);return f.isRawShaderMaterial===!1&&(b(h,f),C(h,f),h.push(e.outputColorSpace)),h.push(f.customProgramCacheKey),h.join()}function b(f,h){f.push(h.precision),f.push(h.outputColorSpace),f.push(h.envMapMode),f.push(h.envMapCubeUVHeight),f.push(h.mapUv),f.push(h.alphaMapUv),f.push(h.lightMapUv),f.push(h.aoMapUv),f.push(h.bumpMapUv),f.push(h.normalMapUv),f.push(h.displacementMapUv),f.push(h.emissiveMapUv),f.push(h.metalnessMapUv),f.push(h.roughnessMapUv),f.push(h.anisotropyMapUv),f.push(h.clearcoatMapUv),f.push(h.clearcoatNormalMapUv),f.push(h.clearcoatRoughnessMapUv),f.push(h.iridescenceMapUv),f.push(h.iridescenceThicknessMapUv),f.push(h.sheenColorMapUv),f.push(h.sheenRoughnessMapUv),f.push(h.specularMapUv),f.push(h.specularColorMapUv),f.push(h.specularIntensityMapUv),f.push(h.transmissionMapUv),f.push(h.thicknessMapUv),f.push(h.combine),f.push(h.fogExp2),f.push(h.sizeAttenuation),f.push(h.morphTargetsCount),f.push(h.morphAttributeCount),f.push(h.numDirLights),f.push(h.numPointLights),f.push(h.numSpotLights),f.push(h.numSpotLightMaps),f.push(h.numHemiLights),f.push(h.numRectAreaLights),f.push(h.numDirLightShadows),f.push(h.numPointLightShadows),f.push(h.numSpotLightShadows),f.push(h.numSpotLightShadowsWithMaps),f.push(h.numLightProbes),f.push(h.shadowMapType),f.push(h.toneMapping),f.push(h.numClippingPlanes),f.push(h.numClipIntersection),f.push(h.depthPacking)}function C(f,h){c.disableAll(),h.instancing&&c.enable(0),h.instancingColor&&c.enable(1),h.instancingMorph&&c.enable(2),h.matcap&&c.enable(3),h.envMap&&c.enable(4),h.normalMapObjectSpace&&c.enable(5),h.normalMapTangentSpace&&c.enable(6),h.clearcoat&&c.enable(7),h.iridescence&&c.enable(8),h.alphaTest&&c.enable(9),h.vertexColors&&c.enable(10),h.vertexAlphas&&c.enable(11),h.vertexUv1s&&c.enable(12),h.vertexUv2s&&c.enable(13),h.vertexUv3s&&c.enable(14),h.vertexTangents&&c.enable(15),h.anisotropy&&c.enable(16),h.alphaHash&&c.enable(17),h.batching&&c.enable(18),h.dispersion&&c.enable(19),h.batchingColor&&c.enable(20),h.gradientMap&&c.enable(21),f.push(c.mask),c.disableAll(),h.fog&&c.enable(0),h.useFog&&c.enable(1),h.flatShading&&c.enable(2),h.logarithmicDepthBuffer&&c.enable(3),h.reversedDepthBuffer&&c.enable(4),h.skinning&&c.enable(5),h.morphTargets&&c.enable(6),h.morphNormals&&c.enable(7),h.morphColors&&c.enable(8),h.premultipliedAlpha&&c.enable(9),h.shadowMapEnabled&&c.enable(10),h.doubleSided&&c.enable(11),h.flipSided&&c.enable(12),h.useDepthPacking&&c.enable(13),h.dithering&&c.enable(14),h.transmission&&c.enable(15),h.sheen&&c.enable(16),h.opaque&&c.enable(17),h.pointsUvs&&c.enable(18),h.decodeVideoTexture&&c.enable(19),h.decodeVideoTextureEmissive&&c.enable(20),h.alphaToCoverage&&c.enable(21),f.push(c.mask)}function D(f){const h=N[f.type];let U;if(h){const k=Rt[h];U=go.clone(k.uniforms)}else U=f.uniforms;return U}function L(f,h){let U=_.get(h);return U!==void 0?++U.usedTimes:(U=new ed(e,h,f,r),x.push(U),_.set(h,U)),U}function P(f){if(--f.usedTimes===0){const h=x.indexOf(f);x[h]=x[x.length-1],x.pop(),_.delete(f.cacheKey),f.destroy()}}function y(f){E.remove(f)}function K(){E.dispose()}return{getParameters:d,getProgramCacheKey:o,getUniforms:D,acquireProgram:L,releaseProgram:P,releaseShaderCache:y,programs:x,dispose:K}}function rd(){let e=new WeakMap;function n(u){return e.has(u)}function t(u){let c=e.get(u);return c===void 0&&(c={},e.set(u,c)),c}function i(u){e.delete(u)}function s(u,c,E){e.get(u)[c]=E}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:r}}function od(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function La(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ua(){const e=[];let n=0;const t=[],i=[],s=[];function r(){n=0,t.length=0,i.length=0,s.length=0}function u(_,S,g,N,R,d){let o=e[n];return o===void 0?(o={id:_.id,object:_,geometry:S,material:g,groupOrder:N,renderOrder:_.renderOrder,z:R,group:d},e[n]=o):(o.id=_.id,o.object=_,o.geometry=S,o.material=g,o.groupOrder=N,o.renderOrder=_.renderOrder,o.z=R,o.group=d),n++,o}function c(_,S,g,N,R,d){const o=u(_,S,g,N,R,d);g.transmission>0?i.push(o):g.transparent===!0?s.push(o):t.push(o)}function E(_,S,g,N,R,d){const o=u(_,S,g,N,R,d);g.transmission>0?i.unshift(o):g.transparent===!0?s.unshift(o):t.unshift(o)}function m(_,S){t.length>1&&t.sort(_||od),i.length>1&&i.sort(S||La),s.length>1&&s.sort(S||La)}function x(){for(let _=n,S=e.length;_<S;_++){const g=e[_];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:E,finish:x,sort:m}}function sd(){let e=new WeakMap;function n(i,s){const r=e.get(i);let u;return r===void 0?(u=new Ua,e.set(i,[u])):s>=r.length?(u=new Ua,r.push(u)):u=r[s],u}function t(){e=new WeakMap}return{get:n,dispose:t}}function ld(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Re,color:new et};break;case"SpotLight":t={position:new Re,direction:new Re,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Re,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Re,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Re,halfWidth:new Re,halfHeight:new Re};break}return e[n.id]=t,t}}}function cd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let fd=0;function dd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function ud(e){const n=new ld,t=cd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)i.probe.push(new Re);const s=new Re,r=new Qt,u=new Qt;function c(m){let x=0,_=0,S=0;for(let f=0;f<9;f++)i.probe[f].set(0,0,0);let g=0,N=0,R=0,d=0,o=0,b=0,C=0,D=0,L=0,P=0,y=0;m.sort(dd);for(let f=0,h=m.length;f<h;f++){const U=m[f],k=U.color,G=U.intensity,W=U.distance;let q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===hn?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)x+=k.r*G,_+=k.g*G,S+=k.b*G;else if(U.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(U.sh.coefficients[B],G);y++}else if(U.isDirectionalLight){const B=n.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const V=U.shadow,Q=t.get(U);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=U.shadow.matrix,b++}i.directional[g]=B,g++}else if(U.isSpotLight){const B=n.get(U);B.position.setFromMatrixPosition(U.matrixWorld),B.color.copy(k).multiplyScalar(G),B.distance=W,B.coneCos=Math.cos(U.angle),B.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),B.decay=U.decay,i.spot[R]=B;const V=U.shadow;if(U.map&&(i.spotLightMap[L]=U.map,L++,V.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[R]=V.matrix,U.castShadow){const Q=t.get(U);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.spotShadow[R]=Q,i.spotShadowMap[R]=q,D++}R++}else if(U.isRectAreaLight){const B=n.get(U);B.color.copy(k).multiplyScalar(G),B.halfWidth.set(U.width*.5,0,0),B.halfHeight.set(0,U.height*.5,0),i.rectArea[d]=B,d++}else if(U.isPointLight){const B=n.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),B.distance=U.distance,B.decay=U.decay,U.castShadow){const V=U.shadow,Q=t.get(U);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,i.pointShadow[N]=Q,i.pointShadowMap[N]=q,i.pointShadowMatrix[N]=U.shadow.matrix,C++}i.point[N]=B,N++}else if(U.isHemisphereLight){const B=n.get(U);B.skyColor.copy(U.color).multiplyScalar(G),B.groundColor.copy(U.groundColor).multiplyScalar(G),i.hemi[o]=B,o++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=x,i.ambient[1]=_,i.ambient[2]=S;const K=i.hash;(K.directionalLength!==g||K.pointLength!==N||K.spotLength!==R||K.rectAreaLength!==d||K.hemiLength!==o||K.numDirectionalShadows!==b||K.numPointShadows!==C||K.numSpotShadows!==D||K.numSpotMaps!==L||K.numLightProbes!==y)&&(i.directional.length=g,i.spot.length=R,i.rectArea.length=d,i.point.length=N,i.hemi.length=o,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=D,i.spotShadowMap.length=D,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=D+L-P,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=y,K.directionalLength=g,K.pointLength=N,K.spotLength=R,K.rectAreaLength=d,K.hemiLength=o,K.numDirectionalShadows=b,K.numPointShadows=C,K.numSpotShadows=D,K.numSpotMaps=L,K.numLightProbes=y,i.version=fd++)}function E(m,x){let _=0,S=0,g=0,N=0,R=0;const d=x.matrixWorldInverse;for(let o=0,b=m.length;o<b;o++){const C=m[o];if(C.isDirectionalLight){const D=i.directional[_];D.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(d),_++}else if(C.isSpotLight){const D=i.spot[g];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(d),D.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(d),g++}else if(C.isRectAreaLight){const D=i.rectArea[N];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(d),u.identity(),r.copy(C.matrixWorld),r.premultiply(d),u.extractRotation(r),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),D.halfWidth.applyMatrix4(u),D.halfHeight.applyMatrix4(u),N++}else if(C.isPointLight){const D=i.point[S];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(d),S++}else if(C.isHemisphereLight){const D=i.hemi[R];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(d),R++}}}return{setup:c,setupView:E,state:i}}function wa(e){const n=new ud(e),t=[],i=[];function s(x){m.camera=x,t.length=0,i.length=0}function r(x){t.push(x)}function u(x){i.push(x)}function c(){n.setup(t)}function E(x){n.setupView(t,x)}const m={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:s,state:m,setupLights:c,setupLightsView:E,pushLight:r,pushShadow:u}}function pd(e){let n=new WeakMap;function t(s,r=0){const u=n.get(s);let c;return u===void 0?(c=new wa(e),n.set(s,[c])):r>=u.length?(c=new wa(e),u.push(c)):c=u[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const hd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,md=`uniform sampler2D shadow_pass;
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
}`,_d=[new Re(1,0,0),new Re(-1,0,0),new Re(0,1,0),new Re(0,-1,0),new Re(0,0,1),new Re(0,0,-1)],gd=[new Re(0,-1,0),new Re(0,-1,0),new Re(0,0,1),new Re(0,0,-1),new Re(0,-1,0),new Re(0,-1,0)],Ia=new Qt,on=new Re,qn=new Re;function vd(e,n,t){let i=new Oa;const s=new Je,r=new Je,u=new gt,c=new no,E=new io,m={},x=t.maxTextureSize,_={[un]:Tt,[Tt]:un,[Lt]:Lt},S=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:hd,fragmentShader:md}),g=S.clone();g.defines.HORIZONTAL_PASS=1;const N=new _n;N.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ot(N,S),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=An;let o=this.type;this.render=function(P,y,K){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;P.type===ao&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),P.type=An);const f=e.getRenderTarget(),h=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),k=e.state;k.setBlending(Nt),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=o!==this.type;G&&y.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(q=>q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,q=P.length;W<q;W++){const B=P[W],V=B.shadow;if(V===void 0){Ke("WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>x||s.y>x)&&(s.x>x&&(r.x=Math.floor(x/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>x&&(r.y=Math.floor(x/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===cn){if(B.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new wt(s.x,s.y,{format:hn,type:Ft,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),V.map.texture.name=B.name+".shadowMap",V.map.depthTexture=new Cn(s.x,s.y,It),V.map.depthTexture.name=B.name+".shadowMapDepth",V.map.depthTexture.format=Jt,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt}else{B.isPointLight?(V.map=new Ha(s.x),V.map.depthTexture=new ro(s.x,Xt)):(V.map=new wt(s.x,s.y),V.map.depthTexture=new Cn(s.x,s.y,Xt)),V.map.depthTexture.name=B.name+".shadowMap",V.map.depthTexture.format=Jt;const ge=e.state.buffers.depth.getReversed();this.type===An?(V.map.depthTexture.compareFunction=ge?ci:fi,V.map.depthTexture.minFilter=Mt,V.map.depthTexture.magFilter=Mt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt)}V.camera.updateProjectionMatrix()}const xe=V.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<xe;ge++){if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,ge),e.clear();else{ge===0&&(e.setRenderTarget(V.map),e.clear());const Ee=V.getViewport(ge);u.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),k.viewport(u)}if(B.isPointLight){const Ee=V.camera,Be=V.matrix,Ie=B.distance||Ee.far;Ie!==Ee.far&&(Ee.far=Ie,Ee.updateProjectionMatrix()),on.setFromMatrixPosition(B.matrixWorld),Ee.position.copy(on),qn.copy(Ee.position),qn.add(_d[ge]),Ee.up.copy(gd[ge]),Ee.lookAt(qn),Ee.updateMatrixWorld(),Be.makeTranslation(-on.x,-on.y,-on.z),Ia.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ia,Ee.coordinateSystem,Ee.reversedDepth)}else V.updateMatrices(B);i=V.getFrustum(),D(y,K,V.camera,B,this.type)}V.isPointLightShadow!==!0&&this.type===cn&&b(V,K),V.needsUpdate=!1}o=this.type,d.needsUpdate=!1,e.setRenderTarget(f,h,U)};function b(P,y){const K=n.update(R);S.defines.VSM_SAMPLES!==P.blurSamples&&(S.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,S.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new wt(s.x,s.y,{format:hn,type:Ft})),S.uniforms.shadow_pass.value=P.map.depthTexture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(y,null,K,S,R,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(y,null,K,g,R,null)}function C(P,y,K,f){let h=null;const U=K.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(U!==void 0)h=U;else if(h=K.isPointLight===!0?E:c,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const k=h.uuid,G=y.uuid;let W=m[k];W===void 0&&(W={},m[k]=W);let q=W[G];q===void 0&&(q=h.clone(),W[G]=q,y.addEventListener("dispose",L)),h=q}if(h.visible=y.visible,h.wireframe=y.wireframe,f===cn?h.side=y.shadowSide!==null?y.shadowSide:y.side:h.side=y.shadowSide!==null?y.shadowSide:_[y.side],h.alphaMap=y.alphaMap,h.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,h.map=y.map,h.clipShadows=y.clipShadows,h.clippingPlanes=y.clippingPlanes,h.clipIntersection=y.clipIntersection,h.displacementMap=y.displacementMap,h.displacementScale=y.displacementScale,h.displacementBias=y.displacementBias,h.wireframeLinewidth=y.wireframeLinewidth,h.linewidth=y.linewidth,K.isPointLight===!0&&h.isMeshDistanceMaterial===!0){const k=e.properties.get(h);k.light=K}return h}function D(P,y,K,f,h){if(P.visible===!1)return;if(P.layers.test(y.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&h===cn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld);const G=n.update(P),W=P.material;if(Array.isArray(W)){const q=G.groups;for(let B=0,V=q.length;B<V;B++){const Q=q[B],xe=W[Q.materialIndex];if(xe&&xe.visible){const ge=C(P,xe,f,h);P.onBeforeShadow(e,P,y,K,G,ge,Q),e.renderBufferDirect(K,null,G,ge,P,Q),P.onAfterShadow(e,P,y,K,G,ge,Q)}}}else if(W.visible){const q=C(P,W,f,h);P.onBeforeShadow(e,P,y,K,G,q,null),e.renderBufferDirect(K,null,G,q,P,null),P.onAfterShadow(e,P,y,K,G,q,null)}}const k=P.children;for(let G=0,W=k.length;G<W;G++)D(k[G],y,K,f,h)}function L(P){P.target.removeEventListener("dispose",L);for(const K in m){const f=m[K],h=P.target.uuid;h in f&&(f[h].dispose(),delete f[h])}}}const Sd={[ai]:ii,[ni]:Jn,[ti]:Qn,[Pn]:ei,[ii]:ai,[Jn]:ni,[Qn]:ti,[ei]:Pn};function Ed(e,n){function t(){let M=!1;const se=new gt;let J=null;const le=new gt(0,0,0,0);return{setMask:function($){J!==$&&!M&&(e.colorMask($,$,$,$),J=$)},setLocked:function($){M=$},setClear:function($,X,ee,Ce,Ze){Ze===!0&&($*=Ce,X*=Ce,ee*=Ce),se.set($,X,ee,Ce),le.equals(se)===!1&&(e.clearColor($,X,ee,Ce),le.copy(se))},reset:function(){M=!1,J=null,le.set(-1,0,0,0)}}}function i(){let M=!1,se=!1,J=null,le=null,$=null;return{setReversed:function(X){if(se!==X){const ee=n.get("EXT_clip_control");X?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),se=X;const Ce=$;$=null,this.setClear(Ce)}},getReversed:function(){return se},setTest:function(X){X?Z(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(X){J!==X&&!M&&(e.depthMask(X),J=X)},setFunc:function(X){if(se&&(X=Sd[X]),le!==X){switch(X){case ai:e.depthFunc(e.NEVER);break;case ii:e.depthFunc(e.ALWAYS);break;case ni:e.depthFunc(e.LESS);break;case Pn:e.depthFunc(e.LEQUAL);break;case ti:e.depthFunc(e.EQUAL);break;case ei:e.depthFunc(e.GEQUAL);break;case Jn:e.depthFunc(e.GREATER);break;case Qn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=X}},setLocked:function(X){M=X},setClear:function(X){$!==X&&(se&&(X=1-X),e.clearDepth(X),$=X)},reset:function(){M=!1,J=null,le=null,$=null,se=!1}}}function s(){let M=!1,se=null,J=null,le=null,$=null,X=null,ee=null,Ce=null,Ze=null;return{setTest:function(Ve){M||(Ve?Z(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!M&&(e.stencilMask(Ve),se=Ve)},setFunc:function(Ve,At,Dt){(J!==Ve||le!==At||$!==Dt)&&(e.stencilFunc(Ve,At,Dt),J=Ve,le=At,$=Dt)},setOp:function(Ve,At,Dt){(X!==Ve||ee!==At||Ce!==Dt)&&(e.stencilOp(Ve,At,Dt),X=Ve,ee=At,Ce=Dt)},setLocked:function(Ve){M=Ve},setClear:function(Ve){Ze!==Ve&&(e.clearStencil(Ve),Ze=Ve)},reset:function(){M=!1,se=null,J=null,le=null,$=null,X=null,ee=null,Ce=null,Ze=null}}}const r=new t,u=new i,c=new s,E=new WeakMap,m=new WeakMap;let x={},_={},S=new WeakMap,g=[],N=null,R=!1,d=null,o=null,b=null,C=null,D=null,L=null,P=null,y=new et(0,0,0),K=0,f=!1,h=null,U=null,k=null,G=null,W=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,V=0;const Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Q)[1]),B=V>=1):Q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),B=V>=2);let xe=null,ge={};const Ee=e.getParameter(e.SCISSOR_BOX),Be=e.getParameter(e.VIEWPORT),Ie=new gt().fromArray(Ee),at=new gt().fromArray(Be);function tt(M,se,J,le){const $=new Uint8Array(4),X=e.createTexture();e.bindTexture(M,X),e.texParameteri(M,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ee=0;ee<J;ee++)M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,$):e.texImage2D(se+ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,$);return X}const z={};z[e.TEXTURE_2D]=tt(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),u.setClear(1),c.setClear(0),Z(e.DEPTH_TEST),u.setFunc(Pn),Le(!1),ot(na),Z(e.CULL_FACE),He(Nt);function Z(M){x[M]!==!0&&(e.enable(M),x[M]=!0)}function fe(M){x[M]!==!1&&(e.disable(M),x[M]=!1)}function Pe(M,se){return _[M]!==se?(e.bindFramebuffer(M,se),_[M]=se,M===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=se),M===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=se),!0):!1}function pe(M,se){let J=g,le=!1;if(M){J=S.get(se),J===void 0&&(J=[],S.set(se,J));const $=M.textures;if(J.length!==$.length||J[0]!==e.COLOR_ATTACHMENT0){for(let X=0,ee=$.length;X<ee;X++)J[X]=e.COLOR_ATTACHMENT0+X;J.length=$.length,le=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,le=!0);le&&e.drawBuffers(J)}function Ne(M){return N!==M?(e.useProgram(M),N=M,!0):!1}const dt={[an]:e.FUNC_ADD,[Ur]:e.FUNC_SUBTRACT,[Lr]:e.FUNC_REVERSE_SUBTRACT};dt[wo]=e.MIN,dt[Io]=e.MAX;const ye={[Yr]:e.ZERO,[Xr]:e.ONE,[Wr]:e.SRC_COLOR,[zr]:e.SRC_ALPHA,[kr]:e.SRC_ALPHA_SATURATE,[Vr]:e.DST_COLOR,[Hr]:e.DST_ALPHA,[Gr]:e.ONE_MINUS_SRC_COLOR,[Br]:e.ONE_MINUS_SRC_ALPHA,[Or]:e.ONE_MINUS_DST_COLOR,[Fr]:e.ONE_MINUS_DST_ALPHA,[Nr]:e.CONSTANT_COLOR,[yr]:e.ONE_MINUS_CONSTANT_COLOR,[Ir]:e.CONSTANT_ALPHA,[wr]:e.ONE_MINUS_CONSTANT_ALPHA};function He(M,se,J,le,$,X,ee,Ce,Ze,Ve){if(M===Nt){R===!0&&(fe(e.BLEND),R=!1);return}if(R===!1&&(Z(e.BLEND),R=!0),M!==_o){if(M!==d||Ve!==f){if((o!==an||D!==an)&&(e.blendEquation(e.FUNC_ADD),o=an,D=an),Ve)switch(M){case bn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ra:e.blendFunc(e.ONE,e.ONE);break;case aa:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ia:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",M);break}else switch(M){case bn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ra:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case aa:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ia:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",M);break}b=null,C=null,L=null,P=null,y.set(0,0,0),K=0,d=M,f=Ve}return}$=$||se,X=X||J,ee=ee||le,(se!==o||$!==D)&&(e.blendEquationSeparate(dt[se],dt[$]),o=se,D=$),(J!==b||le!==C||X!==L||ee!==P)&&(e.blendFuncSeparate(ye[J],ye[le],ye[X],ye[ee]),b=J,C=le,L=X,P=ee),(Ce.equals(y)===!1||Ze!==K)&&(e.blendColor(Ce.r,Ce.g,Ce.b,Ze),y.copy(Ce),K=Ze),d=M,f=!1}function Xe(M,se){M.side===Lt?fe(e.CULL_FACE):Z(e.CULL_FACE);let J=M.side===Tt;se&&(J=!J),Le(J),M.blending===bn&&M.transparent===!1?He(Nt):He(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),u.setFunc(M.depthFunc),u.setTest(M.depthTest),u.setMask(M.depthWrite),r.setMask(M.colorWrite);const le=M.stencilWrite;c.setTest(le),le&&(c.setMask(M.stencilWriteMask),c.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),c.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),st(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Le(M){h!==M&&(M?e.frontFace(e.CW):e.frontFace(e.CCW),h=M)}function ot(M){M!==ho?(Z(e.CULL_FACE),M!==U&&(M===na?e.cullFace(e.BACK):M===mo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),U=M}function v(M){M!==k&&(B&&e.lineWidth(M),k=M)}function st(M,se,J){M?(Z(e.POLYGON_OFFSET_FILL),(G!==se||W!==J)&&(e.polygonOffset(se,J),G=se,W=J)):fe(e.POLYGON_OFFSET_FILL)}function Ge(M){M?Z(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function qe(M){M===void 0&&(M=e.TEXTURE0+q-1),xe!==M&&(e.activeTexture(M),xe=M)}function me(M,se,J){J===void 0&&(xe===null?J=e.TEXTURE0+q-1:J=xe);let le=ge[J];le===void 0&&(le={type:void 0,texture:void 0},ge[J]=le),(le.type!==M||le.texture!==se)&&(xe!==J&&(e.activeTexture(J),xe=J),e.bindTexture(M,se||z[M]),le.type=M,le.texture=se)}function p(){const M=ge[xe];M!==void 0&&M.type!==void 0&&(e.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function a(){try{e.compressedTexImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function T(){try{e.compressedTexImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function H(){try{e.texSubImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function Y(){try{e.texSubImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function O(){try{e.compressedTexSubImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function te(){try{e.texStorage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function he(){try{e.texStorage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function be(){try{e.texImage2D(...arguments)}catch(M){Qe("WebGLState:",M)}}function j(){try{e.texImage3D(...arguments)}catch(M){Qe("WebGLState:",M)}}function ie(M){Ie.equals(M)===!1&&(e.scissor(M.x,M.y,M.z,M.w),Ie.copy(M))}function ue(M){at.equals(M)===!1&&(e.viewport(M.x,M.y,M.z,M.w),at.copy(M))}function _e(M,se){let J=m.get(se);J===void 0&&(J=new WeakMap,m.set(se,J));let le=J.get(M);le===void 0&&(le=e.getUniformBlockIndex(se,M.name),J.set(M,le))}function ne(M,se){const le=m.get(se).get(M);E.get(se)!==le&&(e.uniformBlockBinding(se,le,M.__bindingPointIndex),E.set(se,le))}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),x={},xe=null,ge={},_={},S=new WeakMap,g=[],N=null,R=!1,d=null,o=null,b=null,C=null,D=null,L=null,P=null,y=new et(0,0,0),K=0,f=!1,h=null,U=null,k=null,G=null,W=null,Ie.set(0,0,e.canvas.width,e.canvas.height),at.set(0,0,e.canvas.width,e.canvas.height),r.reset(),u.reset(),c.reset()}return{buffers:{color:r,depth:u,stencil:c},enable:Z,disable:fe,bindFramebuffer:Pe,drawBuffers:pe,useProgram:Ne,setBlending:He,setMaterial:Xe,setFlipSided:Le,setCullFace:ot,setLineWidth:v,setPolygonOffset:st,setScissorTest:Ge,activeTexture:qe,bindTexture:me,unbindTexture:p,compressedTexImage2D:a,compressedTexImage3D:T,texImage2D:be,texImage3D:j,updateUBOMapping:_e,uniformBlockBinding:ne,texStorage2D:te,texStorage3D:he,texSubImage2D:H,texSubImage3D:Y,compressedTexSubImage2D:O,compressedTexSubImage3D:ve,scissor:ie,viewport:ue,reset:Ue}}function xd(e,n,t,i,s,r,u){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,E=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Je,x=new WeakMap;let _;const S=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(p,a){return g?new OffscreenCanvas(p,a):Co("canvas")}function R(p,a,T){let H=1;const Y=me(p);if((Y.width>T||Y.height>T)&&(H=T/Math.max(Y.width,Y.height)),H<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){const O=Math.floor(H*Y.width),ve=Math.floor(H*Y.height);_===void 0&&(_=N(O,ve));const te=a?N(O,ve):_;return te.width=O,te.height=ve,te.getContext("2d").drawImage(p,0,0,O,ve),Ke("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+O+"x"+ve+")."),te}else return"data"in p&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),p;return p}function d(p){return p.generateMipmaps}function o(p){e.generateMipmap(p)}function b(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(p,a,T,H,Y=!1){if(p!==null){if(e[p]!==void 0)return e[p];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let O=a;if(a===e.RED&&(T===e.FLOAT&&(O=e.R32F),T===e.HALF_FLOAT&&(O=e.R16F),T===e.UNSIGNED_BYTE&&(O=e.R8)),a===e.RED_INTEGER&&(T===e.UNSIGNED_BYTE&&(O=e.R8UI),T===e.UNSIGNED_SHORT&&(O=e.R16UI),T===e.UNSIGNED_INT&&(O=e.R32UI),T===e.BYTE&&(O=e.R8I),T===e.SHORT&&(O=e.R16I),T===e.INT&&(O=e.R32I)),a===e.RG&&(T===e.FLOAT&&(O=e.RG32F),T===e.HALF_FLOAT&&(O=e.RG16F),T===e.UNSIGNED_BYTE&&(O=e.RG8)),a===e.RG_INTEGER&&(T===e.UNSIGNED_BYTE&&(O=e.RG8UI),T===e.UNSIGNED_SHORT&&(O=e.RG16UI),T===e.UNSIGNED_INT&&(O=e.RG32UI),T===e.BYTE&&(O=e.RG8I),T===e.SHORT&&(O=e.RG16I),T===e.INT&&(O=e.RG32I)),a===e.RGB_INTEGER&&(T===e.UNSIGNED_BYTE&&(O=e.RGB8UI),T===e.UNSIGNED_SHORT&&(O=e.RGB16UI),T===e.UNSIGNED_INT&&(O=e.RGB32UI),T===e.BYTE&&(O=e.RGB8I),T===e.SHORT&&(O=e.RGB16I),T===e.INT&&(O=e.RGB32I)),a===e.RGBA_INTEGER&&(T===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),T===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),T===e.UNSIGNED_INT&&(O=e.RGBA32UI),T===e.BYTE&&(O=e.RGBA8I),T===e.SHORT&&(O=e.RGBA16I),T===e.INT&&(O=e.RGBA32I)),a===e.RGB&&(T===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),T===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),a===e.RGBA){const ve=Y?rr:rt.getTransfer(H);T===e.FLOAT&&(O=e.RGBA32F),T===e.HALF_FLOAT&&(O=e.RGBA16F),T===e.UNSIGNED_BYTE&&(O=ve===je?e.SRGB8_ALPHA8:e.RGBA8),T===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),T===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&n.get("EXT_color_buffer_float"),O}function D(p,a){let T;return p?a===null||a===Xt||a===pn?T=e.DEPTH24_STENCIL8:a===It?T=e.DEPTH32F_STENCIL8:a===Dn&&(T=e.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===Xt||a===pn?T=e.DEPTH_COMPONENT24:a===It?T=e.DEPTH_COMPONENT32F:a===Dn&&(T=e.DEPTH_COMPONENT16),T}function L(p,a){return d(p)===!0||p.isFramebufferTexture&&p.minFilter!==Wt&&p.minFilter!==Mt?Math.log2(Math.max(a.width,a.height))+1:p.mipmaps!==void 0&&p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?a.mipmaps.length:1}function P(p){const a=p.target;a.removeEventListener("dispose",P),K(a),a.isVideoTexture&&x.delete(a)}function y(p){const a=p.target;a.removeEventListener("dispose",y),h(a)}function K(p){const a=i.get(p);if(a.__webglInit===void 0)return;const T=p.source,H=S.get(T);if(H){const Y=H[a.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&f(p),Object.keys(H).length===0&&S.delete(T)}i.remove(p)}function f(p){const a=i.get(p);e.deleteTexture(a.__webglTexture);const T=p.source,H=S.get(T);delete H[a.__cacheKey],u.memory.textures--}function h(p){const a=i.get(p);if(p.depthTexture&&(p.depthTexture.dispose(),i.remove(p.depthTexture)),p.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(a.__webglFramebuffer[H]))for(let Y=0;Y<a.__webglFramebuffer[H].length;Y++)e.deleteFramebuffer(a.__webglFramebuffer[H][Y]);else e.deleteFramebuffer(a.__webglFramebuffer[H]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[H])}else{if(Array.isArray(a.__webglFramebuffer))for(let H=0;H<a.__webglFramebuffer.length;H++)e.deleteFramebuffer(a.__webglFramebuffer[H]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let H=0;H<a.__webglColorRenderbuffer.length;H++)a.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[H]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const T=p.textures;for(let H=0,Y=T.length;H<Y;H++){const O=i.get(T[H]);O.__webglTexture&&(e.deleteTexture(O.__webglTexture),u.memory.textures--),i.remove(T[H])}i.remove(p)}let U=0;function k(){U=0}function G(){const p=U;return p>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+p+" texture units while this GPU supports only "+s.maxTextures),U+=1,p}function W(p){const a=[];return a.push(p.wrapS),a.push(p.wrapT),a.push(p.wrapR||0),a.push(p.magFilter),a.push(p.minFilter),a.push(p.anisotropy),a.push(p.internalFormat),a.push(p.format),a.push(p.type),a.push(p.generateMipmaps),a.push(p.premultiplyAlpha),a.push(p.flipY),a.push(p.unpackAlignment),a.push(p.colorSpace),a.join()}function q(p,a){const T=i.get(p);if(p.isVideoTexture&&Ge(p),p.isRenderTargetTexture===!1&&p.isExternalTexture!==!0&&p.version>0&&T.__version!==p.version){const H=p.image;if(H===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{z(T,p,a);return}}else p.isExternalTexture&&(T.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,T.__webglTexture,e.TEXTURE0+a)}function B(p,a){const T=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&T.__version!==p.version){z(T,p,a);return}else p.isExternalTexture&&(T.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,T.__webglTexture,e.TEXTURE0+a)}function V(p,a){const T=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&T.__version!==p.version){z(T,p,a);return}t.bindTexture(e.TEXTURE_3D,T.__webglTexture,e.TEXTURE0+a)}function Q(p,a){const T=i.get(p);if(p.isCubeDepthTexture!==!0&&p.version>0&&T.__version!==p.version){Z(T,p,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+a)}const xe={[qr]:e.REPEAT,[jn]:e.CLAMP_TO_EDGE,[Kr]:e.MIRRORED_REPEAT},ge={[Wt]:e.NEAREST,[Zr]:e.NEAREST_MIPMAP_NEAREST,[Sn]:e.NEAREST_MIPMAP_LINEAR,[Mt]:e.LINEAR,[Bn]:e.LINEAR_MIPMAP_NEAREST,[ln]:e.LINEAR_MIPMAP_LINEAR},Ee={[to]:e.NEVER,[eo]:e.ALWAYS,[Jr]:e.LESS,[fi]:e.LEQUAL,[Qr]:e.EQUAL,[ci]:e.GEQUAL,[jr]:e.GREATER,[$r]:e.NOTEQUAL};function Be(p,a){if(a.type===It&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===Mt||a.magFilter===Bn||a.magFilter===Sn||a.magFilter===ln||a.minFilter===Mt||a.minFilter===Bn||a.minFilter===Sn||a.minFilter===ln)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,xe[a.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,xe[a.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,xe[a.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,ge[a.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,ge[a.minFilter]),a.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,Ee[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Wt||a.minFilter!==Sn&&a.minFilter!==ln||a.type===It&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const T=n.get("EXT_texture_filter_anisotropic");e.texParameterf(p,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,s.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function Ie(p,a){let T=!1;p.__webglInit===void 0&&(p.__webglInit=!0,a.addEventListener("dispose",P));const H=a.source;let Y=S.get(H);Y===void 0&&(Y={},S.set(H,Y));const O=W(a);if(O!==p.__cacheKey){Y[O]===void 0&&(Y[O]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,T=!0),Y[O].usedTimes++;const ve=Y[p.__cacheKey];ve!==void 0&&(Y[p.__cacheKey].usedTimes--,ve.usedTimes===0&&f(a)),p.__cacheKey=O,p.__webglTexture=Y[O].texture}return T}function at(p,a,T){return Math.floor(Math.floor(p/T)/a)}function tt(p,a,T,H){const O=p.updateRanges;if(O.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,T,H,a.data);else{O.sort((j,ie)=>j.start-ie.start);let ve=0;for(let j=1;j<O.length;j++){const ie=O[ve],ue=O[j],_e=ie.start+ie.count,ne=at(ue.start,a.width,4),Ue=at(ie.start,a.width,4);ue.start<=_e+1&&ne===Ue&&at(ue.start+ue.count-1,a.width,4)===ne?ie.count=Math.max(ie.count,ue.start+ue.count-ie.start):(++ve,O[ve]=ue)}O.length=ve+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),he=e.getParameter(e.UNPACK_SKIP_PIXELS),be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let j=0,ie=O.length;j<ie;j++){const ue=O[j],_e=Math.floor(ue.start/4),ne=Math.ceil(ue.count/4),Ue=_e%a.width,M=Math.floor(_e/a.width),se=ne,J=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ue),e.pixelStorei(e.UNPACK_SKIP_ROWS,M),t.texSubImage2D(e.TEXTURE_2D,0,Ue,M,se,J,T,H,a.data)}p.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,he),e.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function z(p,a,T){let H=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(H=e.TEXTURE_3D);const Y=Ie(p,a),O=a.source;t.bindTexture(H,p.__webglTexture,e.TEXTURE0+T);const ve=i.get(O);if(O.version!==ve.__version||Y===!0){t.activeTexture(e.TEXTURE0+T);const te=rt.getPrimaries(rt.workingColorSpace),he=a.colorSpace===qt?null:rt.getPrimaries(a.colorSpace),be=a.colorSpace===qt||te===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let j=R(a.image,!1,s.maxTextureSize);j=qe(a,j);const ie=r.convert(a.format,a.colorSpace),ue=r.convert(a.type);let _e=C(a.internalFormat,ie,ue,a.colorSpace,a.isVideoTexture);Be(H,a);let ne;const Ue=a.mipmaps,M=a.isVideoTexture!==!0,se=ve.__version===void 0||Y===!0,J=O.dataReady,le=L(a,j);if(a.isDepthTexture)_e=D(a.format===Zt,a.type),se&&(M?t.texStorage2D(e.TEXTURE_2D,1,_e,j.width,j.height):t.texImage2D(e.TEXTURE_2D,0,_e,j.width,j.height,0,ie,ue,null));else if(a.isDataTexture)if(Ue.length>0){M&&se&&t.texStorage2D(e.TEXTURE_2D,le,_e,Ue[0].width,Ue[0].height);for(let $=0,X=Ue.length;$<X;$++)ne=Ue[$],M?J&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ne.width,ne.height,ie,ue,ne.data):t.texImage2D(e.TEXTURE_2D,$,_e,ne.width,ne.height,0,ie,ue,ne.data);a.generateMipmaps=!1}else M?(se&&t.texStorage2D(e.TEXTURE_2D,le,_e,j.width,j.height),J&&tt(a,j,ie,ue)):t.texImage2D(e.TEXTURE_2D,0,_e,j.width,j.height,0,ie,ue,j.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){M&&se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,_e,Ue[0].width,Ue[0].height,j.depth);for(let $=0,X=Ue.length;$<X;$++)if(ne=Ue[$],a.format!==Ut)if(ie!==null)if(M){if(J)if(a.layerUpdates.size>0){const ee=sa(ne.width,ne.height,a.format,a.type);for(const Ce of a.layerUpdates){const Ze=ne.data.subarray(Ce*ee/ne.data.BYTES_PER_ELEMENT,(Ce+1)*ee/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,Ce,ne.width,ne.height,1,ie,Ze)}a.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,ne.width,ne.height,j.depth,ie,ne.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,_e,ne.width,ne.height,j.depth,0,ne.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?J&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,ne.width,ne.height,j.depth,ie,ue,ne.data):t.texImage3D(e.TEXTURE_2D_ARRAY,$,_e,ne.width,ne.height,j.depth,0,ie,ue,ne.data)}else{M&&se&&t.texStorage2D(e.TEXTURE_2D,le,_e,Ue[0].width,Ue[0].height);for(let $=0,X=Ue.length;$<X;$++)ne=Ue[$],a.format!==Ut?ie!==null?M?J&&t.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,ne.width,ne.height,ie,ne.data):t.compressedTexImage2D(e.TEXTURE_2D,$,_e,ne.width,ne.height,0,ne.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?J&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ne.width,ne.height,ie,ue,ne.data):t.texImage2D(e.TEXTURE_2D,$,_e,ne.width,ne.height,0,ie,ue,ne.data)}else if(a.isDataArrayTexture)if(M){if(se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,_e,j.width,j.height,j.depth),J)if(a.layerUpdates.size>0){const $=sa(j.width,j.height,a.format,a.type);for(const X of a.layerUpdates){const ee=j.data.subarray(X*$/j.data.BYTES_PER_ELEMENT,(X+1)*$/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,j.width,j.height,1,ie,ue,ee)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ie,ue,j.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,j.width,j.height,j.depth,0,ie,ue,j.data);else if(a.isData3DTexture)M?(se&&t.texStorage3D(e.TEXTURE_3D,le,_e,j.width,j.height,j.depth),J&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ie,ue,j.data)):t.texImage3D(e.TEXTURE_3D,0,_e,j.width,j.height,j.depth,0,ie,ue,j.data);else if(a.isFramebufferTexture){if(se)if(M)t.texStorage2D(e.TEXTURE_2D,le,_e,j.width,j.height);else{let $=j.width,X=j.height;for(let ee=0;ee<le;ee++)t.texImage2D(e.TEXTURE_2D,ee,_e,$,X,0,ie,ue,null),$>>=1,X>>=1}}else if(Ue.length>0){if(M&&se){const $=me(Ue[0]);t.texStorage2D(e.TEXTURE_2D,le,_e,$.width,$.height)}for(let $=0,X=Ue.length;$<X;$++)ne=Ue[$],M?J&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ie,ue,ne):t.texImage2D(e.TEXTURE_2D,$,_e,ie,ue,ne);a.generateMipmaps=!1}else if(M){if(se){const $=me(j);t.texStorage2D(e.TEXTURE_2D,le,_e,$.width,$.height)}J&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,ue,j)}else t.texImage2D(e.TEXTURE_2D,0,_e,ie,ue,j);d(a)&&o(H),ve.__version=O.version,a.onUpdate&&a.onUpdate(a)}p.__version=a.version}function Z(p,a,T){if(a.image.length!==6)return;const H=Ie(p,a),Y=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+T);const O=i.get(Y);if(Y.version!==O.__version||H===!0){t.activeTexture(e.TEXTURE0+T);const ve=rt.getPrimaries(rt.workingColorSpace),te=a.colorSpace===qt?null:rt.getPrimaries(a.colorSpace),he=a.colorSpace===qt||ve===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const be=a.isCompressedTexture||a.image[0].isCompressedTexture,j=a.image[0]&&a.image[0].isDataTexture,ie=[];for(let X=0;X<6;X++)!be&&!j?ie[X]=R(a.image[X],!0,s.maxCubemapSize):ie[X]=j?a.image[X].image:a.image[X],ie[X]=qe(a,ie[X]);const ue=ie[0],_e=r.convert(a.format,a.colorSpace),ne=r.convert(a.type),Ue=C(a.internalFormat,_e,ne,a.colorSpace),M=a.isVideoTexture!==!0,se=O.__version===void 0||H===!0,J=Y.dataReady;let le=L(a,ue);Be(e.TEXTURE_CUBE_MAP,a);let $;if(be){M&&se&&t.texStorage2D(e.TEXTURE_CUBE_MAP,le,Ue,ue.width,ue.height);for(let X=0;X<6;X++){$=ie[X].mipmaps;for(let ee=0;ee<$.length;ee++){const Ce=$[ee];a.format!==Ut?_e!==null?M?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee,0,0,Ce.width,Ce.height,_e,Ce.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee,Ue,Ce.width,Ce.height,0,Ce.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee,0,0,Ce.width,Ce.height,_e,ne,Ce.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee,Ue,Ce.width,Ce.height,0,_e,ne,Ce.data)}}}else{if($=a.mipmaps,M&&se){$.length>0&&le++;const X=me(ie[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,le,Ue,X.width,X.height)}for(let X=0;X<6;X++)if(j){M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ie[X].width,ie[X].height,_e,ne,ie[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ue,ie[X].width,ie[X].height,0,_e,ne,ie[X].data);for(let ee=0;ee<$.length;ee++){const Ze=$[ee].image[X].image;M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee+1,0,0,Ze.width,Ze.height,_e,ne,Ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee+1,Ue,Ze.width,Ze.height,0,_e,ne,Ze.data)}}else{M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,_e,ne,ie[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ue,_e,ne,ie[X]);for(let ee=0;ee<$.length;ee++){const Ce=$[ee];M?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee+1,0,0,_e,ne,Ce.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee+1,Ue,_e,ne,Ce.image[X])}}}d(a)&&o(e.TEXTURE_CUBE_MAP),O.__version=Y.version,a.onUpdate&&a.onUpdate(a)}p.__version=a.version}function fe(p,a,T,H,Y,O){const ve=r.convert(T.format,T.colorSpace),te=r.convert(T.type),he=C(T.internalFormat,ve,te,T.colorSpace),be=i.get(a),j=i.get(T);if(j.__renderTarget=a,!be.__hasExternalTextures){const ie=Math.max(1,a.width>>O),ue=Math.max(1,a.height>>O);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,O,he,ie,ue,a.depth,0,ve,te,null):t.texImage2D(Y,O,he,ie,ue,0,ve,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,p),st(a)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,Y,j.__webglTexture,0,v(a)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,Y,j.__webglTexture,O),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Pe(p,a,T){if(e.bindRenderbuffer(e.RENDERBUFFER,p),a.depthBuffer){const H=a.depthTexture,Y=H&&H.isDepthTexture?H.type:null,O=D(a.stencilBuffer,Y),ve=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(a)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,v(a),O,a.width,a.height):T?e.renderbufferStorageMultisample(e.RENDERBUFFER,v(a),O,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,O,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,p)}else{const H=a.textures;for(let Y=0;Y<H.length;Y++){const O=H[Y],ve=r.convert(O.format,O.colorSpace),te=r.convert(O.type),he=C(O.internalFormat,ve,te,O.colorSpace);st(a)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,v(a),he,a.width,a.height):T?e.renderbufferStorageMultisample(e.RENDERBUFFER,v(a),he,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,he,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(p,a,T){const H=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,p),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(a.depthTexture);if(Y.__renderTarget=a,(!Y.__webglTexture||a.depthTexture.image.width!==a.width||a.depthTexture.image.height!==a.height)&&(a.depthTexture.image.width=a.width,a.depthTexture.image.height=a.height,a.depthTexture.needsUpdate=!0),H){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,a.depthTexture.addEventListener("dispose",P)),Y.__webglTexture===void 0){Y.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),Be(e.TEXTURE_CUBE_MAP,a.depthTexture);const be=r.convert(a.depthTexture.format),j=r.convert(a.depthTexture.type);let ie;a.depthTexture.format===Jt?ie=e.DEPTH_COMPONENT24:a.depthTexture.format===Zt&&(ie=e.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ie,a.width,a.height,0,be,j,null)}}else q(a.depthTexture,0);const O=Y.__webglTexture,ve=v(a),te=H?e.TEXTURE_CUBE_MAP_POSITIVE_X+T:e.TEXTURE_2D,he=a.depthTexture.format===Zt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===Jt)st(a)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,te,O,0,ve):e.framebufferTexture2D(e.FRAMEBUFFER,he,te,O,0);else if(a.depthTexture.format===Zt)st(a)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,te,O,0,ve):e.framebufferTexture2D(e.FRAMEBUFFER,he,te,O,0);else throw new Error("Unknown depthTexture format")}function Ne(p){const a=i.get(p),T=p.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==p.depthTexture){const H=p.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),H){const Y=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,H.removeEventListener("dispose",Y)};H.addEventListener("dispose",Y),a.__depthDisposeCallback=Y}a.__boundDepthTexture=H}if(p.depthTexture&&!a.__autoAllocateDepthBuffer)if(T)for(let H=0;H<6;H++)pe(a.__webglFramebuffer[H],p,H);else{const H=p.texture.mipmaps;H&&H.length>0?pe(a.__webglFramebuffer[0],p,0):pe(a.__webglFramebuffer,p,0)}else if(T){a.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[H]),a.__webglDepthbuffer[H]===void 0)a.__webglDepthbuffer[H]=e.createRenderbuffer(),Pe(a.__webglDepthbuffer[H],p,!1);else{const Y=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,O=a.__webglDepthbuffer[H];e.bindRenderbuffer(e.RENDERBUFFER,O),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,O)}}else{const H=p.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),Pe(a.__webglDepthbuffer,p,!1);else{const Y=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,O=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,O),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,O)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(p,a,T){const H=i.get(p);a!==void 0&&fe(H.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),T!==void 0&&Ne(p)}function ye(p){const a=p.texture,T=i.get(p),H=i.get(a);p.addEventListener("dispose",y);const Y=p.textures,O=p.isWebGLCubeRenderTarget===!0,ve=Y.length>1;if(ve||(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=a.version,u.memory.textures++),O){T.__webglFramebuffer=[];for(let te=0;te<6;te++)if(a.mipmaps&&a.mipmaps.length>0){T.__webglFramebuffer[te]=[];for(let he=0;he<a.mipmaps.length;he++)T.__webglFramebuffer[te][he]=e.createFramebuffer()}else T.__webglFramebuffer[te]=e.createFramebuffer()}else{if(a.mipmaps&&a.mipmaps.length>0){T.__webglFramebuffer=[];for(let te=0;te<a.mipmaps.length;te++)T.__webglFramebuffer[te]=e.createFramebuffer()}else T.__webglFramebuffer=e.createFramebuffer();if(ve)for(let te=0,he=Y.length;te<he;te++){const be=i.get(Y[te]);be.__webglTexture===void 0&&(be.__webglTexture=e.createTexture(),u.memory.textures++)}if(p.samples>0&&st(p)===!1){T.__webglMultisampledFramebuffer=e.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let te=0;te<Y.length;te++){const he=Y[te];T.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,T.__webglColorRenderbuffer[te]);const be=r.convert(he.format,he.colorSpace),j=r.convert(he.type),ie=C(he.internalFormat,be,j,he.colorSpace,p.isXRRenderTarget===!0),ue=v(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,ie,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,T.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(T.__webglDepthRenderbuffer=e.createRenderbuffer(),Pe(T.__webglDepthRenderbuffer,p,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(O){t.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),Be(e.TEXTURE_CUBE_MAP,a);for(let te=0;te<6;te++)if(a.mipmaps&&a.mipmaps.length>0)for(let he=0;he<a.mipmaps.length;he++)fe(T.__webglFramebuffer[te][he],p,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,he);else fe(T.__webglFramebuffer[te],p,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);d(a)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let te=0,he=Y.length;te<he;te++){const be=Y[te],j=i.get(be);let ie=e.TEXTURE_2D;(p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(ie=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),Be(ie,be),fe(T.__webglFramebuffer,p,be,e.COLOR_ATTACHMENT0+te,ie,0),d(be)&&o(ie)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(te=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,H.__webglTexture),Be(te,a),a.mipmaps&&a.mipmaps.length>0)for(let he=0;he<a.mipmaps.length;he++)fe(T.__webglFramebuffer[he],p,a,e.COLOR_ATTACHMENT0,te,he);else fe(T.__webglFramebuffer,p,a,e.COLOR_ATTACHMENT0,te,0);d(a)&&o(te),t.unbindTexture()}p.depthBuffer&&Ne(p)}function He(p){const a=p.textures;for(let T=0,H=a.length;T<H;T++){const Y=a[T];if(d(Y)){const O=b(p),ve=i.get(Y).__webglTexture;t.bindTexture(O,ve),o(O),t.unbindTexture()}}}const Xe=[],Le=[];function ot(p){if(p.samples>0){if(st(p)===!1){const a=p.textures,T=p.width,H=p.height;let Y=e.COLOR_BUFFER_BIT;const O=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(p),te=a.length>1;if(te)for(let be=0;be<a.length;be++)t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const he=p.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let be=0;be<a.length;be++){if(p.resolveDepthBuffer&&(p.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);const j=i.get(a[be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,T,H,0,0,T,H,Y,e.NEAREST),E===!0&&(Xe.length=0,Le.length=0,Xe.push(e.COLOR_ATTACHMENT0+be),p.depthBuffer&&p.resolveDepthBuffer===!1&&(Xe.push(O),Le.push(O),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<a.length;be++){t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,ve.__webglColorRenderbuffer[be]);const j=i.get(a[be]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,j,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.resolveDepthBuffer===!1&&E){const a=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function v(p){return Math.min(s.maxSamples,p.samples)}function st(p){const a=i.get(p);return p.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function Ge(p){const a=u.render.frame;x.get(p)!==a&&(x.set(p,a),p.update())}function qe(p,a){const T=p.colorSpace,H=p.format,Y=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||T!==Ln&&T!==qt&&(rt.getTransfer(T)===je?(H!==Ut||Y!==Ct)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",T)),a}function me(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(m.width=p.naturalWidth||p.width,m.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(m.width=p.displayWidth,m.height=p.displayHeight):(m.width=p.width,m.height=p.height),m}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=dt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=st,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Md(e,n){function t(i,s=qt){let r;const u=rt.getTransfer(s);if(i===Ct)return e.UNSIGNED_BYTE;if(i===Wa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Xa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===oo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===so)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===lo)return e.BYTE;if(i===co)return e.SHORT;if(i===Dn)return e.UNSIGNED_SHORT;if(i===qa)return e.INT;if(i===Xt)return e.UNSIGNED_INT;if(i===It)return e.FLOAT;if(i===Ft)return e.HALF_FLOAT;if(i===fo)return e.ALPHA;if(i===uo)return e.RGB;if(i===Ut)return e.RGBA;if(i===Jt)return e.DEPTH_COMPONENT;if(i===Zt)return e.DEPTH_STENCIL;if(i===po)return e.RED;if(i===za)return e.RED_INTEGER;if(i===hn)return e.RG;if(i===ka)return e.RG_INTEGER;if(i===Va)return e.RGBA_INTEGER;if(i===Gn||i===Hn||i===Vn||i===kn)if(u===je)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ai||i===bi||i===Ri||i===Ci)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ai)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ri)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ci)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pi||i===Di||i===Li||i===Ui||i===wi||i===Ii||i===yi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pi||i===Di)return u===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Li)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ui)return r.COMPRESSED_R11_EAC;if(i===wi)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ii)return r.COMPRESSED_RG11_EAC;if(i===yi)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ni||i===Fi||i===Oi||i===Bi||i===Gi||i===Hi||i===Vi||i===ki||i===zi||i===Wi||i===Xi||i===Yi||i===Ki||i===qi)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ni)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ki)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ki)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qi)return u===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zi||i===$i||i===ji)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Zi)return u===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$i)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ji)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qi||i===Ji||i===ea||i===ta)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qi)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ji)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Td=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ad=`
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

}`;class bd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ya(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Bt({vertexShader:Td,fragmentShader:Ad,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Ka(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rd extends Rr{constructor(n,t){super();const i=this;let s=null,r=1,u=null,c="local-floor",E=1,m=null,x=null,_=null,S=null,g=null,N=null;const R=typeof XRWebGLBinding<"u",d=new bd,o={},b=t.getContextAttributes();let C=null,D=null;const L=[],P=[],y=new Je;let K=null;const f=new Tn;f.viewport=new gt;const h=new Tn;h.viewport=new gt;const U=[f,h],k=new Cr;let G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=L[z];return Z===void 0&&(Z=new On,L[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=L[z];return Z===void 0&&(Z=new On,L[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=L[z];return Z===void 0&&(Z=new On,L[z]=Z),Z.getHandSpace()};function q(z){const Z=P.indexOf(z.inputSource);if(Z===-1)return;const fe=L[Z];fe!==void 0&&(fe.update(z.inputSource,z.frame,m||u),fe.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let z=0;z<L.length;z++){const Z=P[z];Z!==null&&(P[z]=null,L[z].disconnect(Z))}G=null,W=null,d.reset();for(const z in o)delete o[z];n.setRenderTarget(C),g=null,S=null,_=null,s=null,D=null,tt.stop(),i.isPresenting=!1,n.setPixelRatio(K),n.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){c=z,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(z){m=z},this.getBaseLayer=function(){return S!==null?S:g},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return N},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(C=n.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await t.makeXRCompatible(),K=n.getPixelRatio(),n.getSize(y),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Pe=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=b.stencil?Zt:Jt,Pe=b.stencil?pn:Xt);const Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};_=this.getBinding(),S=_.createProjectionLayer(Ne),s.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),D=new wt(S.textureWidth,S.textureHeight,{format:Ut,type:Ct,depthTexture:new Cn(S.textureWidth,S.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:b.stencil,colorSpace:n.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),D=new wt(g.framebufferWidth,g.framebufferHeight,{format:Ut,type:Ct,colorSpace:n.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(E),m=null,u=await s.requestReferenceSpace(c),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(z){for(let Z=0;Z<z.removed.length;Z++){const fe=z.removed[Z],Pe=P.indexOf(fe);Pe>=0&&(P[Pe]=null,L[Pe].disconnect(fe))}for(let Z=0;Z<z.added.length;Z++){const fe=z.added[Z];let Pe=P.indexOf(fe);if(Pe===-1){for(let Ne=0;Ne<L.length;Ne++)if(Ne>=P.length){P.push(fe),Pe=Ne;break}else if(P[Ne]===null){P[Ne]=fe,Pe=Ne;break}if(Pe===-1)break}const pe=L[Pe];pe&&pe.connect(fe)}}const Q=new Re,xe=new Re;function ge(z,Z,fe){Q.setFromMatrixPosition(Z.matrixWorld),xe.setFromMatrixPosition(fe.matrixWorld);const Pe=Q.distanceTo(xe),pe=Z.projectionMatrix.elements,Ne=fe.projectionMatrix.elements,dt=pe[14]/(pe[10]-1),ye=pe[14]/(pe[10]+1),He=(pe[9]+1)/pe[5],Xe=(pe[9]-1)/pe[5],Le=(pe[8]-1)/pe[0],ot=(Ne[8]+1)/Ne[0],v=dt*Le,st=dt*ot,Ge=Pe/(-Le+ot),qe=Ge*-Le;if(Z.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(qe),z.translateZ(Ge),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),pe[10]===-1)z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const me=dt+Ge,p=ye+Ge,a=v-qe,T=st+(Pe-qe),H=He*ye/p*me,Y=Xe*ye/p*me;z.projectionMatrix.makePerspective(a,T,H,Y,me,p),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Ee(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Z=z.near,fe=z.far;d.texture!==null&&(d.depthNear>0&&(Z=d.depthNear),d.depthFar>0&&(fe=d.depthFar)),k.near=h.near=f.near=Z,k.far=h.far=f.far=fe,(G!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,W=k.far),k.layers.mask=z.layers.mask|6,f.layers.mask=k.layers.mask&3,h.layers.mask=k.layers.mask&5;const Pe=z.parent,pe=k.cameras;Ee(k,Pe);for(let Ne=0;Ne<pe.length;Ne++)Ee(pe[Ne],Pe);pe.length===2?ge(k,f,h):k.projectionMatrix.copy(f.projectionMatrix),Be(z,k,Pe)};function Be(z,Z,fe){fe===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(fe.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Pr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(S===null&&g===null))return E},this.setFoveation=function(z){E=z,S!==null&&(S.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(z){return o[z]};let Ie=null;function at(z,Z){if(x=Z.getViewerPose(m||u),N=Z,x!==null){const fe=x.views;g!==null&&(n.setRenderTargetFramebuffer(D,g.framebuffer),n.setRenderTarget(D));let Pe=!1;fe.length!==k.cameras.length&&(k.cameras.length=0,Pe=!0);for(let ye=0;ye<fe.length;ye++){const He=fe[ye];let Xe=null;if(g!==null)Xe=g.getViewport(He);else{const ot=_.getViewSubImage(S,He);Xe=ot.viewport,ye===0&&(n.setRenderTargetTextures(D,ot.colorTexture,ot.depthStencilTexture),n.setRenderTarget(D))}let Le=U[ye];Le===void 0&&(Le=new Tn,Le.layers.enable(ye),Le.viewport=new gt,U[ye]=Le),Le.matrix.fromArray(He.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(He.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ye===0&&(k.matrix.copy(Le.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pe===!0&&k.cameras.push(Le)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){_=i.getBinding();const ye=_.getDepthInformation(fe[0]);ye&&ye.isValid&&ye.texture&&d.init(ye,s.renderState)}if(pe&&pe.includes("camera-access")&&R){n.state.unbindTexture(),_=i.getBinding();for(let ye=0;ye<fe.length;ye++){const He=fe[ye].camera;if(He){let Xe=o[He];Xe||(Xe=new Ya,o[He]=Xe);const Le=_.getCameraImage(He);Xe.sourceTexture=Le}}}}for(let fe=0;fe<L.length;fe++){const Pe=P[fe],pe=L[fe];Pe!==null&&pe!==void 0&&pe.update(Pe,Z,m||u)}Ie&&Ie(z,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),N=null}const tt=new or;tt.setAnimationLoop(at),this.setAnimationLoop=function(z){Ie=z},this.dispose=function(){}}}const kt=new ja,Cd=new Qt;function Pd(e,n){function t(d,o){d.matrixAutoUpdate===!0&&d.updateMatrix(),o.value.copy(d.matrix)}function i(d,o){o.color.getRGB(d.fogColor.value,$a(e)),o.isFog?(d.fogNear.value=o.near,d.fogFar.value=o.far):o.isFogExp2&&(d.fogDensity.value=o.density)}function s(d,o,b,C,D){o.isMeshBasicMaterial||o.isMeshLambertMaterial?r(d,o):o.isMeshToonMaterial?(r(d,o),_(d,o)):o.isMeshPhongMaterial?(r(d,o),x(d,o)):o.isMeshStandardMaterial?(r(d,o),S(d,o),o.isMeshPhysicalMaterial&&g(d,o,D)):o.isMeshMatcapMaterial?(r(d,o),N(d,o)):o.isMeshDepthMaterial?r(d,o):o.isMeshDistanceMaterial?(r(d,o),R(d,o)):o.isMeshNormalMaterial?r(d,o):o.isLineBasicMaterial?(u(d,o),o.isLineDashedMaterial&&c(d,o)):o.isPointsMaterial?E(d,o,b,C):o.isSpriteMaterial?m(d,o):o.isShadowMaterial?(d.color.value.copy(o.color),d.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(d,o){d.opacity.value=o.opacity,o.color&&d.diffuse.value.copy(o.color),o.emissive&&d.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(d.map.value=o.map,t(o.map,d.mapTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,t(o.alphaMap,d.alphaMapTransform)),o.bumpMap&&(d.bumpMap.value=o.bumpMap,t(o.bumpMap,d.bumpMapTransform),d.bumpScale.value=o.bumpScale,o.side===Tt&&(d.bumpScale.value*=-1)),o.normalMap&&(d.normalMap.value=o.normalMap,t(o.normalMap,d.normalMapTransform),d.normalScale.value.copy(o.normalScale),o.side===Tt&&d.normalScale.value.negate()),o.displacementMap&&(d.displacementMap.value=o.displacementMap,t(o.displacementMap,d.displacementMapTransform),d.displacementScale.value=o.displacementScale,d.displacementBias.value=o.displacementBias),o.emissiveMap&&(d.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,d.emissiveMapTransform)),o.specularMap&&(d.specularMap.value=o.specularMap,t(o.specularMap,d.specularMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest);const b=n.get(o),C=b.envMap,D=b.envMapRotation;C&&(d.envMap.value=C,kt.copy(D),kt.x*=-1,kt.y*=-1,kt.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(kt.y*=-1,kt.z*=-1),d.envMapRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(kt)),d.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=o.reflectivity,d.ior.value=o.ior,d.refractionRatio.value=o.refractionRatio),o.lightMap&&(d.lightMap.value=o.lightMap,d.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,d.lightMapTransform)),o.aoMap&&(d.aoMap.value=o.aoMap,d.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,d.aoMapTransform))}function u(d,o){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,o.map&&(d.map.value=o.map,t(o.map,d.mapTransform))}function c(d,o){d.dashSize.value=o.dashSize,d.totalSize.value=o.dashSize+o.gapSize,d.scale.value=o.scale}function E(d,o,b,C){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,d.size.value=o.size*b,d.scale.value=C*.5,o.map&&(d.map.value=o.map,t(o.map,d.uvTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,t(o.alphaMap,d.alphaMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest)}function m(d,o){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,d.rotation.value=o.rotation,o.map&&(d.map.value=o.map,t(o.map,d.mapTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,t(o.alphaMap,d.alphaMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest)}function x(d,o){d.specular.value.copy(o.specular),d.shininess.value=Math.max(o.shininess,1e-4)}function _(d,o){o.gradientMap&&(d.gradientMap.value=o.gradientMap)}function S(d,o){d.metalness.value=o.metalness,o.metalnessMap&&(d.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,d.metalnessMapTransform)),d.roughness.value=o.roughness,o.roughnessMap&&(d.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,d.roughnessMapTransform)),o.envMap&&(d.envMapIntensity.value=o.envMapIntensity)}function g(d,o,b){d.ior.value=o.ior,o.sheen>0&&(d.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),d.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(d.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,d.sheenColorMapTransform)),o.sheenRoughnessMap&&(d.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,d.sheenRoughnessMapTransform))),o.clearcoat>0&&(d.clearcoat.value=o.clearcoat,d.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(d.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,d.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(d.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===Tt&&d.clearcoatNormalScale.value.negate())),o.dispersion>0&&(d.dispersion.value=o.dispersion),o.iridescence>0&&(d.iridescence.value=o.iridescence,d.iridescenceIOR.value=o.iridescenceIOR,d.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(d.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,d.iridescenceMapTransform)),o.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),o.transmission>0&&(d.transmission.value=o.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),o.transmissionMap&&(d.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,d.transmissionMapTransform)),d.thickness.value=o.thickness,o.thicknessMap&&(d.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=o.attenuationDistance,d.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(d.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(d.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=o.specularIntensity,d.specularColor.value.copy(o.specularColor),o.specularColorMap&&(d.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,d.specularColorMapTransform)),o.specularIntensityMap&&(d.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,d.specularIntensityMapTransform))}function N(d,o){o.matcap&&(d.matcap.value=o.matcap)}function R(d,o){const b=n.get(o).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dd(e,n,t,i){let s={},r={},u=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function E(b,C){const D=C.program;i.uniformBlockBinding(b,D)}function m(b,C){let D=s[b.id];D===void 0&&(N(b),D=x(b),s[b.id]=D,b.addEventListener("dispose",d));const L=C.program;i.updateUBOMapping(b,L);const P=n.render.frame;r[b.id]!==P&&(S(b),r[b.id]=P)}function x(b){const C=_();b.__bindingPointIndex=C;const D=e.createBuffer(),L=b.__size,P=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,D),e.bufferData(e.UNIFORM_BUFFER,L,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,D),D}function _(){for(let b=0;b<c;b++)if(u.indexOf(b)===-1)return u.push(b),b;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(b){const C=s[b.id],D=b.uniforms,L=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let P=0,y=D.length;P<y;P++){const K=Array.isArray(D[P])?D[P]:[D[P]];for(let f=0,h=K.length;f<h;f++){const U=K[f];if(g(U,P,f,L)===!0){const k=U.__offset,G=Array.isArray(U.value)?U.value:[U.value];let W=0;for(let q=0;q<G.length;q++){const B=G[q],V=R(B);typeof B=="number"||typeof B=="boolean"?(U.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,k+W,U.__data)):B.isMatrix3?(U.__data[0]=B.elements[0],U.__data[1]=B.elements[1],U.__data[2]=B.elements[2],U.__data[3]=0,U.__data[4]=B.elements[3],U.__data[5]=B.elements[4],U.__data[6]=B.elements[5],U.__data[7]=0,U.__data[8]=B.elements[6],U.__data[9]=B.elements[7],U.__data[10]=B.elements[8],U.__data[11]=0):(B.toArray(U.__data,W),W+=V.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,k,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(b,C,D,L){const P=b.value,y=C+"_"+D;if(L[y]===void 0)return typeof P=="number"||typeof P=="boolean"?L[y]=P:L[y]=P.clone(),!0;{const K=L[y];if(typeof P=="number"||typeof P=="boolean"){if(K!==P)return L[y]=P,!0}else if(K.equals(P)===!1)return K.copy(P),!0}return!1}function N(b){const C=b.uniforms;let D=0;const L=16;for(let y=0,K=C.length;y<K;y++){const f=Array.isArray(C[y])?C[y]:[C[y]];for(let h=0,U=f.length;h<U;h++){const k=f[h],G=Array.isArray(k.value)?k.value:[k.value];for(let W=0,q=G.length;W<q;W++){const B=G[W],V=R(B),Q=D%L,xe=Q%V.boundary,ge=Q+xe;D+=xe,ge!==0&&L-ge<V.storage&&(D+=L-ge),k.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=D,D+=V.storage}}}const P=D%L;return P>0&&(D+=L-P),b.__size=D,b.__cache={},this}function R(b){const C={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(C.boundary=4,C.storage=4):b.isVector2?(C.boundary=8,C.storage=8):b.isVector3||b.isColor?(C.boundary=16,C.storage=12):b.isVector4?(C.boundary=16,C.storage=16):b.isMatrix3?(C.boundary=48,C.storage=48):b.isMatrix4?(C.boundary=64,C.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",b),C}function d(b){const C=b.target;C.removeEventListener("dispose",d);const D=u.indexOf(C.__bindingPointIndex);u.splice(D,1),e.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function o(){for(const b in s)e.deleteBuffer(s[b]);u=[],s={},r={}}return{bind:E,update:m,dispose:o}}const Ld=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bt=null;function Ud(){return bt===null&&(bt=new Dr(Ld,16,16,hn,Ft),bt.name="DFG_LUT",bt.minFilter=Mt,bt.magFilter=Mt,bt.wrapS=jn,bt.wrapT=jn,bt.generateMipmaps=!1,bt.needsUpdate=!0),bt}class Yd{constructor(n={}){const{canvas:t=xr(),context:i=null,depth:s=!0,stencil:r=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:E=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:S=!1,outputBufferType:g=Ct}=n;this.isWebGLRenderer=!0;let N;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=i.getContextAttributes().alpha}else N=u;const R=g,d=new Set([Va,ka,za]),o=new Set([Ct,Xt,Dn,pn,Wa,Xa]),b=new Uint32Array(4),C=new Int32Array(4);let D=null,L=null;const P=[],y=[];let K=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const f=this;let h=!1;this._outputColorSpace=Mr;let U=0,k=0,G=null,W=-1,q=null;const B=new gt,V=new gt;let Q=null;const xe=new et(0);let ge=0,Ee=t.width,Be=t.height,Ie=1,at=null,tt=null;const z=new gt(0,0,Ee,Be),Z=new gt(0,0,Ee,Be);let fe=!1;const Pe=new Oa;let pe=!1,Ne=!1;const dt=new Qt,ye=new Re,He=new gt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function ot(){return G===null?Ie:1}let v=i;function st(l,A){return t.getContext(l,A)}try{const l={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:E,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tr}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),v===null){const A="webgl2";if(v=st(A,l),v===null)throw st(A)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(l){throw Qe("WebGLRenderer: "+l.message),l}let Ge,qe,me,p,a,T,H,Y,O,ve,te,he,be,j,ie,ue,_e,ne,Ue,M,se,J,le,$;function X(){Ge=new Lc(v),Ge.init(),J=new Md(v,Ge),qe=new xc(v,Ge,n,J),me=new Ed(v,Ge),qe.reversedDepthBuffer&&S&&me.buffers.depth.setReversed(!0),p=new Ic(v),a=new rd,T=new xd(v,Ge,me,a,qe,J,p),H=new Tc(f),Y=new Dc(f),O=new Oo(v),le=new Sc(v,O),ve=new Uc(v,O,p,le),te=new Nc(v,ve,O,p),Ue=new yc(v,qe,T),ue=new Mc(a),he=new ad(f,H,Y,Ge,qe,le,ue),be=new Pd(f,a),j=new sd,ie=new pd(Ge),ne=new vc(f,H,Y,me,te,N,E),_e=new vd(f,te,qe),$=new Dd(v,p,qe,me),M=new Ec(v,Ge,p),se=new wc(v,Ge,p),p.programs=he.programs,f.capabilities=qe,f.extensions=Ge,f.properties=a,f.renderLists=j,f.shadowMap=_e,f.state=me,f.info=p}X(),R!==Ct&&(K=new Oc(R,t.width,t.height,s,r));const ee=new Rd(f,v);this.xr=ee,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const l=Ge.get("WEBGL_lose_context");l&&l.loseContext()},this.forceContextRestore=function(){const l=Ge.get("WEBGL_lose_context");l&&l.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(l){l!==void 0&&(Ie=l,this.setSize(Ee,Be,!1))},this.getSize=function(l){return l.set(Ee,Be)},this.setSize=function(l,A,F=!0){if(ee.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=l,Be=A,t.width=Math.floor(l*Ie),t.height=Math.floor(A*Ie),F===!0&&(t.style.width=l+"px",t.style.height=A+"px"),K!==null&&K.setSize(t.width,t.height),this.setViewport(0,0,l,A)},this.getDrawingBufferSize=function(l){return l.set(Ee*Ie,Be*Ie).floor()},this.setDrawingBufferSize=function(l,A,F){Ee=l,Be=A,Ie=F,t.width=Math.floor(l*F),t.height=Math.floor(A*F),this.setViewport(0,0,l,A)},this.setEffects=function(l){if(R===Ct){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(l){for(let A=0;A<l.length;A++)if(l[A].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(l||[])},this.getCurrentViewport=function(l){return l.copy(B)},this.getViewport=function(l){return l.copy(z)},this.setViewport=function(l,A,F,I){l.isVector4?z.set(l.x,l.y,l.z,l.w):z.set(l,A,F,I),me.viewport(B.copy(z).multiplyScalar(Ie).round())},this.getScissor=function(l){return l.copy(Z)},this.setScissor=function(l,A,F,I){l.isVector4?Z.set(l.x,l.y,l.z,l.w):Z.set(l,A,F,I),me.scissor(V.copy(Z).multiplyScalar(Ie).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(l){me.setScissorTest(fe=l)},this.setOpaqueSort=function(l){at=l},this.setTransparentSort=function(l){tt=l},this.getClearColor=function(l){return l.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(l=!0,A=!0,F=!0){let I=0;if(l){let w=!1;if(G!==null){const ae=G.texture.format;w=d.has(ae)}if(w){const ae=G.texture.type,ce=o.has(ae),oe=ne.getClearColor(),de=ne.getClearAlpha(),Se=oe.r,Ae=oe.g,Me=oe.b;ce?(b[0]=Se,b[1]=Ae,b[2]=Me,b[3]=de,v.clearBufferuiv(v.COLOR,0,b)):(C[0]=Se,C[1]=Ae,C[2]=Me,C[3]=de,v.clearBufferiv(v.COLOR,0,C))}else I|=v.COLOR_BUFFER_BIT}A&&(I|=v.DEPTH_BUFFER_BIT),F&&(I|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ne.dispose(),j.dispose(),ie.dispose(),a.dispose(),H.dispose(),Y.dispose(),te.dispose(),le.dispose(),$.dispose(),he.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",hi),ee.removeEventListener("sessionend",mi),Gt.stop()};function Ce(l){l.preventDefault(),xi("WebGLRenderer: Context Lost."),h=!0}function Ze(){xi("WebGLRenderer: Context Restored."),h=!1;const l=p.autoReset,A=_e.enabled,F=_e.autoUpdate,I=_e.needsUpdate,w=_e.type;X(),p.autoReset=l,_e.enabled=A,_e.autoUpdate=F,_e.needsUpdate=I,_e.type=w}function Ve(l){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",l.statusMessage)}function At(l){const A=l.target;A.removeEventListener("dispose",At),Dt(A)}function Dt(l){pr(l),a.remove(l)}function pr(l){const A=a.get(l).programs;A!==void 0&&(A.forEach(function(F){he.releaseProgram(F)}),l.isShaderMaterial&&he.releaseShaderCache(l))}this.renderBufferDirect=function(l,A,F,I,w,ae){A===null&&(A=Xe);const ce=w.isMesh&&w.matrixWorld.determinant()<0,oe=mr(l,A,F,I,w);me.setMaterial(I,ce);let de=F.index,Se=1;if(I.wireframe===!0){if(de=ve.getWireframeAttribute(F),de===void 0)return;Se=2}const Ae=F.drawRange,Me=F.attributes.position;let we=Ae.start*Se,ze=(Ae.start+Ae.count)*Se;ae!==null&&(we=Math.max(we,ae.start*Se),ze=Math.min(ze,(ae.start+ae.count)*Se)),de!==null?(we=Math.max(we,0),ze=Math.min(ze,de.count)):Me!=null&&(we=Math.max(we,0),ze=Math.min(ze,Me.count));const nt=ze-we;if(nt<0||nt===1/0)return;le.setup(w,I,oe,F,de);let it,Ye=M;if(de!==null&&(it=O.get(de),Ye=se,Ye.setIndex(it)),w.isMesh)I.wireframe===!0?(me.setLineWidth(I.wireframeLinewidth*ot()),Ye.setMode(v.LINES)):Ye.setMode(v.TRIANGLES);else if(w.isLine){let Te=I.linewidth;Te===void 0&&(Te=1),me.setLineWidth(Te*ot()),w.isLineSegments?Ye.setMode(v.LINES):w.isLineLoop?Ye.setMode(v.LINE_LOOP):Ye.setMode(v.LINE_STRIP)}else w.isPoints?Ye.setMode(v.POINTS):w.isSprite&&Ye.setMode(v.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)$n("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Ye.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const Te=w._multiDrawStarts,ke=w._multiDrawCounts,Fe=w._multiDrawCount,vt=de?O.get(de).bytesPerElement:1,Yt=a.get(I).currentProgram.getUniforms();for(let St=0;St<Fe;St++)Yt.setValue(v,"_gl_DrawID",St),Ye.render(Te[St]/vt,ke[St])}else if(w.isInstancedMesh)Ye.renderInstances(we,nt,w.count);else if(F.isInstancedBufferGeometry){const Te=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ke=Math.min(F.instanceCount,Te);Ye.renderInstances(we,nt,ke)}else Ye.render(we,nt)};function pi(l,A,F){l.transparent===!0&&l.side===Lt&&l.forceSinglePass===!1?(l.side=Tt,l.needsUpdate=!0,vn(l,A,F),l.side=un,l.needsUpdate=!0,vn(l,A,F),l.side=Lt):vn(l,A,F)}this.compile=function(l,A,F=null){F===null&&(F=l),L=ie.get(F),L.init(A),y.push(L),F.traverseVisible(function(w){w.isLight&&w.layers.test(A.layers)&&(L.pushLight(w),w.castShadow&&L.pushShadow(w))}),l!==F&&l.traverseVisible(function(w){w.isLight&&w.layers.test(A.layers)&&(L.pushLight(w),w.castShadow&&L.pushShadow(w))}),L.setupLights();const I=new Set;return l.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const ae=w.material;if(ae)if(Array.isArray(ae))for(let ce=0;ce<ae.length;ce++){const oe=ae[ce];pi(oe,F,w),I.add(oe)}else pi(ae,F,w),I.add(ae)}),L=y.pop(),I},this.compileAsync=function(l,A,F=null){const I=this.compile(l,A,F);return new Promise(w=>{function ae(){if(I.forEach(function(ce){a.get(ce).currentProgram.isReady()&&I.delete(ce)}),I.size===0){w(l);return}setTimeout(ae,10)}Ge.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let yn=null;function hr(l){yn&&yn(l)}function hi(){Gt.stop()}function mi(){Gt.start()}const Gt=new or;Gt.setAnimationLoop(hr),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(l){yn=l,ee.setAnimationLoop(l),l===null?Gt.stop():Gt.start()},ee.addEventListener("sessionstart",hi),ee.addEventListener("sessionend",mi),this.render=function(l,A){if(A!==void 0&&A.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(h===!0)return;const F=ee.enabled===!0&&ee.isPresenting===!0,I=K!==null&&(G===null||F)&&K.begin(f,G);if(l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(A),A=ee.getCamera()),l.isScene===!0&&l.onBeforeRender(f,l,A,G),L=ie.get(l,y.length),L.init(A),y.push(L),dt.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),Pe.setFromProjectionMatrix(dt,Mi,A.reversedDepth),Ne=this.localClippingEnabled,pe=ue.init(this.clippingPlanes,Ne),D=j.get(l,P.length),D.init(),P.push(D),ee.enabled===!0&&ee.isPresenting===!0){const ce=f.xr.getDepthSensingMesh();ce!==null&&Nn(ce,A,-1/0,f.sortObjects)}Nn(l,A,0,f.sortObjects),D.finish(),f.sortObjects===!0&&D.sort(at,tt),Le=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Le&&ne.addToRenderList(D,l),this.info.render.frame++,pe===!0&&ue.beginShadows();const w=L.state.shadowsArray;if(_e.render(w,l,A),pe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),(I&&K.hasRenderPass())===!1){const ce=D.opaque,oe=D.transmissive;if(L.setupLights(),A.isArrayCamera){const de=A.cameras;if(oe.length>0)for(let Se=0,Ae=de.length;Se<Ae;Se++){const Me=de[Se];gi(ce,oe,l,Me)}Le&&ne.render(l);for(let Se=0,Ae=de.length;Se<Ae;Se++){const Me=de[Se];_i(D,l,Me,Me.viewport)}}else oe.length>0&&gi(ce,oe,l,A),Le&&ne.render(l),_i(D,l,A)}G!==null&&k===0&&(T.updateMultisampleRenderTarget(G),T.updateRenderTargetMipmap(G)),I&&K.end(f),l.isScene===!0&&l.onAfterRender(f,l,A),le.resetDefaultState(),W=-1,q=null,y.pop(),y.length>0?(L=y[y.length-1],pe===!0&&ue.setGlobalState(f.clippingPlanes,L.state.camera)):L=null,P.pop(),P.length>0?D=P[P.length-1]:D=null};function Nn(l,A,F,I){if(l.visible===!1)return;if(l.layers.test(A.layers)){if(l.isGroup)F=l.renderOrder;else if(l.isLOD)l.autoUpdate===!0&&l.update(A);else if(l.isLight)L.pushLight(l),l.castShadow&&L.pushShadow(l);else if(l.isSprite){if(!l.frustumCulled||Pe.intersectsSprite(l)){I&&He.setFromMatrixPosition(l.matrixWorld).applyMatrix4(dt);const ce=te.update(l),oe=l.material;oe.visible&&D.push(l,ce,oe,F,He.z,null)}}else if((l.isMesh||l.isLine||l.isPoints)&&(!l.frustumCulled||Pe.intersectsObject(l))){const ce=te.update(l),oe=l.material;if(I&&(l.boundingSphere!==void 0?(l.boundingSphere===null&&l.computeBoundingSphere(),He.copy(l.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),He.copy(ce.boundingSphere.center)),He.applyMatrix4(l.matrixWorld).applyMatrix4(dt)),Array.isArray(oe)){const de=ce.groups;for(let Se=0,Ae=de.length;Se<Ae;Se++){const Me=de[Se],we=oe[Me.materialIndex];we&&we.visible&&D.push(l,ce,we,F,He.z,Me)}}else oe.visible&&D.push(l,ce,oe,F,He.z,null)}}const ae=l.children;for(let ce=0,oe=ae.length;ce<oe;ce++)Nn(ae[ce],A,F,I)}function _i(l,A,F,I){const{opaque:w,transmissive:ae,transparent:ce}=l;L.setupLightsView(F),pe===!0&&ue.setGlobalState(f.clippingPlanes,F),I&&me.viewport(B.copy(I)),w.length>0&&gn(w,A,F),ae.length>0&&gn(ae,A,F),ce.length>0&&gn(ce,A,F),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function gi(l,A,F,I){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[I.id]===void 0){const we=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[I.id]=new wt(1,1,{generateMipmaps:!0,type:we?Ft:Ct,minFilter:ln,samples:qe.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const ae=L.state.transmissionRenderTarget[I.id],ce=I.viewport||B;ae.setSize(ce.z*f.transmissionResolutionScale,ce.w*f.transmissionResolutionScale);const oe=f.getRenderTarget(),de=f.getActiveCubeFace(),Se=f.getActiveMipmapLevel();f.setRenderTarget(ae),f.getClearColor(xe),ge=f.getClearAlpha(),ge<1&&f.setClearColor(16777215,.5),f.clear(),Le&&ne.render(F);const Ae=f.toneMapping;f.toneMapping=Pt;const Me=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),L.setupLightsView(I),pe===!0&&ue.setGlobalState(f.clippingPlanes,I),gn(l,F,I),T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let ze=0,nt=A.length;ze<nt;ze++){const it=A[ze],{object:Ye,geometry:Te,material:ke,group:Fe}=it;if(ke.side===Lt&&Ye.layers.test(I.layers)){const vt=ke.side;ke.side=Tt,ke.needsUpdate=!0,vi(Ye,F,I,Te,ke,Fe),ke.side=vt,ke.needsUpdate=!0,we=!0}}we===!0&&(T.updateMultisampleRenderTarget(ae),T.updateRenderTargetMipmap(ae))}f.setRenderTarget(oe,de,Se),f.setClearColor(xe,ge),Me!==void 0&&(I.viewport=Me),f.toneMapping=Ae}function gn(l,A,F){const I=A.isScene===!0?A.overrideMaterial:null;for(let w=0,ae=l.length;w<ae;w++){const ce=l[w],{object:oe,geometry:de,group:Se}=ce;let Ae=ce.material;Ae.allowOverride===!0&&I!==null&&(Ae=I),oe.layers.test(F.layers)&&vi(oe,A,F,de,Ae,Se)}}function vi(l,A,F,I,w,ae){l.onBeforeRender(f,A,F,I,w,ae),l.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,l.matrixWorld),l.normalMatrix.getNormalMatrix(l.modelViewMatrix),w.onBeforeRender(f,A,F,I,l,ae),w.transparent===!0&&w.side===Lt&&w.forceSinglePass===!1?(w.side=Tt,w.needsUpdate=!0,f.renderBufferDirect(F,A,I,w,l,ae),w.side=un,w.needsUpdate=!0,f.renderBufferDirect(F,A,I,w,l,ae),w.side=Lt):f.renderBufferDirect(F,A,I,w,l,ae),l.onAfterRender(f,A,F,I,w,ae)}function vn(l,A,F){A.isScene!==!0&&(A=Xe);const I=a.get(l),w=L.state.lights,ae=L.state.shadowsArray,ce=w.state.version,oe=he.getParameters(l,w.state,ae,A,F),de=he.getProgramCacheKey(oe);let Se=I.programs;I.environment=l.isMeshStandardMaterial?A.environment:null,I.fog=A.fog,I.envMap=(l.isMeshStandardMaterial?Y:H).get(l.envMap||I.environment),I.envMapRotation=I.environment!==null&&l.envMap===null?A.environmentRotation:l.envMapRotation,Se===void 0&&(l.addEventListener("dispose",At),Se=new Map,I.programs=Se);let Ae=Se.get(de);if(Ae!==void 0){if(I.currentProgram===Ae&&I.lightsStateVersion===ce)return Ei(l,oe),Ae}else oe.uniforms=he.getUniforms(l),l.onBeforeCompile(oe,f),Ae=he.acquireProgram(oe,de),Se.set(de,Ae),I.uniforms=oe.uniforms;const Me=I.uniforms;return(!l.isShaderMaterial&&!l.isRawShaderMaterial||l.clipping===!0)&&(Me.clippingPlanes=ue.uniform),Ei(l,oe),I.needsLights=gr(l),I.lightsStateVersion=ce,I.needsLights&&(Me.ambientLightColor.value=w.state.ambient,Me.lightProbe.value=w.state.probe,Me.directionalLights.value=w.state.directional,Me.directionalLightShadows.value=w.state.directionalShadow,Me.spotLights.value=w.state.spot,Me.spotLightShadows.value=w.state.spotShadow,Me.rectAreaLights.value=w.state.rectArea,Me.ltc_1.value=w.state.rectAreaLTC1,Me.ltc_2.value=w.state.rectAreaLTC2,Me.pointLights.value=w.state.point,Me.pointLightShadows.value=w.state.pointShadow,Me.hemisphereLights.value=w.state.hemi,Me.directionalShadowMap.value=w.state.directionalShadowMap,Me.directionalShadowMatrix.value=w.state.directionalShadowMatrix,Me.spotShadowMap.value=w.state.spotShadowMap,Me.spotLightMatrix.value=w.state.spotLightMatrix,Me.spotLightMap.value=w.state.spotLightMap,Me.pointShadowMap.value=w.state.pointShadowMap,Me.pointShadowMatrix.value=w.state.pointShadowMatrix),I.currentProgram=Ae,I.uniformsList=null,Ae}function Si(l){if(l.uniformsList===null){const A=l.currentProgram.getUniforms();l.uniformsList=Rn.seqWithValue(A.seq,l.uniforms)}return l.uniformsList}function Ei(l,A){const F=a.get(l);F.outputColorSpace=A.outputColorSpace,F.batching=A.batching,F.batchingColor=A.batchingColor,F.instancing=A.instancing,F.instancingColor=A.instancingColor,F.instancingMorph=A.instancingMorph,F.skinning=A.skinning,F.morphTargets=A.morphTargets,F.morphNormals=A.morphNormals,F.morphColors=A.morphColors,F.morphTargetsCount=A.morphTargetsCount,F.numClippingPlanes=A.numClippingPlanes,F.numIntersection=A.numClipIntersection,F.vertexAlphas=A.vertexAlphas,F.vertexTangents=A.vertexTangents,F.toneMapping=A.toneMapping}function mr(l,A,F,I,w){A.isScene!==!0&&(A=Xe),T.resetTextureUnits();const ae=A.fog,ce=I.isMeshStandardMaterial?A.environment:null,oe=G===null?f.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ln,de=(I.isMeshStandardMaterial?Y:H).get(I.envMap||ce),Se=I.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ae=!!F.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Me=!!F.morphAttributes.position,we=!!F.morphAttributes.normal,ze=!!F.morphAttributes.color;let nt=Pt;I.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(nt=f.toneMapping);const it=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ye=it!==void 0?it.length:0,Te=a.get(I),ke=L.state.lights;if(pe===!0&&(Ne===!0||l!==q)){const ut=l===q&&I.id===W;ue.setState(I,l,ut)}let Fe=!1;I.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ke.state.version||Te.outputColorSpace!==oe||w.isBatchedMesh&&Te.batching===!1||!w.isBatchedMesh&&Te.batching===!0||w.isBatchedMesh&&Te.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&Te.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&Te.instancing===!1||!w.isInstancedMesh&&Te.instancing===!0||w.isSkinnedMesh&&Te.skinning===!1||!w.isSkinnedMesh&&Te.skinning===!0||w.isInstancedMesh&&Te.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&Te.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&Te.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&Te.instancingMorph===!1&&w.morphTexture!==null||Te.envMap!==de||I.fog===!0&&Te.fog!==ae||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ue.numPlanes||Te.numIntersection!==ue.numIntersection)||Te.vertexAlphas!==Se||Te.vertexTangents!==Ae||Te.morphTargets!==Me||Te.morphNormals!==we||Te.morphColors!==ze||Te.toneMapping!==nt||Te.morphTargetsCount!==Ye)&&(Fe=!0):(Fe=!0,Te.__version=I.version);let vt=Te.currentProgram;Fe===!0&&(vt=vn(I,A,w));let Yt=!1,St=!1,nn=!1;const $e=vt.getUniforms(),pt=Te.uniforms;if(me.useProgram(vt.program)&&(Yt=!0,St=!0,nn=!0),I.id!==W&&(W=I.id,St=!0),Yt||q!==l){me.buffers.depth.getReversed()&&l.reversedDepth!==!0&&(l._reversedDepth=!0,l.updateProjectionMatrix()),$e.setValue(v,"projectionMatrix",l.projectionMatrix),$e.setValue(v,"viewMatrix",l.matrixWorldInverse);const ht=$e.map.cameraPosition;ht!==void 0&&ht.setValue(v,ye.setFromMatrixPosition(l.matrixWorld)),qe.logarithmicDepthBuffer&&$e.setValue(v,"logDepthBufFC",2/(Math.log(l.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&$e.setValue(v,"isOrthographic",l.isOrthographicCamera===!0),q!==l&&(q=l,St=!0,nn=!0)}if(Te.needsLights&&(ke.state.directionalShadowMap.length>0&&$e.setValue(v,"directionalShadowMap",ke.state.directionalShadowMap,T),ke.state.spotShadowMap.length>0&&$e.setValue(v,"spotShadowMap",ke.state.spotShadowMap,T),ke.state.pointShadowMap.length>0&&$e.setValue(v,"pointShadowMap",ke.state.pointShadowMap,T)),w.isSkinnedMesh){$e.setOptional(v,w,"bindMatrix"),$e.setOptional(v,w,"bindMatrixInverse");const ut=w.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),$e.setValue(v,"boneTexture",ut.boneTexture,T))}w.isBatchedMesh&&($e.setOptional(v,w,"batchingTexture"),$e.setValue(v,"batchingTexture",w._matricesTexture,T),$e.setOptional(v,w,"batchingIdTexture"),$e.setValue(v,"batchingIdTexture",w._indirectTexture,T),$e.setOptional(v,w,"batchingColorTexture"),w._colorsTexture!==null&&$e.setValue(v,"batchingColorTexture",w._colorsTexture,T));const Et=F.morphAttributes;if((Et.position!==void 0||Et.normal!==void 0||Et.color!==void 0)&&Ue.update(w,F,vt),(St||Te.receiveShadow!==w.receiveShadow)&&(Te.receiveShadow=w.receiveShadow,$e.setValue(v,"receiveShadow",w.receiveShadow)),I.isMeshGouraudMaterial&&I.envMap!==null&&(pt.envMap.value=de,pt.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),I.isMeshStandardMaterial&&I.envMap===null&&A.environment!==null&&(pt.envMapIntensity.value=A.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=Ud()),St&&($e.setValue(v,"toneMappingExposure",f.toneMappingExposure),Te.needsLights&&_r(pt,nn),ae&&I.fog===!0&&be.refreshFogUniforms(pt,ae),be.refreshMaterialUniforms(pt,I,Ie,Be,L.state.transmissionRenderTarget[l.id]),Rn.upload(v,Si(Te),pt,T)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Rn.upload(v,Si(Te),pt,T),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&$e.setValue(v,"center",w.center),$e.setValue(v,"modelViewMatrix",w.modelViewMatrix),$e.setValue(v,"normalMatrix",w.normalMatrix),$e.setValue(v,"modelMatrix",w.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const ut=I.uniformsGroups;for(let ht=0,Fn=ut.length;ht<Fn;ht++){const Ht=ut[ht];$.update(Ht,vt),$.bind(Ht,vt)}}return vt}function _r(l,A){l.ambientLightColor.needsUpdate=A,l.lightProbe.needsUpdate=A,l.directionalLights.needsUpdate=A,l.directionalLightShadows.needsUpdate=A,l.pointLights.needsUpdate=A,l.pointLightShadows.needsUpdate=A,l.spotLights.needsUpdate=A,l.spotLightShadows.needsUpdate=A,l.rectAreaLights.needsUpdate=A,l.hemisphereLights.needsUpdate=A}function gr(l){return l.isMeshLambertMaterial||l.isMeshToonMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isShadowMaterial||l.isShaderMaterial&&l.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(l,A,F){const I=a.get(l);I.__autoAllocateDepthBuffer=l.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),a.get(l.texture).__webglTexture=A,a.get(l.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:F,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(l,A){const F=a.get(l);F.__webglFramebuffer=A,F.__useDefaultFramebuffer=A===void 0};const vr=v.createFramebuffer();this.setRenderTarget=function(l,A=0,F=0){G=l,U=A,k=F;let I=null,w=!1,ae=!1;if(l){const oe=a.get(l);if(oe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(v.FRAMEBUFFER,oe.__webglFramebuffer),B.copy(l.viewport),V.copy(l.scissor),Q=l.scissorTest,me.viewport(B),me.scissor(V),me.setScissorTest(Q),W=-1;return}else if(oe.__webglFramebuffer===void 0)T.setupRenderTarget(l);else if(oe.__hasExternalTextures)T.rebindTextures(l,a.get(l.texture).__webglTexture,a.get(l.depthTexture).__webglTexture);else if(l.depthBuffer){const Ae=l.depthTexture;if(oe.__boundDepthTexture!==Ae){if(Ae!==null&&a.has(Ae)&&(l.width!==Ae.image.width||l.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(l)}}const de=l.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(ae=!0);const Se=a.get(l).__webglFramebuffer;l.isWebGLCubeRenderTarget?(Array.isArray(Se[A])?I=Se[A][F]:I=Se[A],w=!0):l.samples>0&&T.useMultisampledRTT(l)===!1?I=a.get(l).__webglMultisampledFramebuffer:Array.isArray(Se)?I=Se[F]:I=Se,B.copy(l.viewport),V.copy(l.scissor),Q=l.scissorTest}else B.copy(z).multiplyScalar(Ie).floor(),V.copy(Z).multiplyScalar(Ie).floor(),Q=fe;if(F!==0&&(I=vr),me.bindFramebuffer(v.FRAMEBUFFER,I)&&me.drawBuffers(l,I),me.viewport(B),me.scissor(V),me.setScissorTest(Q),w){const oe=a.get(l.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+A,oe.__webglTexture,F)}else if(ae){const oe=A;for(let de=0;de<l.textures.length;de++){const Se=a.get(l.textures[de]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+de,Se.__webglTexture,F,oe)}}else if(l!==null&&F!==0){const oe=a.get(l.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,oe.__webglTexture,F)}W=-1},this.readRenderTargetPixels=function(l,A,F,I,w,ae,ce,oe=0){if(!(l&&l.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=a.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&ce!==void 0&&(de=de[ce]),de){me.bindFramebuffer(v.FRAMEBUFFER,de);try{const Se=l.textures[oe],Ae=Se.format,Me=Se.type;if(!qe.textureFormatReadable(Ae)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Me)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=l.width-I&&F>=0&&F<=l.height-w&&(l.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+oe),v.readPixels(A,F,I,w,J.convert(Ae),J.convert(Me),ae))}finally{const Se=G!==null?a.get(G).__webglFramebuffer:null;me.bindFramebuffer(v.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(l,A,F,I,w,ae,ce,oe=0){if(!(l&&l.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=a.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&ce!==void 0&&(de=de[ce]),de)if(A>=0&&A<=l.width-I&&F>=0&&F<=l.height-w){me.bindFramebuffer(v.FRAMEBUFFER,de);const Se=l.textures[oe],Ae=Se.format,Me=Se.type;if(!qe.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,we),v.bufferData(v.PIXEL_PACK_BUFFER,ae.byteLength,v.STREAM_READ),l.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+oe),v.readPixels(A,F,I,w,J.convert(Ae),J.convert(Me),0);const ze=G!==null?a.get(G).__webglFramebuffer:null;me.bindFramebuffer(v.FRAMEBUFFER,ze);const nt=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Ar(v,nt,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,we),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,ae),v.deleteBuffer(we),v.deleteSync(nt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(l,A=null,F=0){const I=Math.pow(2,-F),w=Math.floor(l.image.width*I),ae=Math.floor(l.image.height*I),ce=A!==null?A.x:0,oe=A!==null?A.y:0;T.setTexture2D(l,0),v.copyTexSubImage2D(v.TEXTURE_2D,F,0,0,ce,oe,w,ae),me.unbindTexture()};const Sr=v.createFramebuffer(),Er=v.createFramebuffer();this.copyTextureToTexture=function(l,A,F=null,I=null,w=0,ae=null){ae===null&&(w!==0?($n("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=w,w=0):ae=0);let ce,oe,de,Se,Ae,Me,we,ze,nt;const it=l.isCompressedTexture?l.mipmaps[ae]:l.image;if(F!==null)ce=F.max.x-F.min.x,oe=F.max.y-F.min.y,de=F.isBox3?F.max.z-F.min.z:1,Se=F.min.x,Ae=F.min.y,Me=F.isBox3?F.min.z:0;else{const Et=Math.pow(2,-w);ce=Math.floor(it.width*Et),oe=Math.floor(it.height*Et),l.isDataArrayTexture?de=it.depth:l.isData3DTexture?de=Math.floor(it.depth*Et):de=1,Se=0,Ae=0,Me=0}I!==null?(we=I.x,ze=I.y,nt=I.z):(we=0,ze=0,nt=0);const Ye=J.convert(A.format),Te=J.convert(A.type);let ke;A.isData3DTexture?(T.setTexture3D(A,0),ke=v.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(T.setTexture2DArray(A,0),ke=v.TEXTURE_2D_ARRAY):(T.setTexture2D(A,0),ke=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,A.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,A.unpackAlignment);const Fe=v.getParameter(v.UNPACK_ROW_LENGTH),vt=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Yt=v.getParameter(v.UNPACK_SKIP_PIXELS),St=v.getParameter(v.UNPACK_SKIP_ROWS),nn=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,it.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,it.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Se),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ae),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Me);const $e=l.isDataArrayTexture||l.isData3DTexture,pt=A.isDataArrayTexture||A.isData3DTexture;if(l.isDepthTexture){const Et=a.get(l),ut=a.get(A),ht=a.get(Et.__renderTarget),Fn=a.get(ut.__renderTarget);me.bindFramebuffer(v.READ_FRAMEBUFFER,ht.__webglFramebuffer),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Ht=0;Ht<de;Ht++)$e&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,a.get(l).__webglTexture,w,Me+Ht),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,a.get(A).__webglTexture,ae,nt+Ht)),v.blitFramebuffer(Se,Ae,ce,oe,we,ze,ce,oe,v.DEPTH_BUFFER_BIT,v.NEAREST);me.bindFramebuffer(v.READ_FRAMEBUFFER,null),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(w!==0||l.isRenderTargetTexture||a.has(l)){const Et=a.get(l),ut=a.get(A);me.bindFramebuffer(v.READ_FRAMEBUFFER,Sr),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,Er);for(let ht=0;ht<de;ht++)$e?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Et.__webglTexture,w,Me+ht):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Et.__webglTexture,w),pt?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ut.__webglTexture,ae,nt+ht):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,ut.__webglTexture,ae),w!==0?v.blitFramebuffer(Se,Ae,ce,oe,we,ze,ce,oe,v.COLOR_BUFFER_BIT,v.NEAREST):pt?v.copyTexSubImage3D(ke,ae,we,ze,nt+ht,Se,Ae,ce,oe):v.copyTexSubImage2D(ke,ae,we,ze,Se,Ae,ce,oe);me.bindFramebuffer(v.READ_FRAMEBUFFER,null),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else pt?l.isDataTexture||l.isData3DTexture?v.texSubImage3D(ke,ae,we,ze,nt,ce,oe,de,Ye,Te,it.data):A.isCompressedArrayTexture?v.compressedTexSubImage3D(ke,ae,we,ze,nt,ce,oe,de,Ye,it.data):v.texSubImage3D(ke,ae,we,ze,nt,ce,oe,de,Ye,Te,it):l.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,ae,we,ze,ce,oe,Ye,Te,it.data):l.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,ae,we,ze,it.width,it.height,Ye,it.data):v.texSubImage2D(v.TEXTURE_2D,ae,we,ze,ce,oe,Ye,Te,it);v.pixelStorei(v.UNPACK_ROW_LENGTH,Fe),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,vt),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Yt),v.pixelStorei(v.UNPACK_SKIP_ROWS,St),v.pixelStorei(v.UNPACK_SKIP_IMAGES,nn),ae===0&&A.generateMipmaps&&v.generateMipmap(ke),me.unbindTexture()},this.initRenderTarget=function(l){a.get(l).__webglFramebuffer===void 0&&T.setupRenderTarget(l)},this.initTexture=function(l){l.isCubeTexture?T.setTextureCube(l,0):l.isData3DTexture?T.setTexture3D(l,0):l.isDataArrayTexture||l.isCompressedArrayTexture?T.setTexture2DArray(l,0):T.setTexture2D(l,0),me.unbindTexture()},this.resetState=function(){U=0,k=0,G=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}const ya={type:"change"},ui={type:"start"},dr={type:"end"},Mn=new No,Na=new Ga,wd=Math.cos(70*Fo.DEG2RAD),lt=new Re,mt=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zn=1e-6;class Kd extends yo{constructor(n,t=null){super(n,t),this.state=We.NONE,this.target=new Re,this.cursor=new Re,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:jt.ROTATE,MIDDLE:jt.DOLLY,RIGHT:jt.PAN},this.touches={ONE:$t.ROTATE,TWO:$t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Re,this._lastQuaternion=new ca,this._lastTargetPosition=new Re,this._quat=new ca().setFromUnitVectors(n.up,new Re(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fa,this._sphericalDelta=new fa,this._scale=1,this._panOffset=new Re,this._rotateStart=new Je,this._rotateEnd=new Je,this._rotateDelta=new Je,this._panStart=new Je,this._panEnd=new Je,this._panDelta=new Je,this._dollyStart=new Je,this._dollyEnd=new Je,this._dollyDelta=new Je,this._dollyDirection=new Re,this._mouse=new Je,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yd.bind(this),this._onPointerDown=Id.bind(this),this._onPointerUp=Nd.bind(this),this._onContextMenu=kd.bind(this),this._onMouseWheel=Bd.bind(this),this._onKeyDown=Gd.bind(this),this._onTouchStart=Hd.bind(this),this._onTouchMove=Vd.bind(this),this._onMouseDown=Fd.bind(this),this._onMouseMove=Od.bind(this),this._interceptControlDown=zd.bind(this),this._interceptControlUp=Wd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ya),this.update(),this.state=We.NONE}update(n=null){const t=this.object.position;lt.copy(t).sub(this.target),lt.applyQuaternion(this._quat),this._spherical.setFromVector3(lt),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mt:i>Math.PI&&(i-=mt),s<-Math.PI?s+=mt:s>Math.PI&&(s-=mt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=u!=this._spherical.radius}if(lt.setFromSpherical(this._spherical),lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const c=lt.length();u=this._clampDistance(c*this._scale);const E=c-u;this.object.position.addScaledVector(this._dollyDirection,E),this.object.updateMatrixWorld(),r=!!E}else if(this.object.isOrthographicCamera){const c=new Re(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const E=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=E!==this.object.zoom;const m=new Re(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(c),this.object.updateMatrixWorld(),u=lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Mn.origin.copy(this.object.position),Mn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mn.direction))<wd?this.object.lookAt(this.target):(Na.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mn.intersectPlane(Na,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zn||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zn||this._lastTargetPosition.distanceToSquared(this.target)>Zn?(this.dispatchEvent(ya),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?mt/60*this.autoRotateSpeed*n:mt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){lt.setFromMatrixColumn(t,0),lt.multiplyScalar(-n),this._panOffset.add(lt)}_panUp(n,t){this.screenSpacePanning===!0?lt.setFromMatrixColumn(t,1):(lt.setFromMatrixColumn(t,0),lt.crossVectors(this.object.up,lt)),lt.multiplyScalar(n),this._panOffset.add(lt)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;lt.copy(s).sub(this.target);let r=lt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=n-i.left,r=t-i.top,u=i.width,c=i.height;this._mouse.x=s/u*2-1,this._mouse.y=-(r/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(mt*this._rotateDelta.x/t.clientHeight),this._rotateUp(mt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-mt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),s=.5*(n.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),s=.5*(n.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,s=n.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),s=.5*(n.pageX+i.x),r=.5*(n.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(mt*this._rotateDelta.x/t.clientHeight),this._rotateUp(mt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),s=.5*(n.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,s=n.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(n.pageX+t.x)*.5,c=(n.pageY+t.y)*.5;this._updateZoomParameters(u,c)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new Je,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Id(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function yd(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Nd(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dr),this.state=We.NONE;break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Fd(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case jt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=We.DOLLY;break;case jt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=We.ROTATE}break;case jt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(ui)}function Od(e){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Bd(e){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(e.preventDefault(),this.dispatchEvent(ui),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(dr))}function Gd(e){this.enabled!==!1&&this._handleKeyDown(e)}function Hd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case $t.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=We.TOUCH_ROTATE;break;case $t.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case $t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=We.TOUCH_DOLLY_PAN;break;case $t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(ui)}function Vd(e){switch(this._trackPointer(e),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=We.NONE}}function kd(e){this.enabled!==!1&&e.preventDefault()}function zd(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wd(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qd(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},u={},c=e[0].morphTargetsRelative,E=new _n;let m=0;for(let x=0;x<e.length;++x){const _=e[x];let S=0;if(t!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in _.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(_.attributes[g]),S++}if(S!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of attributes."),null;if(c!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in _.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+".  .morphAttributes must be consistent throughout all geometries."),null;u[g]===void 0&&(u[g]=[]),u[g].push(_.morphAttributes[g])}if(n){let g;if(t)g=_.index.count;else if(_.attributes.position!==void 0)g=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". The geometry must have either an index or a position attribute"),null;E.addGroup(m,g,x),m+=g}}if(t){let x=0;const _=[];for(let S=0;S<e.length;++S){const g=e[S].index;for(let N=0;N<g.count;++N)_.push(g.getX(N)+x);x+=e[S].attributes.position.count}E.setIndex(_)}for(const x in r){const _=Fa(r[x]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" attribute."),null;E.setAttribute(x,_)}for(const x in u){const _=u[x][0].length;if(_===0)break;E.morphAttributes=E.morphAttributes||{},E.morphAttributes[x]=[];for(let S=0;S<_;++S){const g=[];for(let R=0;R<u[x].length;++R)g.push(u[x][R][S]);const N=Fa(g);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" morphAttribute."),null;E.morphAttributes[x].push(N)}}return E}function Fa(e){let n,t,i,s=-1,r=0;for(let m=0;m<e.length;++m){const x=e[m];if(n===void 0&&(n=x.array.constructor),n!==x.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=x.itemSize),t!==x.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=x.normalized),i!==x.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=x.gpuType),s!==x.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=x.count*t}const u=new n(r),c=new dn(u,t,i);let E=0;for(let m=0;m<e.length;++m){const x=e[m];if(x.isInterleavedBufferAttribute){const _=E/t;for(let S=0,g=x.count;S<g;S++)for(let N=0;N<t;N++){const R=x.getComponent(S,N);c.setComponent(S+_,N,R)}}else u.set(x.array,E);E+=x.count*t}return s!==void 0&&(c.gpuType=s),c}const sn=new Re;function xt(e,n,t,i,s,r){const u=2*Math.PI*s/4,c=Math.max(r-2*s,0),E=Math.PI/4;sn.copy(n),sn[i]=0,sn.normalize();const m=.5*u/(u+c),x=1-sn.angleTo(e)/E;return Math.sign(sn[t])===1?x*m:c/(u+c)+m+m*(1-x)}class ur extends di{constructor(n=1,t=1,i=1,s=2,r=.1){const u=s*2+1;if(r=Math.min(n/2,t/2,i/2,r),super(1,1,1,u,u,u),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:s,radius:r},u===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const E=new Re,m=new Re,x=new Re(n,t,i).divideScalar(2).subScalar(r),_=this.attributes.position.array,S=this.attributes.normal.array,g=this.attributes.uv.array,N=_.length/6,R=new Re,d=.5/u;for(let o=0,b=0;o<_.length;o+=3,b+=2)switch(E.fromArray(_,o),m.copy(E),m.x-=Math.sign(m.x)*d,m.y-=Math.sign(m.y)*d,m.z-=Math.sign(m.z)*d,m.normalize(),_[o+0]=x.x*Math.sign(E.x)+m.x*r,_[o+1]=x.y*Math.sign(E.y)+m.y*r,_[o+2]=x.z*Math.sign(E.z)+m.z*r,S[o+0]=m.x,S[o+1]=m.y,S[o+2]=m.z,Math.floor(o/N)){case 0:R.set(1,0,0),g[b+0]=xt(R,m,"z","y",r,i),g[b+1]=1-xt(R,m,"y","z",r,t);break;case 1:R.set(-1,0,0),g[b+0]=1-xt(R,m,"z","y",r,i),g[b+1]=1-xt(R,m,"y","z",r,t);break;case 2:R.set(0,1,0),g[b+0]=1-xt(R,m,"x","z",r,n),g[b+1]=xt(R,m,"z","x",r,i);break;case 3:R.set(0,-1,0),g[b+0]=1-xt(R,m,"x","z",r,n),g[b+1]=1-xt(R,m,"z","x",r,i);break;case 4:R.set(0,0,1),g[b+0]=1-xt(R,m,"x","y",r,n),g[b+1]=1-xt(R,m,"y","x",r,t);break;case 5:R.set(0,0,-1),g[b+0]=xt(R,m,"x","y",r,n),g[b+1]=1-xt(R,m,"y","x",r,t);break}}static fromJSON(n){return new ur(n.width,n.height,n.depth,n.segments,n.radius)}}export{Kd as O,ur as R,Yd as W,qd as m};
