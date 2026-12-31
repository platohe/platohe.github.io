const e=`// Anaglyph — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/Anaglyph.glsl
// Author: gre
// License: MIT
// Description: The picture turns into a red and cyan 3D anaglyph whose two copies pull apart, more at the bottom of the frame; the cyan eye sees the incoming picture first while the red eye still holds the outgoing one, then the red eye catches up, the copies close together and color returns
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    depth: f32,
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

fn luma(c: ptr<function, vec3<f32>>) -> f32 {
    let _e33 = (*c);
    return dot(_e33, vec3<f32>(0.299f, 0.587f, 0.114f));
}

fn getToColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e34 = (*uv)[0u];
    let _e36 = (*uv)[1u];
    let _e39 = textureSampleLevel(_to, _sampler, vec2<f32>(_e34, (1f - _e36)), 0f);
    return _e39;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e34 = (*uv_1)[0u];
    let _e36 = (*uv_1)[1u];
    let _e39 = textureSampleLevel(_from, _sampler, vec2<f32>(_e34, (1f - _e36)), 0f);
    return _e39;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p: f32;
    var look: f32;
    var d: f32;
    var l: vec2<f32>;
    var r: vec2<f32>;
    var sl: f32;
    var sr: f32;
    var L: vec4<f32>;
    var param: vec2<f32>;
    var param_1: vec2<f32>;
    var R: vec4<f32>;
    var param_2: vec2<f32>;
    var param_3: vec2<f32>;
    var red: f32;
    var param_4: vec3<f32>;
    var cyan: vec3<f32>;
    var param_5: vec3<f32>;

    let _e51 = uniforms.progress;
    p = _e51;
    let _e52 = p;
    let _e54 = p;
    look = (smoothstep(0f, 0.28f, _e52) * (1f - smoothstep(0.72f, 1f, _e54)));
    let _e59 = uniforms.depth;
    let _e60 = look;
    let _e63 = (*uv_2)[1u];
    let _e68 = uniforms.ratio;
    d = (((_e59 * _e60) * (1.35f - (0.9f * _e63))) / _e68);
    let _e70 = (*uv_2);
    let _e71 = d;
    l = (vec2(1f) - abs((vec2(1f) - abs((_e70 + vec2<f32>(_e71, 0f))))));
    let _e80 = (*uv_2);
    let _e81 = d;
    r = (vec2(1f) - abs((vec2(1f) - abs((_e80 - vec2<f32>(_e81, 0f))))));
    let _e90 = p;
    sl = smoothstep(0.42f, 0.68f, _e90);
    let _e92 = p;
    sr = smoothstep(0.3f, 0.56f, _e92);
    let _e94 = l;
    param = _e94;
    let _e95 = getFromColor((&param));
    let _e96 = l;
    param_1 = _e96;
    let _e97 = getToColor((&param_1));
    let _e98 = sl;
    L = mix(_e95, _e97, vec4(_e98));
    let _e101 = r;
    param_2 = _e101;
    let _e102 = getFromColor((&param_2));
    let _e103 = r;
    param_3 = _e103;
    let _e104 = getToColor((&param_3));
    let _e105 = sr;
    R = mix(_e102, _e104, vec4(_e105));
    let _e109 = L[0u];
    let _e110 = L;
    param_4 = _e110.xyz;
    let _e112 = luma((&param_4));
    let _e114 = look;
    red = mix(_e109, (1.1f * _e112), (0.9f * _e114));
    let _e117 = R;
    let _e119 = R;
    param_5 = _e119.xyz;
    let _e121 = luma((&param_5));
    let _e124 = look;
    cyan = mix(_e117.xyz, (vec3(_e121) * vec3<f32>(0f, 1f, 1.05f)), vec3((0.85f * _e124)));
    let _e128 = red;
    let _e130 = cyan[1u];
    let _e132 = cyan[2u];
    let _e134 = L[3u];
    let _e136 = R[3u];
    return vec4<f32>(_e128, _e130, _e132, mix(_e134, _e136, 0.5f));
}

fn main_1() {
    var param_6: vec2<f32>;

    let _e33 = _uv_1;
    param_6 = _e33;
    let _e34 = transition((&param_6));
    _fragColor = _e34;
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
