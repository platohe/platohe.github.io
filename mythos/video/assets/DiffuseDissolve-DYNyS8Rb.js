const e=`// DiffuseDissolve — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/DiffuseDissolve.glsl
// Author: gre
// License: MIT
// Description: The outgoing image diffuses into a shimmering, grainy haze, as if its pixels were scattered further and further from where they belong, and the incoming image condenses back out of the haze as they settle into place
// Bindings and uniform layout: see the gl-transitions package README

struct Uniforms {
    progress: f32,
    ratio: f32,
    radius: f32,
    grainSize: f32,
    shimmer: f32,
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
    let _e36 = (*uv)[0u];
    let _e38 = (*uv)[1u];
    let _e41 = textureSampleLevel(_to, _sampler, vec2<f32>(_e36, (1f - _e38)), 0f);
    return _e41;
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e36 = (*uv_1)[0u];
    let _e38 = (*uv_1)[1u];
    let _e41 = textureSampleLevel(_from, _sampler, vec2<f32>(_e36, (1f - _e38)), 0f);
    return _e41;
}

fn mirror(v: ptr<function, vec2<f32>>) -> vec2<f32> {
    let _e35 = (*v);
    let _e36 = vec2(2f);
    return (vec2(1f) - abs((vec2(1f) - (_e35 - (floor((_e35 / _e36)) * _e36)))));
}

fn hash42(p: ptr<function, vec2<f32>>) -> vec4<f32> {
    var p4_: vec4<f32>;

    let _e36 = (*p);
    p4_ = fract((_e36.xyxy * vec4<f32>(0.1031f, 0.103f, 0.0973f, 0.1099f)));
    let _e40 = p4_;
    let _e41 = p4_;
    let _e46 = p4_;
    p4_ = (_e46 + vec4(dot(_e40, (_e41.wzxy + vec4(33.33f)))));
    let _e49 = p4_;
    let _e51 = p4_;
    let _e54 = p4_;
    return fract(((_e49.xxyz + _e51.yzzw) * _e54.zywx));
}

fn transition(uv_2: ptr<function, vec2<f32>>) -> vec4<f32> {
    var a: f32;
    var amount: f32;
    var cell: vec2<f32>;
    var h: vec4<f32>;
    var param: vec2<f32>;
    var angle: f32;
    var dist: f32;
    var offset: vec2<f32>;
    var suv: vec2<f32>;
    var param_1: vec2<f32>;
    var when: f32;
    var param_2: vec2<f32>;
    var m: f32;
    var param_3: vec2<f32>;
    var param_4: vec2<f32>;
    var param_5: vec2<f32>;
    var param_6: vec2<f32>;

    let _e53 = uniforms.progress;
    a = (1f - abs(((2f * _e53) - 1f)));
    let _e58 = a;
    let _e59 = a;
    let _e61 = a;
    amount = ((_e58 * _e59) * (3f - (2f * _e61)));
    let _e65 = (*uv_2);
    let _e67 = uniforms.ratio;
    let _e71 = uniforms.grainSize;
    cell = floor(((_e65 * vec2<f32>(_e67, 1f)) / vec2(max(_e71, 0.0001f))));
    let _e76 = cell;
    param = _e76;
    let _e77 = hash42((&param));
    h = _e77;
    let _e79 = h[0u];
    let _e81 = uniforms.shimmer;
    let _e83 = h[3u];
    let _e88 = uniforms.progress;
    angle = (6.2831855f * (_e79 + ((_e81 * ((2f * _e83) - 1f)) * _e88)));
    let _e93 = uniforms.radius;
    let _e94 = amount;
    let _e98 = h[1u];
    let _e100 = h[2u];
    dist = (((_e93 * _e94) * 0.5f) * (_e98 + _e100));
    let _e103 = dist;
    let _e104 = angle;
    let _e107 = uniforms.ratio;
    let _e109 = angle;
    offset = (vec2<f32>((cos(_e104) / _e107), sin(_e109)) * _e103);
    let _e113 = (*uv_2);
    let _e114 = offset;
    param_1 = (_e113 + _e114);
    let _e116 = mirror((&param_1));
    suv = _e116;
    let _e117 = cell;
    param_2 = (_e117 + vec2<f32>(0.5f, 0.25f));
    let _e119 = hash42((&param_2));
    when = (0.3f + (0.4f * _e119.x));
    let _e123 = when;
    let _e125 = when;
    let _e128 = uniforms.progress;
    m = smoothstep((_e123 - 0.1f), (_e125 + 0.1f), _e128);
    let _e130 = m;
    if (_e130 <= 0f) {
        let _e132 = suv;
        param_3 = _e132;
        let _e133 = getFromColor((&param_3));
        return _e133;
    }
    let _e134 = m;
    if (_e134 >= 1f) {
        let _e136 = suv;
        param_4 = _e136;
        let _e137 = getToColor((&param_4));
        return _e137;
    }
    let _e138 = suv;
    param_5 = _e138;
    let _e139 = getFromColor((&param_5));
    let _e140 = suv;
    param_6 = _e140;
    let _e141 = getToColor((&param_6));
    let _e142 = m;
    return mix(_e139, _e141, vec4(_e142));
}

fn main_1() {
    var param_7: vec2<f32>;

    let _e35 = _uv_1;
    param_7 = _e35;
    let _e36 = transition((&param_7));
    _fragColor = _e36;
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
