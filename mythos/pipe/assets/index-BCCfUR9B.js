var j=Object.defineProperty;var D=e=>{throw TypeError(e)};var P=(e,s,r)=>s in e?j(e,s,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[s]=r;var k=(e,s,r)=>P(e,typeof s!="symbol"?s+"":s,r),S=(e,s,r)=>s.has(e)||D("Cannot "+r);var d=(e,s,r)=>(S(e,s,"read from private field"),r?r.call(e):s.get(e)),y=(e,s,r)=>s.has(e)?D("Cannot add the same private member more than once"):s instanceof WeakSet?s.add(e):s.set(e,r),b=(e,s,r,t)=>(S(e,s,"write to private field"),t?t.call(e,r):s.set(e,r),r);/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */let Z=/^(\d{4}-\d{2}-\d{2})?[T ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|[-+]\d{2}:\d{2})?$/i;var A,C,h;const v=class v extends Date{constructor(r){let t=!0,i=!0,l="Z";if(typeof r=="string"){let n=r.match(Z);n?(n[1]||(t=!1,r=`0000-01-01T${r}`),i=!!n[2],i&&r[10]===" "&&(r=r.replace(" ","T")),n[2]&&+n[2]>23?r="":(l=n[3]||null,r=r.toUpperCase(),!l&&i&&(r+="Z"))):r=""}super(r);y(this,A,!1);y(this,C,!1);y(this,h,null);isNaN(this.getTime())||(b(this,A,t),b(this,C,i),b(this,h,l))}isDateTime(){return d(this,A)&&d(this,C)}isLocal(){return!d(this,A)||!d(this,C)||!d(this,h)}isDate(){return d(this,A)&&!d(this,C)}isTime(){return d(this,C)&&!d(this,A)}isValid(){return d(this,A)||d(this,C)}toISOString(){let r=super.toISOString();if(this.isDate())return r.slice(0,10);if(this.isTime())return r.slice(11,23);if(d(this,h)===null)return r.slice(0,-1);if(d(this,h)==="Z")return r;let t=+d(this,h).slice(1,3)*60+ +d(this,h).slice(4,6);return t=d(this,h)[0]==="-"?t:-t,new Date(this.getTime()-t*6e4).toISOString().slice(0,-1)+d(this,h)}static wrapAsOffsetDateTime(r,t="Z"){let i=new v(r);return b(i,h,t),i}static wrapAsLocalDateTime(r){let t=new v(r);return b(t,h,null),t}static wrapAsLocalDate(r){let t=new v(r);return b(t,C,!1),b(t,h,null),t}static wrapAsLocalTime(r){let t=new v(r);return b(t,A,!1),b(t,h,null),t}};A=new WeakMap,C=new WeakMap,h=new WeakMap;let O=v;/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */function $(e,s){let r=e.slice(0,s).split(/\r\n|\n|\r/g);return[r.length,r.pop().length+1]}function R(e,s,r){let t=e.split(/\r\n|\n|\r/g),i="",l=(Math.log10(s+1)|0)+1;for(let n=s-1;n<=s+1;n++){let o=t[n-1];o&&(i+=n.toString().padEnd(l," "),i+=":  ",i+=o,i+=`
`,n===s&&(i+=" ".repeat(l+r+2),i+=`^
`))}return i}class f extends Error{constructor(r,t){const[i,l]=$(t.toml,t.ptr),n=R(t.toml,i,l);super(`Invalid TOML document: ${r}

${n}`,t);k(this,"line");k(this,"column");k(this,"codeblock");this.line=i,this.column=l,this.codeblock=n}}/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */function I(e,s=0){let r=e.indexOf(`
`,s);return e.charCodeAt(r-1)===13&&r--,r}function E(e){for(;e.p<e.s.length;e.p++){let s=e.s.charCodeAt(e.p);if(s===10)break;if(s===13&&e.s.charCodeAt(e.p+1)===10){e.p++;break}if(s<32&&s!==9||s===127)throw new f("control characters are not allowed in comments",{toml:e.s,ptr:e.p})}}function g(e,s,r){let t;for(;;){for(;(t=e.s.charCodeAt(e.p))===32||t===9||!s&&(t===10||t===13&&e.s.charCodeAt(e.p+1)===10);)e.p++;if(r||t!==35)break;E(e)}}function V(e,s,r){let t=e.p;if(!r){t=I(e.s,t),e.p=t<0?e.s.length:t;return}for(;e.p<e.s.length;e.p++){let i=e.s.charCodeAt(e.p);if(i===35)E(e);else if(i===r||i===s)return}throw new f("cannot find end of structure",{toml:e.s,ptr:t})}/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */let F=/^((0x[0-9a-fA-F](_?[0-9a-fA-F])*)|(([+-]|0[ob])?\d(_?\d)*))$/,M=/^[+-]?\d(_?\d)*(\.\d(_?\d)*)?([eE][+-]?\d(_?\d)*)?$/,z=/^[+-]?0[0-9_]/;function N(e){let s=e.p,r=e.s.charCodeAt(e.p++),t=r,i=r===39,l=r===e.s.charCodeAt(e.p)&&r===e.s.charCodeAt(e.p+1);l&&((r=e.s.charCodeAt(e.p+=2))===10?e.p++:r===13&&e.s.charCodeAt(e.p+1)===10&&(e.p+=2));let n="",o=e.p,a=0;for(;e.p<e.s.length;e.p++)if(r=e.s.charCodeAt(e.p),l&&(r===10||r===13&&e.s.charCodeAt(e.p+1)===10))a=a&&3;else{if(r<32&&r!==9||r===127)throw new f("control characters are not allowed in strings",{toml:e.s,ptr:e.p});if((!a||a===3)&&r===t&&(!l||e.s.charCodeAt(e.p+1)===t&&e.s.charCodeAt(e.p+2)===t))return l&&(e.s.charCodeAt(e.p+3)===t&&e.p++,e.s.charCodeAt(e.p+3)===t&&e.p++),a||(n+=e.s.slice(o,e.p)),e.p+=l?3:1,n;if(!a)!i&&r===92&&(n+=e.s.slice(o,o=e.p),a=1);else if(a===1)if(r===120||r===117||r===85){let p=0,w=r===120?2:r===117?4:8;for(let u=0;u<w;u++,e.p++){let m=e.s.charCodeAt(e.p+1),c=m>=48&&m<=57?m-48:m>=65&&m<=70?m-65+10:m>=97&&m<=102?m-97+10:-1;if(c<0)throw new f("invalid non-hex character in unicode escape",{toml:e.s,ptr:e.p+1});p=p<<4|c}if(p<0||p>1114111||p>=55296&&p<=57343)throw new f("invalid unicode escape",{toml:e.s,ptr:e.p});n+=String.fromCodePoint(p),o=e.p+1,a=0}else if(r===32||r===9)a=2;else{if(r===98)n+="\b";else if(r===116)n+="	";else if(r===110)n+=`
`;else if(r===102)n+="\f";else if(r===114)n+="\r";else if(r===101)n+="\x1B";else if(r===34)n+='"';else if(r===92)n+="\\";else throw new f("unrecognized escape sequence",{toml:e.s,ptr:e.p});o=e.p+1,a=0}else if(r!==32&&r!==9){if(a===2)throw new f("invalid escape: only line-ending whitespace may be escaped",{toml:e.s,ptr:o});a=!i&&r===92?1:0,o=e.p}}throw new f("unfinished string",{toml:e.s,ptr:s})}function G(e,s,r){let t=e.s.slice(s,r),i=t.indexOf("#");return i>0&&(E({s:t,p:i}),t=t.slice(0,i)),t.trimEnd()}function K(e,s,r){let t=e.p,i={toml:e.s,ptr:t};V(e,44,r);let l=G(e,t,e.p);if(!l)throw new f("incomplete declaration: value expected",i);if(l==="-inf")return-1/0;if(l==="inf"||l==="+inf")return 1/0;if(l==="nan"||l==="+nan"||l==="-nan")return NaN;if(l==="-0")return s?0n:0;let n=F.test(l);if(n||M.test(l)){if(z.test(l))throw new f("leading zeroes are not allowed",i);l=l.replace(/_/g,"");let a=+l;if(isNaN(a))throw new f("invalid number",i);if(n){if((n=!Number.isSafeInteger(a))&&!s)throw new f("integer value cannot be represented losslessly",i);(n||s===!0)&&(a=BigInt(l))}return a}const o=new O(l);if(!o.isValid())throw new f("invalid value",i);return o}/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */function _(e,s,r){let t=e.p,i=e.s.charCodeAt(t);if(i===91||i===123){if(!e.d--)throw new f("document contains excessively nested structures. aborting.",{toml:e.s,ptr:t});let l=i===91?q(e,r):X(e,r);return e.d++,l}if(i===34||i===39)return N(e);if(i===116){if(e.s.charCodeAt(++e.p)!==114||e.s.charCodeAt(++e.p)!==117||e.s.charCodeAt(++e.p)!==101)throw new f("invalid value",{toml:e.s,ptr:t});return e.p++,!0}if(i===102){if(e.s.charCodeAt(++e.p)!==97||e.s.charCodeAt(++e.p)!==108||e.s.charCodeAt(++e.p)!==115||e.s.charCodeAt(++e.p)!==101)throw new f("invalid value",{toml:e.s,ptr:t});return e.p++,!1}return K(e,r,s)}/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */let U=/^[a-zA-Z0-9-_]+[ \t]*$/;function T(e,s="="){let r=e.p,t=r-1,i=[],l=e.s.indexOf(s,r);if(l<0)throw new f("incomplete key-value: cannot find end of key",{toml:e.s,ptr:r});do{let n=e.s.charCodeAt(e.p=++t);if(n!==32&&n!==9)if(n===34||n===39){if(n===e.s.charCodeAt(e.p+1)&&n===e.s.charCodeAt(e.p+2))throw new f("multiline strings are not allowed in keys",{toml:e.s,ptr:e.p});let o=N(e);t=e.s.indexOf(".",e.p);let a=e.s.slice(e.p,t<0||t>l?l:t),p=I(a);if(p>-1)throw new f("newlines are not allowed in keys",{toml:e.s,ptr:p});if(a.trimStart())throw new f("found extra tokens after the string part",{toml:e.s,ptr:e.p});if(l<e.p&&(l=e.s.indexOf(s,e.p),l<0))throw new f("incomplete key-value: cannot find end of key",{toml:e.s,ptr:r});i.push(o)}else{t=e.s.indexOf(".",e.p);let o=e.s.slice(e.p,t<0||t>l?l:t);if(!U.test(o))throw new f("only letter, numbers, dashes and underscores are allowed in keys",{toml:e.s,ptr:e.p});i.push(o.trimEnd())}}while(t+1&&t<l);return e.p=l+1,g(e,!0,!0),i}function X(e,s){let r={},t=new Set,i;for(e.p++;e.p<e.s.length;){if(g(e),(i=e.s.charCodeAt(e.p))===125)return e.p++,r;let l,n=r,o=!1,a=e.p,p=T(e);for(let u=0;u<p.length;u++){if(u&&(n=o?n[l]:n[l]={}),l=p[u],(o=Object.hasOwn(n,l))&&(typeof n[l]!="object"||t.has(n[l])))throw new f("trying to redefine an already defined value",{toml:e.s,ptr:a});!o&&l==="__proto__"&&Object.defineProperty(n,l,{enumerable:!0,configurable:!0,writable:!0})}if(o)throw new f("trying to redefine an already defined value",{toml:e.s,ptr:e.p});let w=_(e,125,s);if(t.add(n[l]=w),g(e),(i=e.s.charCodeAt(e.p++))===125)return r;if(i!==44)throw new f("expected comma or end of structure",{toml:e.s,ptr:e.p-1})}throw new f("unfinished table encountered",{toml:e.s,ptr:e.p})}function q(e,s){let r=[],t;for(e.p++;e.p<e.s.length;){if(g(e),(t=e.s.charCodeAt(e.p))===93)return e.p++,r;if(r.push(_(e,93,s)),g(e),(t=e.s.charCodeAt(e.p++))===93)return r;if(t!==44)throw new f("expected comma or end of structure",{toml:e.s,ptr:e.p-1})}throw new f("unfinished array encountered",{toml:e.s,ptr:e.p})}/*!
 * Copyright (c) Squirrel Chat et al., All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 *    list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
 * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
 * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
 * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */function L(e,s,r,t){var p,w;let i=s,l=r,n,o=!1,a;for(let u=0;u<e.length;u++){if(u){if(i=o?i[n]:i[n]={},l=(a=l[n]).c,t===0&&(a.t===1||a.t===2))return null;if(a.t===2){let m=i.length-1;i=i[m],l=l[m].c}}if(n=e[u],(o=Object.hasOwn(i,n))&&((p=l[n])==null?void 0:p.t)===0&&((w=l[n])!=null&&w.d))return null;o||(n==="__proto__"&&(Object.defineProperty(i,n,{enumerable:!0,configurable:!0,writable:!0}),Object.defineProperty(l,n,{enumerable:!0,configurable:!0,writable:!0})),l[n]={t:u<e.length-1&&t===2?3:t,d:!1,i:0,c:{}})}if(a=l[n],a.t!==t&&!(t===1&&a.t===3)||(t===2&&(a.d||(a.d=!0,i[n]=[]),i[n].push(i={}),a.c[a.i++]=a={t:1,d:!1,i:0,c:{}}),a.d))return null;if(a.d=!0,t===1)i=o?i[n]:i[n]={};else if(t===0&&o)return null;return[n,i,a.c]}function H(e,{maxDepth:s=1e3,integersAsBigInt:r}={}){let t={s:e,p:0,d:s},i={},l={},n,o=i,a=l;for(g(t);t.p<e.length;){if(e.charCodeAt(t.p)===91){let p=e.charCodeAt(++t.p)===91;n=t.p+=+p;let w=T(t,"]");if(p){if(e.charCodeAt(t.p-1)!==93)throw new f("expected end of table declaration",{toml:e,ptr:t.p-1});t.p++}let u=L(w,i,l,p?2:1);if(!u)throw new f("trying to redefine an already defined table or value",{toml:e,ptr:n});a=u[2],o=u[1]}else{n=t.p;let p=T(t),w=L(p,o,a,0);if(!w)throw new f("trying to redefine an already defined table or value",{toml:e,ptr:n});w[1][w[0]]=_(t,void 0,r)}if(g(t,!0),t.p<e.length&&(n=e.charCodeAt(t.p))!==10&&n!==13)throw new f("each key-value declaration must be followed by an end-of-line",{toml:e,ptr:t.p});g(t)}return i}export{O as TomlDate,f as TomlError,H as parse};
