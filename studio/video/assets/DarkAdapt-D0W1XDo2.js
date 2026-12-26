const e=`// DarkAdapt — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/DarkAdapt.glsl
// Author: gre
// License: MIT
// Description: The lights go down and the eye switches to night vision: reds sink to black first while blues stay bright, color drains into a grainy blue-gray where the very center goes dim, the picture changes in the dark, and the incoming one regains its colors as day vision returns
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    darkness: f32,
    grain: f32,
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

fn seen(c: ptr<function, vec3<f32>>, d: ptr<function, f32>, rodOnly: ptr<function, f32>, n: ptr<function, f32>) -> vec3<f32> {
    var cone: vec3<f32>;
    var rod: f32;
    var moon: vec3<f32>;

    let _e50 = (*c);
    let _e51 = (*d);
    cone = (_e50 * (vec3(1f) - (vec3<f32>(0.95f, 0.55f, 0.15f) * _e51)));
    let _e56 = (*c);
    rod = max(dot(_e56, vec3<f32>(-0.08f, 0.62f, 0.46f)), 0f);
    let _e59 = rod;
    let _e61 = (*n);
    moon = ((vec3<f32>(0.66f, 0.84f, 1.2f) * _e59) * (1f + _e61));
    let _e64 = cone;
    let _e65 = moon;
    let _e66 = (*rodOnly);
    return mix(_e64, _e65, vec3(_e66));
}

fn getToColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e45 = (*uv)[0u];
    let _e47 = (*uv)[1u];
    let _e50 = textureSampleLevel(_to, _sampler, vec2<f32>(_e45, (1f - _e47)), 0f);
    return _e50;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e45 = (*uv_1)[0u];
    let _e47 = (*uv_1)[1u];
    let _e50 = textureSampleLevel(_from, _sampler, vec2<f32>(_e45, (1f - _e47)), 0f);
    return _e50;
}

fn hash(p: ptr<function, vec2<f32>>) -> f32 {
    var p3_: vec3<f32>;

    let _e45 = (*p);
    p3_ = fract((_e45.xyx * 0.1031f));
    let _e49 = p3_;
    let _e50 = p3_;
    let _e55 = p3_;
    p3_ = (_e55 + vec3(dot(_e49, (_e50.yzx + vec3(33.33f)))));
    let _e59 = p3_[0u];
    let _e61 = p3_[1u];
    let _e64 = p3_[2u];
    return fract(((_e59 + _e61) * _e64));
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p_1: f32;
    var d_1: f32;
    var rodOnly_1: f32;
    var m: f32;
    var q: vec2<f32>;
    var frame: f32;
    var n_1: f32;
    var param: vec2<f32>;
    var c_1: vec4<f32>;
    var param_1: vec2<f32>;
    var param_2: vec2<f32>;
    var col: vec3<f32>;
    var param_3: vec3<f32>;
    var param_4: f32;
    var param_5: f32;
    var param_6: f32;
    var fovea: f32;

    let _e62 = uniforms.progress;
    p_1 = _e62;
    let _e64 = uniforms.darkness;
    let _e65 = p_1;
    d_1 = (_e64 * sin((3.1415927f * _e65)));
    let _e69 = d_1;
    rodOnly_1 = smoothstep(0.35f, 0.85f, _e69);
    let _e71 = p_1;
    m = smoothstep(0.38f, 0.62f, _e71);
    let _e73 = (*uv_2);
    let _e77 = uniforms.ratio;
    q = ((_e73 - vec2(0.5f)) * vec2<f32>(_e77, 1f));
    let _e80 = p_1;
    frame = floor((_e80 * 48f));
    let _e84 = uniforms.grain;
    let _e85 = rodOnly_1;
    let _e87 = q;
    let _e92 = frame;
    param = (floor(((_e87 + vec2(0.5f)) * 260f)) + vec2((_e92 * 17f)));
    let _e96 = hash((&param));
    n_1 = (((_e84 * _e85) * (_e96 - 0.5f)) * 1.6f);
    let _e100 = (*uv_2);
    param_1 = _e100;
    let _e101 = getFromColor((&param_1));
    let _e102 = (*uv_2);
    param_2 = _e102;
    let _e103 = getToColor((&param_2));
    let _e104 = m;
    c_1 = mix(_e101, _e103, vec4(_e104));
    let _e107 = c_1;
    param_3 = _e107.xyz;
    let _e109 = d_1;
    param_4 = _e109;
    let _e110 = rodOnly_1;
    param_5 = _e110;
    let _e111 = n_1;
    param_6 = _e111;
    let _e112 = seen((&param_3), (&param_4), (&param_5), (&param_6));
    col = _e112;
    let _e113 = q;
    fovea = smoothstep(0.03f, 0.22f, length(_e113));
    let _e116 = fovea;
    let _e118 = rodOnly_1;
    let _e120 = col;
    col = (_e120 * mix(1f, mix(0.7f, 1f, _e116), _e118));
    let _e122 = d_1;
    let _e124 = d_1;
    let _e127 = col;
    col = (_e127 * (1f - ((0.2f * _e122) * _e124)));
    let _e129 = col;
    let _e132 = clamp(_e129, vec3(0f), vec3(1f));
    let _e134 = c_1[3u];
    return vec4<f32>(_e132.x, _e132.y, _e132.z, _e134);
}

fn main_1() {
    var param_7: vec2<f32>;

    let _e44 = _uv_1;
    param_7 = _e44;
    let _e45 = transition((&param_7));
    _fragColor = _e45;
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
