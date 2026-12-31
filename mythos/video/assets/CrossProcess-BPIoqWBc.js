const e=`// CrossProcess — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/CrossProcess.glsl
// Author: gre
// License: MIT
// Description: The picture takes on a cross-processed look with punchy reds and yellows and lifted blue shadows while its three dye layers develop the incoming picture out of step, red from the highlights down, blue from the shadows up and green from the midtones, before the curves relax
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    strength: f32,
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

fn curves(c: ptr<function, vec3<f32>>, k: ptr<function, f32>) -> vec3<f32> {
    var s: vec3<f32>;
    var x: vec3<f32>;

    let _e35 = (*c);
    let _e36 = (*c);
    let _e38 = (*c);
    s = ((_e35 * _e36) * (vec3(3f) - (_e38 * 2f)));
    let _e44 = (*c)[0u];
    let _e46 = s[0u];
    let _e48 = (*k);
    let _e51 = (*c)[1u];
    let _e53 = s[1u];
    let _e56 = (*k);
    let _e59 = (*c)[2u];
    let _e61 = (*c)[2u];
    let _e64 = (*k);
    x = vec3<f32>(mix(_e44, (_e46 * 1.08f), _e48), mix(_e51, ((_e53 * 1.05f) + 0.02f), _e56), mix(_e59, (0.22f + (0.55f * _e61)), _e64));
    let _e67 = x;
    return clamp(_e67, vec3(0f), vec3(1f));
}

fn getToColor(uv: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e33 = (*uv)[0u];
    let _e35 = (*uv)[1u];
    let _e38 = textureSampleLevel(_to, _sampler, vec2<f32>(_e33, (1f - _e35)), 0f);
    return _e38;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e33 = (*uv_1)[0u];
    let _e35 = (*uv_1)[1u];
    let _e38 = textureSampleLevel(_from, _sampler, vec2<f32>(_e33, (1f - _e35)), 0f);
    return _e38;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p: f32;
    var a: vec4<f32>;
    var param: vec2<f32>;
    var b: vec4<f32>;
    var param_1: vec2<f32>;
    var look: f32;
    var tone: vec3<f32>;
    var order: vec3<f32>;
    var t: vec3<f32>;
    var w: vec3<f32>;
    var c_1: vec3<f32>;
    var param_2: vec3<f32>;
    var param_3: f32;

    let _e46 = uniforms.progress;
    p = _e46;
    let _e47 = (*uv_2);
    param = _e47;
    let _e48 = getFromColor((&param));
    a = _e48;
    let _e49 = (*uv_2);
    param_1 = _e49;
    let _e50 = getToColor((&param_1));
    b = _e50;
    let _e52 = uniforms.strength;
    let _e53 = p;
    let _e56 = p;
    look = ((_e52 * smoothstep(0f, 0.22f, _e53)) * (1f - smoothstep(0.78f, 1f, _e56)));
    let _e60 = a;
    let _e62 = b;
    tone = ((_e60.xyz + _e62.xyz) * 0.5f);
    let _e67 = tone[0u];
    let _e70 = tone[1u];
    let _e76 = tone[2u];
    order = clamp((((vec3<f32>((1f - _e67), (0.5f + (0.5f * abs((_e70 - 0.5f)))), _e76) - vec3(0.5f)) * 1.8f) + vec3(0.5f)), vec3(0f), vec3(1f));
    let _e86 = p;
    let _e91 = order;
    t = (((vec3(_e86) * 2.6f) - vec3(0.25f)) - (_e91 * 1.4f));
    let _e94 = t;
    w = smoothstep(vec3(0f), vec3(0.3f), (_e94 + vec3<f32>(-0.075f, 0f, 0.075f)));
    let _e99 = a;
    let _e101 = b;
    let _e103 = w;
    c_1 = mix(_e99.xyz, _e101.xyz, _e103);
    let _e105 = c_1;
    param_2 = _e105;
    let _e106 = look;
    param_3 = _e106;
    let _e107 = curves((&param_2), (&param_3));
    let _e109 = a[3u];
    let _e111 = b[3u];
    let _e113 = w[1u];
    return vec4<f32>(_e107.x, _e107.y, _e107.z, mix(_e109, _e111, _e113));
}

fn main_1() {
    var param_4: vec2<f32>;

    let _e32 = _uv_1;
    param_4 = _e32;
    let _e33 = transition((&param_4));
    _fragColor = _e33;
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
