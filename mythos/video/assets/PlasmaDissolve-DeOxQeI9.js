const e=`// PlasmaDissolve — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/PlasmaDissolve.glsl
// Author: gre
// License: MIT
// Description: A flowing plasma of sine waves, as in the old demos, draws moving bands through which the incoming image spreads like tendrils, with a glowing edge
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    scale: f32,
    smoothness: f32,
    flow: f32,
    edgeColor: vec3<f32>,
    edgeStrength: f32,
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
    let _e35 = (*uv)[0u];
    let _e37 = (*uv)[1u];
    let _e40 = textureSampleLevel(_to, _sampler, vec2<f32>(_e35, (1f - _e37)), 0f);
    return _e40;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e35 = (*uv_1)[0u];
    let _e37 = (*uv_1)[1u];
    let _e40 = textureSampleLevel(_from, _sampler, vec2<f32>(_e35, (1f - _e37)), 0f);
    return _e40;
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var a: vec4<f32>;
    var param: vec2<f32>;
    var b: vec4<f32>;
    var param_1: vec2<f32>;
    var p: vec2<f32>;
    var t: f32;
    var v: f32;
    var s: f32;
    var threshold: f32;
    var m: f32;
    var col: vec4<f32>;
    var glow: f32;

    let _e46 = (*uv_2);
    param = _e46;
    let _e47 = getFromColor((&param));
    a = _e47;
    let _e48 = (*uv_2);
    param_1 = _e48;
    let _e49 = getToColor((&param_1));
    b = _e49;
    let _e50 = (*uv_2);
    let _e54 = uniforms.ratio;
    let _e58 = uniforms.scale;
    p = (((((_e50 - vec2(0.5f)) * vec2<f32>(_e54, 1f)) * max(_e58, 0f)) * 2f) * 3.1415927f);
    let _e64 = uniforms.flow;
    let _e67 = uniforms.progress;
    t = ((clamp(_e64, 0f, 1f) * _e67) * 0.5f);
    let _e71 = p[0u];
    let _e73 = t;
    let _e77 = p[1u];
    let _e79 = t;
    let _e85 = p[0u];
    let _e88 = p[1u];
    let _e92 = t;
    let _e97 = p;
    let _e99 = uniforms.scale;
    let _e107 = t;
    v = (((sin(((_e71 * 0.6f) + _e73)) + sin(((_e77 * 0.8f) - (_e79 * 0.8f)))) + sin(((((_e85 * 0.5f) + (_e88 * 0.7f)) * 0.7f) + (_e92 * 0.6f)))) + sin(((length((_e97 - (((vec2<f32>(0.15f, -0.1f) * max(_e99, 0f)) * 2f) * 3.1415927f))) * 0.9f) - (_e107 * 1.2f))));
    let _e112 = v;
    v = abs(((fract(((_e112 * 0.25f) + 0.5f)) * 2f) - 1f));
    let _e120 = uniforms.smoothness;
    s = max(_e120, 0.001f);
    let _e122 = s;
    let _e124 = s;
    let _e127 = uniforms.progress;
    threshold = mix(-(_e122), (1f + _e124), _e127);
    let _e129 = threshold;
    let _e130 = s;
    let _e132 = threshold;
    let _e133 = s;
    let _e135 = v;
    m = (1f - smoothstep((_e129 - _e130), (_e132 + _e133), _e135));
    let _e138 = a;
    let _e141 = a[3u];
    let _e142 = (_e138.xyz * _e141);
    let _e144 = a[3u];
    let _e149 = b;
    let _e152 = b[3u];
    let _e153 = (_e149.xyz * _e152);
    let _e155 = b[3u];
    let _e160 = m;
    col = mix(vec4<f32>(_e142.x, _e142.y, _e142.z, _e144), vec4<f32>(_e153.x, _e153.y, _e153.z, _e155), vec4(_e160));
    let _e164 = col[3u];
    if (_e164 <= 0f) {
        return vec4<f32>(0f, 0f, 0f, 0f);
    }
    let _e166 = m;
    let _e168 = m;
    let _e172 = uniforms.edgeStrength;
    glow = (((4f * _e166) * (1f - _e168)) * max(_e172, 0f));
    let _e175 = col;
    let _e178 = col[3u];
    let _e182 = uniforms.edgeColor;
    let _e183 = glow;
    let _e185 = ((_e175.xyz / vec3(_e178)) + (_e182 * _e183));
    let _e187 = col[3u];
    return vec4<f32>(_e185.x, _e185.y, _e185.z, _e187);
}

fn main_1() {
    var param_2: vec2<f32>;

    let _e34 = _uv_1;
    param_2 = _e34;
    let _e35 = transition((&param_2));
    _fragColor = _e35;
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
