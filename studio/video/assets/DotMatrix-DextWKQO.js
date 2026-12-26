const e=`// DotMatrix — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/DotMatrix.glsl
// Author: gre
// License: MIT
// Description: Quantizes the image into a 4-shade olive-green handheld dot-matrix LCD grid with pixel-gap shadows, sweeps in the next frame by scanline, and restores full color
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    pixelCount: f32,
    darkShade: vec4<f32>,
    lightShade: vec4<f32>,
}

@group(0) @binding(2) 
var _from: texture_2d<f32>;
@group(0) @binding(1) 
var _sampler: sampler;
@group(0) @binding(3) 
var _to: texture_2d<f32>;
@group(0) @binding(0) 
var<uniform> uniforms: Uniforms;
var<private> _fragColor: vec4<f32>;
var<private> _uv_1: vec2<f32>;

fn getToColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e46 = (*uv)[0u];
    let _e48 = (*uv)[1u];
    let _e51 = textureSampleLevel(_to, _sampler, vec2<f32>(_e46, (1f - _e48)), 0f);
    return _e51;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e46 = (*uv_1)[0u];
    let _e48 = (*uv_1)[1u];
    let _e51 = textureSampleLevel(_from, _sampler, vec2<f32>(_e46, (1f - _e48)), 0f);
    return _e51;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var lcdEnv: f32;
    var grid: vec2<f32>;
    var cell: vec2<f32>;
    var cellUv: vec2<f32>;
    var pUv: vec2<f32>;
    var rowNorm: f32;
    var scanPos: f32;
    var wipeFront: f32;
    var swapMask: f32;
    var fromFull: vec4<f32>;
    var param: vec2<f32>;
    var toFull: vec4<f32>;
    var param_1: vec2<f32>;
    var fullCol: vec4<f32>;
    var fromPix: vec4<f32>;
    var param_2: vec2<f32>;
    var toPix: vec4<f32>;
    var param_3: vec2<f32>;
    var pixCol: vec4<f32>;
    var bx: f32;
    var by: f32;
    var bayer: f32;
    var luma: f32;
    var shade: f32;
    var lcdRgb: vec3<f32>;
    var pixelBody: f32;
    var innerShadow: f32;
    var substrate: vec3<f32>;
    var finalRgb: vec3<f32>;
    var finalAlpha: f32;

    let _e76 = uniforms.progress;
    let _e79 = uniforms.progress;
    lcdEnv = (smoothstep(0f, 0.28f, _e76) * smoothstep(1f, 0.72f, _e79));
    let _e83 = uniforms.pixelCount;
    let _e85 = uniforms.ratio;
    let _e88 = uniforms.pixelCount;
    grid = vec2<f32>((_e83 * _e85), _e88);
    let _e90 = (*uv_2);
    let _e91 = grid;
    cell = floor((_e90 * _e91));
    let _e94 = (*uv_2);
    let _e95 = grid;
    cellUv = fract((_e94 * _e95));
    let _e98 = cell;
    let _e101 = grid;
    pUv = clamp(((_e98 + vec2(0.5f)) / _e101), vec2(0f), vec2(1f));
    let _e107 = cell[1u];
    let _e110 = grid[1u];
    rowNorm = (1f - ((_e107 + 0.5f) / _e110));
    let _e113 = rowNorm;
    let _e115 = cell[0u];
    let _e117 = grid[0u];
    let _e120 = grid[1u];
    scanPos = (_e113 + ((_e115 / _e117) / _e120));
    let _e124 = uniforms.progress;
    wipeFront = mix(-0.04f, 1.04f, smoothstep(0.2f, 0.8f, _e124));
    let _e127 = scanPos;
    let _e129 = scanPos;
    let _e131 = wipeFront;
    swapMask = smoothstep((_e127 - 0.012f), (_e129 + 0.012f), _e131);
    let _e133 = (*uv_2);
    param = _e133;
    let _e134 = getFromColor((&param));
    fromFull = _e134;
    let _e135 = (*uv_2);
    param_1 = _e135;
    let _e136 = getToColor((&param_1));
    toFull = _e136;
    let _e137 = fromFull;
    let _e138 = toFull;
    let _e139 = swapMask;
    fullCol = mix(_e137, _e138, vec4(_e139));
    let _e142 = pUv;
    param_2 = _e142;
    let _e143 = getFromColor((&param_2));
    fromPix = _e143;
    let _e144 = pUv;
    param_3 = _e144;
    let _e145 = getToColor((&param_3));
    toPix = _e145;
    let _e146 = fromPix;
    let _e147 = toPix;
    let _e148 = swapMask;
    pixCol = mix(_e146, _e147, vec4(_e148));
    let _e152 = cell[0u];
    bx = (_e152 - (floor((_e152 / 2f)) * 2f));
    let _e158 = cell[1u];
    by = (_e158 - (floor((_e158 / 2f)) * 2f));
    let _e163 = bx;
    let _e165 = by;
    let _e168 = bx;
    let _e169 = by;
    bayer = (((((_e163 * 2f) + (_e165 * 3f)) - ((_e168 * _e169) * 4f)) * 0.25f) - 0.375f);
    let _e175 = pixCol;
    luma = dot(_e175.xyz, vec3<f32>(0.299f, 0.587f, 0.114f));
    let _e178 = luma;
    let _e179 = bayer;
    shade = (floor((clamp((_e178 + (_e179 * 0.16f)), 0f, 0.999f) * 4f)) / 3f);
    let _e187 = uniforms.darkShade;
    let _e190 = uniforms.lightShade;
    let _e192 = shade;
    lcdRgb = mix(_e187.xyz, _e190.xyz, vec3(_e192));
    let _e196 = cellUv[0u];
    let _e199 = cellUv[1u];
    let _e203 = cellUv[0u];
    let _e207 = cellUv[1u];
    pixelBody = (((smoothstep(0.06f, 0.14f, _e196) * smoothstep(0.06f, 0.14f, _e199)) * smoothstep(0.98f, 0.9f, _e203)) * smoothstep(0.98f, 0.9f, _e207));
    let _e211 = cellUv[0u];
    let _e214 = cellUv[1u];
    innerShadow = (smoothstep(0.1f, 0.26f, _e211) * smoothstep(0.9f, 0.74f, _e214));
    let _e218 = uniforms.lightShade;
    let _e222 = uniforms.darkShade;
    substrate = mix((_e218.xyz * 0.85f), _e222.xyz, vec3(0.14f));
    let _e226 = substrate;
    let _e227 = lcdRgb;
    let _e228 = innerShadow;
    let _e231 = pixelBody;
    lcdRgb = mix(_e226, (_e227 * mix(0.86f, 1f, _e228)), vec3(_e231));
    let _e234 = fullCol;
    let _e236 = lcdRgb;
    let _e237 = lcdEnv;
    finalRgb = mix(_e234.xyz, _e236, vec3(_e237));
    let _e241 = fullCol[3u];
    let _e243 = pixCol[3u];
    let _e244 = lcdEnv;
    finalAlpha = mix(_e241, _e243, _e244);
    let _e246 = finalRgb;
    let _e247 = finalAlpha;
    return vec4<f32>(_e246.x, _e246.y, _e246.z, _e247);
}

fn main_1() {
    var param_4: vec2<f32>;

    let _e45 = _uv_1;
    param_4 = _e45;
    let _e46 = transition((&param_4));
    _fragColor = _e46;
    return;
}

@fragment 
fn main(@location(0) _uv: vec2<f32>) -> @location(0) vec4<f32> {
    _uv_1 = _uv;
    main_1();
    let _e3 = _fragColor;
    return _e3;
}
`;export{e as default};
