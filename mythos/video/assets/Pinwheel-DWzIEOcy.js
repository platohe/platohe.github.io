const n=`// Pinwheel — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/Pinwheel.glsl
// Author: Mr Speaker
// License: MIT
// Description: A spinning pinwheel reveals the incoming image
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    speed: f32,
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
    let _e19 = (*uv)[0u];
    let _e21 = (*uv)[1u];
    let _e24 = textureSampleLevel(_from, _sampler, vec2<f32>(_e19, (1f - _e21)), 0f);
    return _e24;
}

fn getToColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e19 = (*uv_1)[0u];
    let _e21 = (*uv_1)[1u];
    let _e24 = textureSampleLevel(_to, _sampler, vec2<f32>(_e19, (1f - _e21)), 0f);
    return _e24;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p: vec2<f32>;
    var circPos: f32;
    var modPos: f32;
    var signed: f32;
    var param: vec2<f32>;
    var param_1: vec2<f32>;

    let _e24 = (*uv_2);
    p = (_e24 / vec2<f32>(1f, 1f));
    let _e27 = p[1u];
    let _e30 = p[0u];
    let _e34 = uniforms.progress;
    let _e36 = uniforms.speed;
    circPos = (atan2((_e27 - 0.5f), (_e30 - 0.5f)) + (_e34 * _e36));
    let _e39 = circPos;
    modPos = (_e39 - (floor((_e39 / 0.785375f)) * 0.785375f));
    let _e45 = uniforms.progress;
    let _e48 = modPos;
    signed = sign((((_e45 * 0.795375f) - 0.01f) - _e48));
    let _e51 = p;
    param = _e51;
    let _e52 = getToColor((&param));
    let _e53 = p;
    param_1 = _e53;
    let _e54 = getFromColor((&param_1));
    let _e55 = signed;
    return mix(_e52, _e54, vec4(step(_e55, 0.5f)));
}

fn main_1() {
    var param_2: vec2<f32>;

    let _e18 = _uv_1;
    param_2 = _e18;
    let _e19 = transition((&param_2));
    _fragColor = _e19;
    return;
}

@fragment 
fn main(@location(0) _uv: vec2<f32>) -> @location(0) vec4<f32> {
    _uv_1 = _uv;
    main_1();
    let _e3 = _fragColor;
    return _e3;
}
`;export{n as default};
