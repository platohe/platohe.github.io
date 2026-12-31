const e=`// Filament — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/Filament.glsl
// Author: gre
// License: MIT
// Description: The outgoing picture cools down like a glowing filament, its dark parts going out first and its highlights fading last through white, yellow, orange and red, while the incoming picture heats up the opposite way, brightest parts first as red-hot lines, until it reaches its true colors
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

fn glow(c: ptr<function, vec3<f32>>, l: ptr<function, f32>, th: ptr<function, f32>) -> vec3<f32> {
    var t: f32;
    var bb: vec3<f32>;

    let _e35 = (*l);
    let _e36 = (*th);
    let _e38 = (*th);
    t = clamp(((_e35 - _e36) / (1f - min(_e38, 0.8f))), 0f, 1f);
    let _e43 = t;
    let _e45 = t;
    let _e47 = t;
    let _e50 = t;
    let _e52 = t;
    bb = (vec3<f32>(smoothstep(0f, 0.35f, _e43), smoothstep(0.2f, 0.75f, _e45), smoothstep(0.5f, 1f, _e47)) * (0.5f + ((0.9f * _e50) * _e52)));
    let _e56 = bb;
    let _e57 = (*c);
    let _e59 = (*l);
    return (_e56 * mix(vec3<f32>(1f, 1f, 1f), (vec3(0.4f) + ((_e57 * 0.6f) / vec3(max(_e59, 0.05f)))), vec3(0.4f)));
}

fn luma(c_1: ptr<function, vec3<f32>>) -> f32 {
    let _e31 = (*c_1);
    return dot(_e31, vec3<f32>(0.299f, 0.587f, 0.114f));
}

fn getToColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e32 = (*uv)[0u];
    let _e34 = (*uv)[1u];
    let _e37 = textureSampleLevel(_to, _sampler, vec2<f32>(_e32, (1f - _e34)), 0f);
    return _e37;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e32 = (*uv_1)[0u];
    let _e34 = (*uv_1)[1u];
    let _e37 = textureSampleLevel(_from, _sampler, vec2<f32>(_e32, (1f - _e34)), 0f);
    return _e37;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p: f32;
    var a: vec4<f32>;
    var param: vec2<f32>;
    var b: vec4<f32>;
    var param_1: vec2<f32>;
    var la: f32;
    var param_2: vec3<f32>;
    var lb: f32;
    var param_3: vec3<f32>;
    var ca: f32;
    var cb: f32;
    var c_2: vec3<f32>;
    var param_4: vec3<f32>;
    var param_5: f32;
    var param_6: f32;
    var param_7: vec3<f32>;
    var param_8: f32;
    var param_9: f32;
    var s: f32;

    let _e51 = uniforms.progress;
    p = _e51;
    let _e52 = (*uv_2);
    param = _e52;
    let _e53 = getFromColor((&param));
    a = _e53;
    let _e54 = (*uv_2);
    param_1 = _e54;
    let _e55 = getToColor((&param_1));
    b = _e55;
    let _e56 = a;
    param_2 = _e56.xyz;
    let _e58 = luma((&param_2));
    la = _e58;
    let _e59 = b;
    param_3 = _e59.xyz;
    let _e61 = luma((&param_3));
    lb = _e61;
    let _e62 = p;
    ca = (1.15f * clamp((_e62 / 0.75f), 0f, 1f));
    let _e66 = p;
    cb = (1.15f * clamp(((0.9f - _e66) / 0.7f), 0f, 1f));
    let _e71 = a;
    let _e73 = a;
    param_4 = _e73.xyz;
    let _e75 = la;
    param_5 = _e75;
    let _e76 = ca;
    param_6 = _e76;
    let _e77 = glow((&param_4), (&param_5), (&param_6));
    let _e78 = p;
    let _e82 = b;
    param_7 = _e82.xyz;
    let _e84 = lb;
    param_8 = _e84;
    let _e85 = cb;
    param_9 = _e85;
    let _e86 = glow((&param_7), (&param_8), (&param_9));
    c_2 = (mix(_e71.xyz, _e77, vec3(smoothstep(0f, 0.18f, _e78))) + _e86);
    let _e88 = p;
    s = smoothstep(0.76f, 1f, _e88);
    let _e90 = c_2;
    let _e93 = b;
    let _e95 = s;
    let _e97 = mix(min(_e90, vec3(1f)), _e93.xyz, vec3(_e95));
    let _e99 = a[3u];
    let _e101 = b[3u];
    let _e102 = p;
    return vec4<f32>(_e97.x, _e97.y, _e97.z, mix(_e99, _e101, smoothstep(0f, 1f, _e102)));
}

fn main_1() {
    var param_10: vec2<f32>;

    let _e31 = _uv_1;
    param_10 = _e31;
    let _e32 = transition((&param_10));
    _fragColor = _e32;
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
