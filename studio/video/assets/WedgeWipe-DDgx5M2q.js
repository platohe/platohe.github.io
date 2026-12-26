const e=`// WedgeWipe — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/WedgeWipe.glsl
// Author: gre
// License: MIT
// Description: Two hands sweep away from each other around the center, opening a widening wedge that reveals the incoming image
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    angle: f32,
    smoothness: f32,
    center: vec2<f32>,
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
    var q: vec2<f32>;
    var a: f32;
    var p: vec2<f32>;
    var spread: f32;
    var hand: vec2<f32>;
    var l: f32;
    var d: f32;
    var s: f32;
    var m: f32;
    var param: vec2<f32>;
    var param_1: vec2<f32>;

    let _e29 = (*uv_2);
    let _e31 = uniforms.center;
    let _e34 = uniforms.ratio;
    q = ((_e29 - _e31) * vec2<f32>(_e34, 1f));
    let _e38 = uniforms.angle;
    a = radians(_e38);
    let _e41 = q[0u];
    let _e42 = a;
    let _e46 = q[1u];
    let _e47 = a;
    let _e53 = q[0u];
    let _e54 = a;
    let _e58 = q[1u];
    let _e59 = a;
    p = vec2<f32>(abs(((_e41 * cos(_e42)) - (_e46 * sin(_e47)))), ((_e53 * sin(_e54)) + (_e58 * cos(_e59))));
    let _e65 = uniforms.progress;
    spread = (3.1415927f * _e65);
    let _e67 = spread;
    let _e70 = spread;
    hand = vec2<f32>(max(sin(_e67), 0f), cos(_e70));
    let _e73 = p;
    l = length(_e73);
    let _e75 = p;
    let _e76 = hand;
    let _e77 = p;
    let _e78 = hand;
    let _e80 = l;
    let _e86 = hand[1u];
    let _e88 = p[0u];
    let _e91 = hand[0u];
    let _e93 = p[1u];
    d = (length((_e75 - (_e76 * clamp(dot(_e77, _e78), 0f, _e80)))) * sign(((_e86 * _e88) - (_e91 * _e93))));
    let _e99 = uniforms.smoothness;
    s = max(_e99, 0.001f);
    let _e101 = s;
    let _e102 = d;
    let _e103 = s;
    let _e105 = uniforms.progress;
    m = (1f - smoothstep(0f, _e101, (_e102 + (_e103 * (1f - _e105)))));
    let _e111 = (*uv_2);
    param = _e111;
    let _e112 = getFromColor((&param));
    let _e113 = (*uv_2);
    param_1 = _e113;
    let _e114 = getToColor((&param_1));
    let _e115 = m;
    return mix(_e112, _e114, vec4(_e115));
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
`;export{e as default};
