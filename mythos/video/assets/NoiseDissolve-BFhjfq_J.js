const n=`// NoiseDissolve — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/NoiseDissolve.glsl
// Author: towrabbit
// License: MIT
// Description: The incoming image appears pixel by pixel in random noise
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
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

fn random(st: ptr<function, vec2<f32>>) -> f32 {
    let _e18 = (*st);
    return fract((sin(dot(_e18, vec2<f32>(12.9898f, 78.233f))) * 43758.547f));
}

fn getToColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e19 = (*uv)[0u];
    let _e21 = (*uv)[1u];
    let _e24 = textureSampleLevel(_to, _sampler, vec2<f32>(_e19, (1f - _e21)), 0f);
    return _e24;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e19 = (*uv_1)[0u];
    let _e21 = (*uv_1)[1u];
    let _e24 = textureSampleLevel(_from, _sampler, vec2<f32>(_e19, (1f - _e21)), 0f);
    return _e24;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var leftSide: vec4<f32>;
    var param: vec2<f32>;
    var rightSide: vec4<f32>;
    var param_1: vec2<f32>;
    var uvz: f32;
    var param_2: vec2<f32>;

    let _e24 = (*uv_2);
    param = _e24;
    let _e25 = getFromColor((&param));
    leftSide = _e25;
    let _e26 = (*uv_2);
    param_1 = _e26;
    let _e27 = getToColor((&param_1));
    rightSide = _e27;
    let _e28 = (*uv_2);
    param_2 = _e28;
    let _e29 = random((&param_2));
    let _e33 = uniforms.progress;
    uvz = step((0.001f + (0.998f * _e29)), _e33);
    let _e35 = leftSide;
    let _e36 = rightSide;
    let _e37 = uvz;
    return mix(_e35, _e36, vec4(_e37));
}

fn main_1() {
    var param_3: vec2<f32>;

    let _e18 = _uv_1;
    param_3 = _e18;
    let _e19 = transition((&param_3));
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
