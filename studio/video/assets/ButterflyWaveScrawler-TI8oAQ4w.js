const e=`// ButterflyWaveScrawler — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/ButterflyWaveScrawler.glsl
// Author: mandubian
// License: MIT
// Description: Wavy, color-separated ripples scramble the outgoing image into the incoming one
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    amplitude: f32,
    waves: f32,
    colorSeparation: f32,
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

fn getFromColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e26 = (*uv)[0u];
    let _e28 = (*uv)[1u];
    let _e31 = textureSampleLevel(_from, _sampler, vec2<f32>(_e26, (1f - _e28)), 0f);
    return _e31;
}

fn getToColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e26 = (*uv_1)[0u];
    let _e28 = (*uv_1)[1u];
    let _e31 = textureSampleLevel(_to, _sampler, vec2<f32>(_e26, (1f - _e28)), 0f);
    return _e31;
}

fn compute(p: ptr<function, vec2<f32>>, progress: ptr<function, f32>, center: ptr<function, vec2<f32>>) -> f32 {
    var o: vec2<f32>;
    var h: vec2<f32>;
    var theta: f32;
    var s: f32;
    var s2_: f32;

    let _e32 = (*p);
    let _e33 = (*progress);
    let _e35 = uniforms.amplitude;
    let _e39 = (*center);
    o = ((_e32 * sin((_e33 * _e35))) - _e39);
    h = vec2<f32>(1f, 0f);
    let _e41 = o;
    let _e42 = h;
    let _e46 = uniforms.waves;
    theta = (acos(dot(_e41, _e42)) * _e46);
    let _e48 = theta;
    s = sin((((2f * _e48) - 3.1415927f) / 24f));
    let _e53 = s;
    let _e54 = s;
    s2_ = (_e53 * _e54);
    let _e56 = theta;
    let _e59 = theta;
    let _e64 = s2_;
    let _e65 = s2_;
    let _e67 = s;
    return (((exp(cos(_e56)) - (2f * cos((4f * _e59)))) + ((_e64 * _e65) * _e67)) / 10f);
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p_1: vec2<f32>;
    var inv: f32;
    var disp: f32;
    var param: vec2<f32>;
    var param_1: f32;
    var param_2: vec2<f32>;
    var texTo: vec4<f32>;
    var param_3: vec2<f32>;
    var fromCenter: vec4<f32>;
    var param_4: vec2<f32>;
    var texFrom: vec4<f32>;
    var param_5: vec2<f32>;
    var param_6: vec2<f32>;

    let _e38 = (*uv_2);
    p_1 = _e38;
    let _e40 = uniforms.progress;
    inv = (1f - _e40);
    let _e42 = p_1;
    param = _e42;
    let _e44 = uniforms.progress;
    param_1 = _e44;
    param_2 = vec2<f32>(0.5f, 0.5f);
    let _e45 = compute((&param), (&param_1), (&param_2));
    disp = _e45;
    let _e46 = p_1;
    let _e47 = inv;
    let _e48 = disp;
    param_3 = (_e46 + vec2((_e47 * _e48)));
    let _e52 = getToColor((&param_3));
    texTo = _e52;
    let _e53 = p_1;
    let _e55 = uniforms.progress;
    let _e56 = disp;
    param_4 = (_e53 + vec2((_e55 * _e56)));
    let _e60 = getFromColor((&param_4));
    fromCenter = _e60;
    let _e61 = p_1;
    let _e63 = uniforms.progress;
    let _e64 = disp;
    let _e67 = uniforms.colorSeparation;
    param_5 = (_e61 + vec2(((_e63 * _e64) * (1f - _e67))));
    let _e72 = getFromColor((&param_5));
    let _e75 = fromCenter[1u];
    let _e76 = p_1;
    let _e78 = uniforms.progress;
    let _e79 = disp;
    let _e82 = uniforms.colorSeparation;
    param_6 = (_e76 + vec2(((_e78 * _e79) * (1f + _e82))));
    let _e87 = getFromColor((&param_6));
    let _e90 = fromCenter[3u];
    texFrom = vec4<f32>(_e72.x, _e75, _e87.z, _e90);
    let _e92 = texTo;
    let _e94 = uniforms.progress;
    let _e96 = texFrom;
    let _e97 = inv;
    return ((_e92 * _e94) + (_e96 * _e97));
}

fn main_1() {
    var param_7: vec2<f32>;

    let _e25 = _uv_1;
    param_7 = _e25;
    let _e26 = transition((&param_7));
    _fragColor = _e26;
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
