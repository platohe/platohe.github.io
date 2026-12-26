const e=`// TangentMotionBlur — WGSL, generated from https://github.com/gl-transitions/gl-transitions/blob/master/transitions/TangentMotionBlur.glsl
// Author: chenkai
// License: MIT
// Description: The outgoing image is flung away along a curve with motion blur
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
    let _e40 = (*uv)[0u];
    let _e42 = (*uv)[1u];
    let _e45 = textureSampleLevel(_to, _sampler, vec2<f32>(_e40, (1f - _e42)), 0f);
    return _e45;
}

fn rand(co: ptr<function, vec2<f32>>) -> f32 {
    let _e39 = (*co);
    return fract((sin(dot(_e39, vec2<f32>(12.9898f, 78.233f))) * 43758.547f));
}

fn motionBlurTo(_st: ptr<function, vec2<f32>>, speed: ptr<function, vec2<f32>>) -> vec4<f32> {
    var texCoord: vec2<f32>;
    var color: vec3<f32>;
    var alpha: f32;
    var total: f32;
    var offset: f32;
    var param: vec2<f32>;
    var t: f32;
    var percent: f32;
    var weight: f32;
    var newuv: vec2<f32>;
    var c: vec4<f32>;
    var param_1: vec2<f32>;

    let _e52 = (*_st);
    texCoord = (_e52 / vec2<f32>(1f, 1f));
    color = vec3<f32>(0f, 0f, 0f);
    alpha = 0f;
    total = 0f;
    let _e54 = (*_st);
    param = _e54;
    let _e55 = rand((&param));
    offset = _e55;
    t = 0f;
    loop {
        let _e56 = t;
        if (_e56 <= 20f) {
            let _e58 = t;
            let _e59 = offset;
            percent = ((_e58 + _e59) / 20f);
            let _e62 = percent;
            let _e63 = percent;
            let _e64 = percent;
            weight = (4f * (_e62 - (_e63 * _e64)));
            let _e68 = texCoord;
            let _e69 = (*speed);
            let _e70 = percent;
            newuv = (_e68 + (_e69 * _e70));
            let _e73 = newuv;
            newuv = fract(_e73);
            let _e75 = newuv;
            param_1 = _e75;
            let _e76 = getToColor((&param_1));
            c = _e76;
            let _e77 = c;
            let _e80 = c[3u];
            let _e82 = weight;
            let _e84 = color;
            color = (_e84 + ((_e77.xyz * _e80) * _e82));
            let _e87 = c[3u];
            let _e88 = weight;
            let _e90 = alpha;
            alpha = (_e90 + (_e87 * _e88));
            let _e92 = weight;
            let _e93 = total;
            total = (_e93 + _e92);
            continue;
        } else {
            break;
        }
        continuing {
            let _e95 = t;
            t = (_e95 + 1f);
        }
    }
    let _e97 = color;
    let _e98 = alpha;
    let _e101 = (_e97 / vec3(max(_e98, 0.00001f)));
    let _e102 = alpha;
    let _e103 = total;
    return vec4<f32>(_e101.x, _e101.y, _e101.z, (_e102 / _e103));
}

fn getFromColor(uv_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    let _e40 = (*uv_1)[0u];
    let _e42 = (*uv_1)[1u];
    let _e45 = textureSampleLevel(_from, _sampler, vec2<f32>(_e40, (1f - _e42)), 0f);
    return _e45;
}

fn motionBlurFrom(_st_1: ptr<function, vec2<f32>>, speed_1: ptr<function, vec2<f32>>) -> vec4<f32> {
    var texCoord_1: vec2<f32>;
    var color_1: vec3<f32>;
    var alpha_1: f32;
    var total_1: f32;
    var offset_1: f32;
    var param_2: vec2<f32>;
    var t_1: f32;
    var percent_1: f32;
    var weight_1: f32;
    var newuv_1: vec2<f32>;
    var c_1: vec4<f32>;
    var param_3: vec2<f32>;

    let _e52 = (*_st_1);
    texCoord_1 = (_e52 / vec2<f32>(1f, 1f));
    color_1 = vec3<f32>(0f, 0f, 0f);
    alpha_1 = 0f;
    total_1 = 0f;
    let _e54 = (*_st_1);
    param_2 = _e54;
    let _e55 = rand((&param_2));
    offset_1 = _e55;
    t_1 = 0f;
    loop {
        let _e56 = t_1;
        if (_e56 <= 20f) {
            let _e58 = t_1;
            let _e59 = offset_1;
            percent_1 = ((_e58 + _e59) / 20f);
            let _e62 = percent_1;
            let _e63 = percent_1;
            let _e64 = percent_1;
            weight_1 = (4f * (_e62 - (_e63 * _e64)));
            let _e68 = texCoord_1;
            let _e69 = (*speed_1);
            let _e70 = percent_1;
            newuv_1 = (_e68 + (_e69 * _e70));
            let _e73 = newuv_1;
            newuv_1 = fract(_e73);
            let _e75 = newuv_1;
            param_3 = _e75;
            let _e76 = getFromColor((&param_3));
            c_1 = _e76;
            let _e77 = c_1;
            let _e80 = c_1[3u];
            let _e82 = weight_1;
            let _e84 = color_1;
            color_1 = (_e84 + ((_e77.xyz * _e80) * _e82));
            let _e87 = c_1[3u];
            let _e88 = weight_1;
            let _e90 = alpha_1;
            alpha_1 = (_e90 + (_e87 * _e88));
            let _e92 = weight_1;
            let _e93 = total_1;
            total_1 = (_e93 + _e92);
            continue;
        } else {
            break;
        }
        continuing {
            let _e95 = t_1;
            t_1 = (_e95 + 1f);
        }
    }
    let _e97 = color_1;
    let _e98 = alpha_1;
    let _e101 = (_e97 / vec3(max(_e98, 0.00001f)));
    let _e102 = alpha_1;
    let _e103 = total_1;
    return vec4<f32>(_e101.x, _e101.y, _e101.z, (_e102 / _e103));
}

fn rotateUv(uv_2: ptr<function, vec2<f32>>, angle: ptr<function, f32>, anchor: ptr<function, vec2<f32>>, zDirection: ptr<function, f32>) -> vec2<f32> {
    var s: f32;
    var c_2: f32;
    var m: mat2x2<f32>;

    let _e45 = (*uv_2);
    let _e46 = (*anchor);
    (*uv_2) = (_e45 - _e46);
    let _e48 = (*angle);
    s = sin(_e48);
    let _e50 = (*angle);
    c_2 = cos(_e50);
    let _e52 = c_2;
    let _e53 = s;
    let _e55 = s;
    let _e56 = c_2;
    m = mat2x2<f32>(vec2<f32>(_e52, -(_e53)), vec2<f32>(_e55, _e56));
    let _e60 = m;
    let _e61 = (*uv_2);
    (*uv_2) = (_e60 * _e61);
    let _e63 = (*anchor);
    let _e64 = (*uv_2);
    (*uv_2) = (_e64 + _e63);
    let _e66 = (*uv_2);
    return _e66;
}

fn normpdf(x: ptr<function, f32>) -> f32 {
    var d: f32;

    let _e40 = (*x);
    d = (_e40 - 0.5f);
    let _e42 = d;
    let _e44 = d;
    return exp(((-20f * _e42) * _e44));
}

fn C(aA1_: ptr<function, f32>) -> f32 {
    let _e39 = (*aA1_);
    return (3f * _e39);
}

fn B(aA1_1: ptr<function, f32>, aA2_: ptr<function, f32>) -> f32 {
    let _e40 = (*aA2_);
    let _e42 = (*aA1_1);
    return ((3f * _e40) - (6f * _e42));
}

fn A(aA1_2: ptr<function, f32>, aA2_1: ptr<function, f32>) -> f32 {
    let _e40 = (*aA2_1);
    let _e43 = (*aA1_2);
    return ((1f - (3f * _e40)) + (3f * _e43));
}

fn CalcBezier(aT: ptr<function, f32>, aA1_3: ptr<function, f32>, aA2_2: ptr<function, f32>) -> f32 {
    var param_4: f32;
    var param_5: f32;
    var param_6: f32;
    var param_7: f32;
    var param_8: f32;

    let _e46 = (*aA1_3);
    param_4 = _e46;
    let _e47 = (*aA2_2);
    param_5 = _e47;
    let _e48 = A((&param_4), (&param_5));
    let _e49 = (*aT);
    let _e51 = (*aA1_3);
    param_6 = _e51;
    let _e52 = (*aA2_2);
    param_7 = _e52;
    let _e53 = B((&param_6), (&param_7));
    let _e55 = (*aT);
    let _e57 = (*aA1_3);
    param_8 = _e57;
    let _e58 = C((&param_8));
    let _e60 = (*aT);
    return (((((_e48 * _e49) + _e53) * _e55) + _e58) * _e60);
}

fn GetSlope(aT_1: ptr<function, f32>, aA1_4: ptr<function, f32>, aA2_3: ptr<function, f32>) -> f32 {
    var param_9: f32;
    var param_10: f32;
    var param_11: f32;
    var param_12: f32;
    var param_13: f32;

    let _e46 = (*aA1_4);
    param_9 = _e46;
    let _e47 = (*aA2_3);
    param_10 = _e47;
    let _e48 = A((&param_9), (&param_10));
    let _e50 = (*aT_1);
    let _e52 = (*aT_1);
    let _e54 = (*aA1_4);
    param_11 = _e54;
    let _e55 = (*aA2_3);
    param_12 = _e55;
    let _e56 = B((&param_11), (&param_12));
    let _e58 = (*aT_1);
    let _e61 = (*aA1_4);
    param_13 = _e61;
    let _e62 = C((&param_13));
    return (((((3f * _e48) * _e50) * _e52) + ((2f * _e56) * _e58)) + _e62);
}

fn GetTForX(aX: ptr<function, f32>, mX1_: ptr<function, f32>, mX2_: ptr<function, f32>) -> f32 {
    var aGuessT: f32;
    var i: i32;
    var currentSlope: f32;
    var param_14: f32;
    var param_15: f32;
    var param_16: f32;
    var currentX: f32;
    var param_17: f32;
    var param_18: f32;
    var param_19: f32;

    let _e51 = (*aX);
    aGuessT = _e51;
    i = 0i;
    loop {
        let _e52 = i;
        if (_e52 < 4i) {
            let _e54 = aGuessT;
            param_14 = _e54;
            let _e55 = (*mX1_);
            param_15 = _e55;
            let _e56 = (*mX2_);
            param_16 = _e56;
            let _e57 = GetSlope((&param_14), (&param_15), (&param_16));
            currentSlope = _e57;
            let _e58 = currentSlope;
            if (_e58 == 0f) {
                let _e60 = aGuessT;
                return _e60;
            }
            let _e61 = aGuessT;
            param_17 = _e61;
            let _e62 = (*mX1_);
            param_18 = _e62;
            let _e63 = (*mX2_);
            param_19 = _e63;
            let _e64 = CalcBezier((&param_17), (&param_18), (&param_19));
            let _e65 = (*aX);
            currentX = (_e64 - _e65);
            let _e67 = currentX;
            let _e68 = currentSlope;
            let _e70 = aGuessT;
            aGuessT = (_e70 - (_e67 / _e68));
            continue;
        } else {
            break;
        }
        continuing {
            let _e72 = i;
            i = (_e72 + 1i);
        }
    }
    let _e74 = aGuessT;
    return _e74;
}

fn KeySpline(aX_1: ptr<function, f32>, mX1_1: ptr<function, f32>, mY1_: ptr<function, f32>, mX2_1: ptr<function, f32>, mY2_: ptr<function, f32>) -> f32 {
    var param_20: f32;
    var param_21: f32;
    var param_22: f32;
    var param_23: f32;
    var param_24: f32;
    var param_25: f32;

    let _e49 = (*mX1_1);
    let _e50 = (*mY1_);
    let _e52 = (*mX2_1);
    let _e53 = (*mY2_);
    if ((_e49 == _e50) && (_e52 == _e53)) {
        let _e56 = (*aX_1);
        return _e56;
    }
    let _e57 = (*aX_1);
    param_20 = _e57;
    let _e58 = (*mX1_1);
    param_21 = _e58;
    let _e59 = (*mX2_1);
    param_22 = _e59;
    let _e60 = GetTForX((&param_20), (&param_21), (&param_22));
    param_23 = _e60;
    let _e61 = (*mY1_);
    param_24 = _e61;
    let _e62 = (*mY2_);
    param_25 = _e62;
    let _e63 = CalcBezier((&param_23), (&param_24), (&param_25));
    return _e63;
}

fn transition(uv_3: ptr<function, vec2<f32>>) -> vec4<f32> {
    var myst: vec2<f32>;
    var animationTime: f32;
    var easingTime: f32;
    var param_26: f32;
    var param_27: f32;
    var param_28: f32;
    var param_29: f32;
    var param_30: f32;
    var blur: f32;
    var param_31: f32;
    var r: f32;
    var rotation: f32;
    var mystCurrent: vec2<f32>;
    var param_32: vec2<f32>;
    var param_33: f32;
    var param_34: vec2<f32>;
    var param_35: f32;
    var timeInterval: f32;
    var mystNext: vec2<f32>;
    var param_36: vec2<f32>;
    var param_37: f32;
    var param_38: vec2<f32>;
    var param_39: f32;
    var speed_2: vec2<f32>;
    var param_40: vec2<f32>;
    var param_41: vec2<f32>;
    var param_42: vec2<f32>;
    var param_43: vec2<f32>;

    let _e67 = (*uv_3);
    myst = _e67;
    let _e69 = uniforms.progress;
    animationTime = _e69;
    let _e70 = animationTime;
    param_26 = _e70;
    param_27 = 0.68f;
    param_28 = 0.01f;
    param_29 = 0.17f;
    param_30 = 0.98f;
    let _e71 = KeySpline((&param_26), (&param_27), (&param_28), (&param_29), (&param_30));
    easingTime = _e71;
    let _e72 = easingTime;
    param_31 = _e72;
    let _e73 = normpdf((&param_31));
    blur = (max((_e73 - 0.006737947f), 0f) / 0.99326205f);
    r = 0f;
    rotation = 3.14159f;
    let _e77 = easingTime;
    if (_e77 <= 0.5f) {
        let _e79 = rotation;
        let _e80 = easingTime;
        r = (_e79 * _e80);
    } else {
        let _e82 = rotation;
        let _e84 = rotation;
        let _e85 = easingTime;
        r = (-(_e82) + (_e84 * _e85));
    }
    let _e88 = myst;
    mystCurrent = _e88;
    let _e90 = uniforms.ratio;
    let _e93 = mystCurrent[1u];
    mystCurrent[1u] = (_e93 * (1f / _e90));
    let _e96 = mystCurrent;
    param_32 = _e96;
    let _e97 = r;
    param_33 = _e97;
    param_34 = vec2<f32>(1f, 0f);
    param_35 = -1f;
    let _e98 = rotateUv((&param_32), (&param_33), (&param_34), (&param_35));
    mystCurrent = _e98;
    let _e100 = uniforms.ratio;
    let _e102 = mystCurrent[1u];
    mystCurrent[1u] = (_e102 * _e100);
    timeInterval = 0.0334f;
    let _e105 = easingTime;
    if (_e105 <= 0.5f) {
        let _e107 = rotation;
        let _e108 = easingTime;
        let _e109 = timeInterval;
        r = (_e107 * (_e108 + _e109));
    } else {
        let _e112 = rotation;
        let _e114 = rotation;
        let _e115 = easingTime;
        let _e116 = timeInterval;
        r = (-(_e112) + (_e114 * (_e115 + _e116)));
    }
    let _e120 = myst;
    mystNext = _e120;
    let _e122 = uniforms.ratio;
    let _e125 = mystNext[1u];
    mystNext[1u] = (_e125 * (1f / _e122));
    let _e128 = mystNext;
    param_36 = _e128;
    let _e129 = r;
    param_37 = _e129;
    param_38 = vec2<f32>(1f, 0f);
    param_39 = -1f;
    let _e130 = rotateUv((&param_36), (&param_37), (&param_38), (&param_39));
    mystNext = _e130;
    let _e132 = uniforms.ratio;
    let _e134 = mystNext[1u];
    mystNext[1u] = (_e134 * _e132);
    let _e137 = mystNext;
    let _e138 = mystCurrent;
    let _e140 = timeInterval;
    let _e143 = blur;
    speed_2 = ((((_e137 - _e138) / vec2(_e140)) * _e143) * 0.5f);
    let _e146 = easingTime;
    if (_e146 <= 0.5f) {
        let _e148 = mystCurrent;
        param_40 = _e148;
        let _e149 = speed_2;
        param_41 = _e149;
        let _e150 = motionBlurFrom((&param_40), (&param_41));
        return _e150;
    } else {
        let _e151 = mystCurrent;
        param_42 = _e151;
        let _e152 = speed_2;
        param_43 = _e152;
        let _e153 = motionBlurTo((&param_42), (&param_43));
        return _e153;
    }
}

fn main_1() {
    var param_44: vec2<f32>;

    let _e39 = _uv_1;
    param_44 = _e39;
    let _e40 = transition((&param_44));
    _fragColor = _e40;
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
