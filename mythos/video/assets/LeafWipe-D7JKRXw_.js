const e=`// LeafWipe — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/LeafWipe.glsl
// Author: @Flexi23
// License: MIT
// Description: A leaf shape grows from the center to reveal the incoming image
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

fn getToColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e26 = (*uv)[0u];
    let _e28 = (*uv)[1u];
    let _e31 = textureSampleLevel(_to, _sampler, vec2<f32>(_e26, (1f - _e28)), 0f);
    return _e31;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e26 = (*uv_1)[0u];
    let _e28 = (*uv_1)[1u];
    let _e31 = textureSampleLevel(_from, _sampler, vec2<f32>(_e26, (1f - _e28)), 0f);
    return _e31;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var leaf_uv: vec2<f32>;
    var r: f32;
    var o: f32;
    var param: vec2<f32>;
    var param_1: vec2<f32>;

    let _e30 = (*uv_2);
    let _e35 = uniforms.progress;
    leaf_uv = (((_e30 - vec2<f32>(0.5f, 0.5f)) / vec2(10f)) / vec2(max(pow(_e35, 3.5f), 0.000001f)));
    let _e41 = leaf_uv[1u];
    leaf_uv[1u] = (_e41 + 0.35f);
    r = 0.18f;
    let _e45 = leaf_uv[1u];
    let _e47 = leaf_uv[0u];
    o = atan2(_e45, _e47);
    let _e49 = (*uv_2);
    param = _e49;
    let _e50 = getFromColor((&param));
    let _e51 = (*uv_2);
    param_1 = _e51;
    let _e52 = getToColor((&param_1));
    let _e53 = leaf_uv;
    let _e56 = r;
    let _e57 = o;
    let _e61 = o;
    let _e67 = o;
    let _e73 = o;
    return mix(_e50, _e52, vec4((1f - step(((1f - length(_e53)) + ((((_e56 * (1f + sin(_e57))) * (1f + (0.9f * cos((8f * _e61))))) * (1f + (0.1f * cos((24f * _e67))))) * (0.9f + (0.05f * cos((200f * _e73)))))), 1f))));
}

fn main_1() {
    var param_2: vec2<f32>;

    let _e25 = _uv_1;
    param_2 = _e25;
    let _e26 = transition((&param_2));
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
