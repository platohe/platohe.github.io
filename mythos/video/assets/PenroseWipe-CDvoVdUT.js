const e=`// PenroseWipe — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/PenroseWipe.glsl
// Author: gre
// License: MIT
// Description: A star-like aperiodic Penrose rhombic tiling materializes over the frame as diamond tiles scale and open in a radial wave from the center with crisp beveled seams to reveal the incoming image
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    scale: f32,
    bevel: f32,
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
    let _e49 = (*uv)[0u];
    let _e51 = (*uv)[1u];
    let _e54 = textureSampleLevel(_to, _sampler, vec2<f32>(_e49, (1f - _e51)), 0f);
    return _e54;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e49 = (*uv_1)[0u];
    let _e51 = (*uv_1)[1u];
    let _e54 = textureSampleLevel(_from, _sampler, vec2<f32>(_e49, (1f - _e51)), 0f);
    return _e54;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p: vec2<f32>;
    var maxR: f32;
    var qp: vec2<f32>;
    var minEdge: f32;
    var tileCenter: vec2<f32>;
    var hashAcc: f32;
    var k: i32;
    var fk: f32;
    var ang: f32;
    var axis: vec2<f32>;
    var gamma: f32;
    var proj: f32;
    var idx: f32;
    var frac: f32;
    var edgeDist: f32;
    var tileHash: f32;
    var tileRad: f32;
    var delay: f32;
    var tileP: f32;
    var openThresh: f32;
    var aa: f32;
    var openMask: f32;
    var tileEnv: f32;
    var globalEnv: f32;
    var centerUv: vec2<f32>;
    var toUv: vec2<f32>;
    var fromUv: vec2<f32>;
    var fromCol: vec4<f32>;
    var param: vec2<f32>;
    var toCol: vec4<f32>;
    var param_1: vec2<f32>;
    var baseCol: vec4<f32>;
    var seamLine: f32;
    var openBorder: f32;
    var bevelShade: f32;
    var highlight: vec3<f32>;
    var shadedRgb: vec3<f32>;

    let _e85 = (*uv_2);
    let _e89 = uniforms.ratio;
    p = ((_e85 - vec2(0.5f)) * vec2<f32>(_e89, 1f));
    let _e93 = uniforms.ratio;
    maxR = length(vec2<f32>((0.5f * _e93), 0.5f));
    let _e97 = p;
    let _e99 = uniforms.scale;
    qp = (_e97 * _e99);
    minEdge = 1f;
    tileCenter = vec2<f32>(0f, 0f);
    hashAcc = 0f;
    k = 0i;
    loop {
        let _e101 = k;
        if (_e101 < 5i) {
            let _e103 = k;
            fk = f32(_e103);
            let _e105 = fk;
            ang = ((_e105 * 1.2566371f) + 0.31415927f);
            let _e108 = ang;
            let _e110 = ang;
            axis = vec2<f32>(cos(_e108), sin(_e110));
            gamma = 0.2f;
            let _e113 = qp;
            let _e114 = axis;
            let _e116 = gamma;
            proj = (dot(_e113, _e114) + _e116);
            let _e118 = proj;
            idx = floor(_e118);
            let _e120 = proj;
            frac = fract(_e120);
            let _e122 = frac;
            let _e123 = frac;
            edgeDist = min(_e122, (1f - _e123));
            let _e126 = minEdge;
            let _e127 = edgeDist;
            minEdge = min(_e126, _e127);
            let _e129 = idx;
            let _e131 = gamma;
            let _e133 = axis;
            let _e136 = tileCenter;
            tileCenter = (_e136 + ((_e133 * ((_e129 + 0.5f) - _e131)) * 0.4f));
            let _e138 = idx;
            let _e139 = fk;
            let _e143 = hashAcc;
            hashAcc = (_e143 + (_e138 * (7.13f + (_e139 * 5.71f))));
            continue;
        } else {
            break;
        }
        continuing {
            let _e145 = k;
            k = (_e145 + 1i);
        }
    }
    let _e147 = hashAcc;
    tileHash = fract((sin((_e147 * 12.9898f)) * 43758.547f));
    let _e152 = tileCenter;
    let _e154 = uniforms.scale;
    let _e159 = maxR;
    tileRad = clamp((length((_e152 / vec2(max(_e154, 0.001f)))) / _e159), 0f, 1f);
    let _e162 = tileRad;
    let _e164 = tileHash;
    delay = clamp(((_e162 * 0.52f) + (_e164 * 0.14f)), 0f, 0.66f);
    let _e168 = delay;
    let _e169 = delay;
    let _e172 = uniforms.progress;
    tileP = smoothstep(_e168, (_e169 + 0.34f), _e172);
    let _e174 = tileP;
    openThresh = (0.54f - (_e174 * 0.58f));
    aa = 0.025f;
    let _e177 = openThresh;
    let _e178 = aa;
    let _e180 = openThresh;
    let _e181 = aa;
    let _e183 = minEdge;
    openMask = smoothstep((_e177 - _e178), (_e180 + _e181), _e183);
    let _e185 = tileP;
    let _e187 = tileP;
    tileEnv = ((4f * _e185) * (1f - _e187));
    let _e191 = uniforms.progress;
    let _e194 = uniforms.progress;
    globalEnv = ((4f * _e191) * (1f - _e194));
    let _e197 = tileCenter;
    let _e199 = uniforms.scale;
    let _e202 = uniforms.ratio;
    centerUv = ((_e197 / (vec2<f32>(_e202, 1f) * max(_e199, 0.001f))) + vec2(0.5f));
    let _e208 = (*uv_2);
    let _e209 = centerUv;
    let _e210 = tileP;
    let _e213 = tileEnv;
    toUv = clamp(mix(_e208, _e209, vec2((((1f - _e210) * 0.12f) * _e213))), vec2(0f), vec2(1f));
    let _e220 = (*uv_2);
    let _e221 = centerUv;
    let _e222 = tileP;
    let _e224 = tileEnv;
    fromUv = clamp(mix(_e220, _e221, vec2(((_e222 * 0.12f) * _e224))), vec2(0f), vec2(1f));
    let _e231 = fromUv;
    param = _e231;
    let _e232 = getFromColor((&param));
    fromCol = _e232;
    let _e233 = toUv;
    param_1 = _e233;
    let _e234 = getToColor((&param_1));
    toCol = _e234;
    let _e235 = fromCol;
    let _e236 = toCol;
    let _e237 = openMask;
    baseCol = mix(_e235, _e236, vec4(_e237));
    let _e240 = minEdge;
    seamLine = (1f - smoothstep(0f, 0.065f, _e240));
    let _e243 = minEdge;
    let _e244 = openThresh;
    openBorder = (1f - smoothstep(0f, 0.045f, abs((_e243 - _e244))));
    let _e249 = seamLine;
    let _e251 = globalEnv;
    let _e253 = openBorder;
    let _e255 = tileEnv;
    let _e259 = uniforms.bevel;
    bevelShade = ((((_e249 * 0.38f) * _e251) + ((_e253 * 0.65f) * _e255)) * _e259);
    let _e261 = openBorder;
    let _e263 = tileEnv;
    let _e266 = uniforms.bevel;
    highlight = ((((vec3<f32>(0.92f, 0.96f, 1f) * _e261) * _e263) * _e266) * 0.55f);
    let _e269 = baseCol;
    let _e271 = seamLine;
    let _e273 = globalEnv;
    let _e276 = uniforms.bevel;
    let _e280 = highlight;
    let _e282 = bevelShade;
    shadedRgb = (((_e269.xyz * (1f - (((_e271 * 0.32f) * _e273) * _e276))) + _e280) + (vec3<f32>(0.12f, 0.12f, 0.12f) * _e282));
    let _e285 = baseCol;
    let _e287 = shadedRgb;
    let _e289 = baseCol[3u];
    let _e291 = mix(_e285.xyz, _e287, vec3(_e289));
    let _e293 = baseCol[3u];
    return vec4<f32>(_e291.x, _e291.y, _e291.z, _e293);
}

fn main_1() {
    var param_2: vec2<f32>;

    let _e48 = _uv_1;
    param_2 = _e48;
    let _e49 = transition((&param_2));
    _fragColor = _e49;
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
