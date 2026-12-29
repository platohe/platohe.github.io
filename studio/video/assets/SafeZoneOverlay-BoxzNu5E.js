var v=Object.defineProperty;var b=(t,n,e)=>n in t?v(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e;var h=(t,n,e)=>b(t,typeof n!="symbol"?n+"":n,e);import{a as x,j as m,m as y,ao as R}from"./vendor-fluent-B9tRuRe6.js";async function w(t){return new Promise(n=>{const e=document.createElement("video");e.preload="metadata",e.src=URL.createObjectURL(t);const a=setTimeout(()=>{URL.revokeObjectURL(e.src),n(null)},5e3);e.addEventListener("loadedmetadata",()=>{clearTimeout(a);const o={duration:e.duration||0,width:e.videoWidth||0,height:e.videoHeight||0,aspectRatio:e.videoWidth&&e.videoHeight?e.videoWidth/e.videoHeight:null,type:"video",fileSize:t.size,fileName:t.name,fileExtension:t.name.split(".").pop().toLowerCase(),mimeType:t.type};URL.revokeObjectURL(e.src),n(o)}),e.addEventListener("error",()=>{clearTimeout(a),URL.revokeObjectURL(e.src),n(null)})})}async function k(t){return new Promise(n=>{const e=document.createElement("audio");e.preload="metadata",e.src=URL.createObjectURL(t);const a=setTimeout(()=>{URL.revokeObjectURL(e.src),n(null)},5e3);e.addEventListener("loadedmetadata",()=>{clearTimeout(a);const o={duration:e.duration||0,type:"audio",fileSize:t.size,fileName:t.name,fileExtension:t.name.split(".").pop().toLowerCase(),mimeType:t.type,sampleRate:null,channels:null};URL.revokeObjectURL(e.src),n(o)}),e.addEventListener("error",()=>{clearTimeout(a),URL.revokeObjectURL(e.src),n(null)})})}async function S(t){return new Promise(n=>{const e=new Image;e.src=URL.createObjectURL(t);const a=setTimeout(()=>{URL.revokeObjectURL(e.src),n(null)},5e3);e.addEventListener("load",()=>{clearTimeout(a);const o={width:e.width||0,height:e.height||0,aspectRatio:e.width&&e.height?e.width/e.height:null,type:"image",fileSize:t.size,fileName:t.name,fileExtension:t.name.split(".").pop().toLowerCase(),mimeType:t.type};URL.revokeObjectURL(e.src),n(o)}),e.addEventListener("error",()=>{clearTimeout(a),URL.revokeObjectURL(e.src),n(null)})})}async function M(t,n){if(!t)return null;switch(n){case"video":return w(t);case"audio":return k(t);case"image":return S(t);default:return null}}function j(t){if(!t)return"unknown";const n=t.name.split(".").pop().toLowerCase(),e=t.type,a=["mp4","avi","mkv","mov","wmv","flv","webm","m4v","mpg","mpeg","m2v","mts","ts","vob","ogv","3gp","mxf"],o=["video/mp4","video/avi","video/x-matroska","video/quicktime","video/x-ms-wmv","video/x-flv","video/webm","video/mpeg","video/3gpp","video/ogg"];if(a.includes(n)||o.some(l=>e.startsWith(l)))return"video";const c=["mp3","wav","ogg","flac","aac","wma","m4a","opus","aiff","au","ra","amr"],r=["audio/mpeg","audio/wav","audio/ogg","audio/flac","audio/aac","audio/x-ms-wma","audio/mp4","audio/opus","audio/aiff","audio/basic"];if(c.includes(n)||r.some(l=>e.startsWith(l)))return"audio";const i=["jpg","jpeg","png","gif","bmp","webp","ico","tiff","tif","raw","svg","avif","heic","heif"],s=["image/jpeg","image/png","image/gif","image/bmp","image/webp","image/x-icon","image/tiff","image/svg+xml","image/avif","image/heic","image/heif"];return i.includes(n)||s.some(l=>e.startsWith(l))?"image":"unknown"}const f={tiktok:{id:"tiktok",name:"TikTok",description:"9:16 vertical video for TikTok",width:1080,height:1920,aspectRatio:"9:16",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:960,height:1820},maxDuration:60,recommendedDuration:[15,30,60]},instagram_reels:{id:"instagram_reels",name:"Instagram Reels",description:"9:16 vertical video for Instagram Reels",width:1080,height:1920,aspectRatio:"9:16",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:960,height:1820},maxDuration:90,recommendedDuration:[15,30,60]},youtube_shorts:{id:"youtube_shorts",name:"YouTube Shorts",description:"9:16 vertical video for YouTube Shorts",width:1080,height:1920,aspectRatio:"9:16",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:960,height:1820},maxDuration:60,recommendedDuration:[15,30,60]},youtube_standard:{id:"youtube_standard",name:"YouTube Standard",description:"16:9 horizontal video for YouTube",width:1920,height:1080,aspectRatio:"16:9",frameRate:30,bitrate:"12000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"192k",safeZones:{top:50,bottom:50,left:60,right:60,width:1800,height:980},maxDuration:null,recommendedDuration:[300,600,1200]},instagram_story:{id:"instagram_story",name:"Instagram Story",description:"9:16 vertical video for Instagram Stories",width:1080,height:1920,aspectRatio:"9:16",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:960,height:1820},maxDuration:15,recommendedDuration:[5,10,15]},facebook_reel:{id:"facebook_reel",name:"Facebook Reel",description:"9:16 vertical video for Facebook Reels",width:1080,height:1920,aspectRatio:"9:16",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:960,height:1820},maxDuration:90,recommendedDuration:[15,30,60]},linkedin_video:{id:"linkedin_video",name:"LinkedIn Video",description:"16:9 or 1:1 video for LinkedIn",width:1920,height:1080,aspectRatio:"16:9",frameRate:30,bitrate:"10000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:1800,height:980},maxDuration:600,recommendedDuration:[60,180,300]},twitter_x:{id:"twitter_x",name:"X (Twitter) Video",description:"16:9 or 1:1 video for X/Twitter",width:1920,height:1080,aspectRatio:"16:9",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:1800,height:980},maxDuration:140,recommendedDuration:[30,60,90]},snapchat:{id:"snapchat",name:"Snapchat",description:"9:16 vertical video for Snapchat",width:1080,height:1920,aspectRatio:"9:16",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:960,height:1820},maxDuration:60,recommendedDuration:[10,15,30]},pinterest:{id:"pinterest",name:"Pinterest",description:"16:9 or 1:1 video for Pinterest",width:1920,height:1080,aspectRatio:"16:9",frameRate:30,bitrate:"8000k",codec:"h264",container:"mp4",audioSampleRate:44100,audioBitrate:"128k",safeZones:{top:50,bottom:50,left:60,right:60,width:1800,height:980},maxDuration:600,recommendedDuration:[15,30,60]},gif_slack:{id:"gif_slack",name:"GIF - Slack",description:"GIF optimized for Slack (under 25MB)",width:480,height:270,aspectRatio:"16:9",frameRate:15,bitrate:"2000k",codec:"gif",container:"gif",audioSampleRate:null,audioBitrate:null,safeZones:null,maxDuration:30,recommendedDuration:[5,10,15]},gif_discord:{id:"gif_discord",name:"GIF - Discord",description:"GIF optimized for Discord (under 25MB)",width:640,height:360,aspectRatio:"16:9",frameRate:15,bitrate:"3000k",codec:"gif",container:"gif",audioSampleRate:null,audioBitrate:null,safeZones:null,maxDuration:30,recommendedDuration:[5,10,15]},webp_slack:{id:"webp_slack",name:"WebP - Slack",description:"WebP animated image for Slack (better compression)",width:480,height:270,aspectRatio:"16:9",frameRate:15,bitrate:"1500k",codec:"webp",container:"webp",audioSampleRate:null,audioBitrate:null,safeZones:null,maxDuration:30,recommendedDuration:[5,10,15]},webp_discord:{id:"webp_discord",name:"WebP - Discord",description:"WebP animated image for Discord (better compression)",width:640,height:360,aspectRatio:"16:9",frameRate:15,bitrate:"2500k",codec:"webp",container:"webp",audioSampleRate:null,audioBitrate:null,safeZones:null,maxDuration:30,recommendedDuration:[5,10,15]}};function p(t){return f[t]||null}function A(){return Object.values(f)}function g(t){return Object.values(f).filter(n=>n.aspectRatio===t)}function O(){return g("9:16")}function Z(){return g("16:9")}function E(t,n={}){const e=p(t);return e?{...n,width:e.width,height:e.height,aspectRatio:e.aspectRatio,frameRate:e.frameRate,bitrate:e.bitrate,codec:e.codec,container:e.container,audioSampleRate:e.audioSampleRate,audioBitrate:e.audioBitrate}:n}function C(t,n,e){const a=p(t);if(!a||!a.safeZones)return null;const{safeZones:o}=a,c=n/a.width,r=e/a.height,i=Math.min(c,r);return{x:o.left*i,y:o.top*i,width:o.width*i,height:o.height*i}}const L=`/**
 * Advanced Chroma Key Shader
 *
 * GPU-accelerated chroma key with spill suppression.
 * Replaces the CSS-filter approximation in color/chromaKey.js.
 *
 * Uniform layout (vec4f):
 * - xyz: key color (RGB, 0-1)
 * - w: similarity threshold (0-1, higher = more inclusive)
 *
 * Phase 3.8 — Advanced chroma key.
 */

@group(0) @binding(0) var inputSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;
@group(1) @binding(0) var<uniform> params: vec4f;
// params.xyz = key color (RGB), w = similarity threshold

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) vi: u32) -> VertexOutput {
  var pos = array(
    vec2f(-1.0, -1.0),
    vec2f( 3.0, -1.0),
    vec2f(-1.0,  3.0),
  );
  var uv = array(
    vec2f(0.0, 1.0),
    vec2f(2.0, 1.0),
    vec2f(0.0, -1.0),
  );
  var out: VertexOutput;
  out.position = vec4f(pos[vi], 0.0, 1.0);
  out.uv = uv[vi];
  return out;
}

@fragment
fn fragmentMain(@location(0) uv: vec2f) -> @location(0) vec4f {
  let color = textureSample(inputTexture, inputSampler, uv).rgb;
  let keyColor = params.xyz;
  let threshold = params.w;

  // Distance from key color in RGB space
  let dist = length(color - keyColor);

  // Alpha: transparent where close to key color
  let alpha = 1.0 - smoothstep(0.0, threshold, dist);

  // Spill suppression: reduce green/cyan spill in non-key areas
  // Spill is typically green contamination on edges
  let spillGreen = max(0.0, color.g - color.r);
  let spillCyan = max(0.0, color.g - color.b);
  let spillAmount = max(spillGreen, spillCyan);

  // Apply spill suppression only to semi-transparent areas
  let spillMask = 1.0 - smoothstep(threshold * 0.3, threshold * 1.5, spillAmount);
  let finalColor = color * mix(1.0, spillMask, 1.0 - alpha);

  return vec4f(finalColor, alpha);
}
`,B=`/**
 * Composite Color Shader
 *
 * Combines brightness, saturation, and contrast into a single GPU pass.
 * Reduces texture reads and draw calls by merging three common color operations.
 *
 * Uniform layout (vec4f):
 * - x: brightness (0.0 - 2.0, default 1.0)
 * - y: saturation (0.0 - 3.0, default 1.0)
 * - z: contrast (0.0 - 3.0, default 1.0)
 * - w: unused
 *
 * Phase 1.1 — Render graph optimisation: combined color effect.
 */

@group(0) @binding(0) var inputSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;
@group(1) @binding(0) var<uniform> params: vec4f;
// params.x = brightness, y = saturation, z = contrast, w = unused

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) vi: u32) -> VertexOutput {
  var pos = array(
    vec2f(-1.0, -1.0),
    vec2f( 3.0, -1.0),
    vec2f(-1.0,  3.0),
  );
  var uv = array(
    vec2f(0.0, 1.0),
    vec2f(2.0, 1.0),
    vec2f(0.0, -1.0),
  );
  var out: VertexOutput;
  out.position = vec4f(pos[vi], 0.0, 1.0);
  out.uv = uv[vi];
  return out;
}

@fragment
fn fragmentMain(@location(0) uv: vec2f) -> @location(0) vec4f {
  let color = textureSample(inputTexture, inputSampler, uv).rgb;

  // Brightness
  let brightness = clamp(params.x, 0.0, 2.0);
  let brightColor = color * brightness;

  // Saturation
  let saturation = clamp(params.y, 0.0, 3.0);
  let luminance = dot(brightColor, vec3f(0.299, 0.587, 0.114));
  let satColor = mix(vec3f(luminance), brightColor, saturation);

  // Contrast
  let contrast = clamp(params.z, 0.0, 3.0);
  let finalColor = (satColor - 0.5) * contrast + 0.5;

  return vec4f(finalColor, 1.0);
}
`,T=`/**
 * Color Wheel Shader
 *
 * GPU-accelerated color grading with lift/gamma/gain controls.
 * Applies per-range saturation and offset adjustments.
 *
 * Uniform layout (vec4f):
 * - x: lift saturation multiplier (0-3)
 * - y: gamma saturation multiplier (0-3)
 * - z: gain saturation multiplier (0-3)
 * - w: master mix (0-1, how much to blend graded result)
 *
 * Additional uniforms for color offsets:
 * - vec4f liftColor: RGB offset for shadows
 * - vec4f gammaColor: RGB offset for midtones
 * - vec4f gainColor: RGB offset for highlights
 *
 * Phase 3.2 — Professional color grading.
 */

@group(0) @binding(0) var inputSampler: sampler;
@group(0) @binding(1) var inputTexture: texture_2d<f32>;
@group(1) @binding(0) var<uniform> saturationParams: vec4f;
// x = lift sat, y = gamma sat, z = gain sat, w = master mix

@group(1) @binding(1) var<uniform> liftColor: vec4f;
// RGB offset for shadows

@group(1) @binding(2) var<uniform> gammaColor: vec4f;
// RGB offset for midtones

@group(1) @binding(3) var<uniform> gainColor: vec4f;
// RGB offset for highlights

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vertexMain(@builtin(vertex_index) vi: u32) -> VertexOutput {
  var pos = array(
    vec2f(-1.0, -1.0),
    vec2f( 3.0, -1.0),
    vec2f(-1.0,  3.0),
  );
  var uv = array(
    vec2f(0.0, 1.0),
    vec2f(2.0, 1.0),
    vec2f(0.0, -1.0),
  );
  var out: VertexOutput;
  out.position = vec4f(pos[vi], 0.0, 1.0);
  out.uv = uv[vi];
  return out;
}

// Convert RGB to HSL
fn rgbToHsl(r: f32, g: f32, b: f32) -> vec3f {
  let max = max(max(r, g), b);
  let min = min(min(r, g), b);
  let lum = (max + min) / 2.0;

  var h: f32 = 0.0;
  var s: f32 = 0.0;

  if (max != min) {
    let d = max - min;
    s = select(d / (2.0 - max - min), d / (max + min), lum <= 0.5);

    if (max == r) {
      h = (g - b) / d + select(6.0, 0.0, g < b);
    } else if (max == g) {
      h = (b - r) / d + 2.0;
    } else {
      h = (r - g) / d + 4.0;
    }
    h = h / 6.0;
  }

  return vec3f(h, s, lum);
}

// Convert HSL to RGB
fn hslToRgb(h: f32, s: f32, l: f32) -> vec3f {
  var r: f32;
  var g: f32;
  var b: f32;

  if (s == 0.0) {
    r = l;
    g = l;
    b = l;
  } else {
    let hue2rgb = func(p: f32, q: f32, t: f32) -> f32 {
      var tt = t;
      if (tt < 0.0) tt += 1.0;
      if (tt > 1.0) tt -= 1.0;
      if (tt < 1.0/6.0) return p + (q - p) * 6.0 * tt;
      if (tt < 1.0/2.0) return q;
      if (tt < 2.0/3.0) return p + (q - p) * (2.0/3.0 - tt) * 6.0;
      return p;
    };

    let q = select(l * (1.0 + s), l + s - l * s, l < 0.5);
    let p = 2.0 * l - q;
    r = hue2rgb(p, q, h + 1.0/3.0);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1.0/3.0);
  }

  return vec3f(r, g, b);
}

@fragment
fn fragmentMain(@location(0) uv: vec2f) -> @location(0) vec4f {
  let color = textureSample(inputTexture, inputSampler, uv).rgb;

  // Convert to HSL for per-range processing
  let hsl = rgbToHsl(color.r, color.g, color.b);
  let lum = hsl.z;

  // Determine which range this pixel falls into
  let isInLift = lum < 0.33;
  let isInGamma = lum >= 0.33 && lum < 0.66;
  let isInGain = lum >= 0.66;

  // Apply saturation multipliers based on luminance range
  var sat = hsl.y;
  if (isInLift) {
    sat *= saturationParams.x;
  } else if (isInGamma) {
    sat *= saturationParams.y;
  } else {
    sat *= saturationParams.z;
  }
  sat = clamp(sat, 0.0, 1.0);

  // Apply color offsets
  var result = color;
  if (isInLift) {
    result = result + liftColor.rgb * liftColor.a;
  } else if (isInGamma) {
    result = result + gammaColor.rgb * gammaColor.a;
  } else {
    result = result + gainColor.rgb * gainColor.a;
  }
  result = clamp(result, 0.0, 1.0);

  // Convert back to RGB with adjusted saturation
  let newHsl = vec3f(hsl.x, sat, lum);
  let gradedColor = hslToRgb(newHsl.x, newHsl.y, newHsl.z);

  // Mix with original based on master mix
  let finalColor = mix(color, gradedColor, saturationParams.w);

  return vec4f(finalColor, 1.0);
}
`;class D{constructor(){h(this,"_effects",new Map)}register(n){this._effects.set(n.type,n)}get(n){return this._effects.get(n)}getAll(){return Array.from(this._effects.values())}getByCategory(n){return this.getAll().filter(e=>e.category===n)}getUniformSize(n){const e=this.get(n);if(!e)return 16;let a=16;for(const o of e.params)o.type==="color"?a+=16:a+=4;return Math.ceil(a/16)*16}packParams(n,e){const a=this.get(n);if(!a)return new Float32Array(4);const o=this.getUniformSize(n),c=new Float32Array(o/4);let r=4;for(const i of a.params){const s=e[i.name]??i.default;if(i.type==="color"&&Array.isArray(s)){for(let l=0;l<4;l++)c[r+l]=s[l]??0;r+=4}else i.type==="boolean"?c[r++]=s?1:0:c[r++]=Number(s)}return c}packParamsInto(n,e,a){const o=this.get(n);if(!o)return{buffer:a,byteLength:16};const r=this.getUniformSize(n)/4;for(let s=0;s<r;s++)a[s]=0;let i=4;for(const s of o.params){const l=e[s.name]??s.default;if(s.type==="color"&&Array.isArray(l)){for(let u=0;u<4;u++)a[i+u]=l[u]??0;i+=4}else s.type==="boolean"?a[i++]=l?1:0:a[i++]=Number(l)}return{buffer:a,byteLength:i*4}}}let d=null;function _(){return d||(d=new D),d}function U(){const t=_();t.register({type:"chroma-key",label:"Chroma Key (GPU Advanced)",category:"keying",params:[{name:"keyR",label:"Key R",type:"float",default:0,min:0,max:1},{name:"keyG",label:"Key G",type:"float",default:.8,min:0,max:1},{name:"keyB",label:"Key B",type:"float",default:0,min:0,max:1},{name:"similarity",label:"Similarity",type:"float",default:.4,min:0,max:1},{name:"spillSuppression",label:"Spill Suppress",type:"float",default:.5,min:0,max:1}],shader:L}),t.register({type:"composite-color",label:"Composite Color",category:"color",params:[{name:"brightness",label:"Brightness",type:"float",default:1,min:0,max:2},{name:"saturation",label:"Saturation",type:"float",default:1,min:0,max:3},{name:"contrast",label:"Contrast",type:"float",default:1,min:0,max:3}],shader:B}),t.register({type:"color-wheels",label:"Color Wheels",category:"color",params:[{name:"liftSat",label:"Lift Sat",type:"float",default:1,min:0,max:3},{name:"gammaSat",label:"Gamma Sat",type:"float",default:1,min:0,max:3},{name:"gainSat",label:"Gain Sat",type:"float",default:1,min:0,max:3},{name:"mix",label:"Mix",type:"float",default:1,min:0,max:1}],shader:T})}U();const P=y({overlay:{position:"absolute",top:0,left:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:1e3},safeZone:{position:"absolute",border:"2px dashed rgba(255, 59, 48, 0.8)",backgroundColor:"rgba(255, 59, 48, 0.05)",pointerEvents:"none"},safeZoneLabel:{position:"absolute",top:"-20px",left:"0",fontSize:"12px",fontWeight:"bold",color:"rgba(255, 59, 48, 0.9)",backgroundColor:"rgba(0, 0, 0, 0.7)",padding:"2px 6px",borderRadius:"4px",whiteSpace:"nowrap"},cornerMarker:{position:"absolute",width:"20px",height:"20px",...R.borderColor("rgba(255, 59, 48, 0.8)"),borderWidth:"2px"},cornerTopLeft:{top:0,left:0,borderRight:"none",borderBottom:"none"},cornerTopRight:{top:0,right:0,borderLeft:"none",borderBottom:"none"},cornerBottomLeft:{bottom:0,left:0,borderRight:"none",borderTop:"none"},cornerBottomRight:{bottom:0,right:0,borderLeft:"none",borderTop:"none"}});function I({presetId:t,canvasWidth:n,canvasHeight:e,visible:a}){const o=P();if(x.useRef(null),!a||!t)return null;const c=p(t);if(!c||!c.safeZones)return null;const r=C(t,n,e);return r?m.jsx("div",{className:o.overlay,children:m.jsxs("div",{className:o.safeZone,style:{left:r.x,top:r.y,width:r.width,height:r.height},children:[m.jsxs("div",{className:o.safeZoneLabel,children:["Safe Zone - ",c.name]}),m.jsx("div",{className:`${o.cornerMarker} ${o.cornerTopLeft}`}),m.jsx("div",{className:`${o.cornerMarker} ${o.cornerTopRight}`}),m.jsx("div",{className:`${o.cornerMarker} ${o.cornerBottomLeft}`}),m.jsx("div",{className:`${o.cornerMarker} ${o.cornerBottomRight}`})]})}):null}export{I as S,Z as a,E as b,_ as c,A as d,j as e,M as f,O as g};
