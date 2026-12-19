// GLSL for the hero avatar. All positions are in "art pixels" (the 1024px
// source portrait), x right, y up, z towards the camera.

// Dark studio: warm key from the upper left, cyan rim on the left, purple on
// the right. Shared by every material so reflections agree with each other.
const STUDIO = /* glsl */ `
  const vec3 KEY = vec3(-0.46, 0.56, 0.69);
  const vec3 CYAN = vec3(0.0, 0.78, 0.92);
  const vec3 PURPLE = vec3(0.36, 0.10, 1.0);

  vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }
  vec3 toDisplay(vec3 c) { return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); }

  float panel(vec3 r, vec3 dir, vec2 size, float soft) {
    vec3 x = normalize(cross(vec3(0.0, 1.0, 0.0), dir));
    vec3 y = cross(dir, x);
    vec2 d = abs(vec2(dot(r, x), dot(r, y))) - size;
    return (1.0 - smoothstep(-soft, soft, max(d.x, d.y))) * step(0.0, dot(r, dir));
  }

  vec3 studio(vec3 r) {
    vec3 c = vec3(0.02, 0.022, 0.03) + vec3(0.05) * max(r.y, 0.0);
    c += vec3(1.0, 0.95, 0.88) * 1.5 * panel(r, normalize(vec3(-0.55, 0.62, 0.56)), vec2(0.26, 0.2), 0.1);
    c += CYAN * 1.0 * panel(r, normalize(vec3(-0.98, 0.05, 0.1)), vec2(0.22, 0.6), 0.2);
    c += PURPLE * 0.8 * panel(r, normalize(vec3(0.98, 0.0, 0.12)), vec2(0.22, 0.6), 0.2);
    return c;
  }

  vec3 rim(vec3 n, float ndv) {
    float f = pow(1.0 - ndv, 2.6);
    return CYAN * f * smoothstep(0.05, 0.85, dot(n, normalize(vec3(-0.9, 0.3, 0.1))))
         + PURPLE * f * 0.8 * smoothstep(0.05, 0.85, dot(n, normalize(vec3(0.92, 0.15, 0.1))));
  }
`;

// Eyelids are closed curves over each socket. The same curves cut the socket
// out of the face, slide the lid skin, and shade the eyeball underneath.
const LIDS = /* glsl */ `
  uniform vec4 uEnds[2];  // x0, y0, x1, y1 of the eye corners
  uniform vec4 uUpper[2];
  uniform vec4 uLower[2];
  uniform vec2 uLid[2];   // x: upper closure (<0 opens wider), y: lower raise

  struct Lid { float t, w, upper, lower, restUpper, restLower; };

  Lid lidAt(float x, int i) {
    Lid l;
    vec4 e = uEnds[i];
    l.t = clamp((x - e.x) / (e.z - e.x), 0.0, 1.0);
    l.w = sqrt(l.t * (1.0 - l.t));
    vec4 p = vec4(1.0, l.t, l.t * l.t, l.t * l.t * l.t);
    float base = mix(e.y, e.w, l.t);
    l.restUpper = base - l.w * dot(uUpper[i], p);
    l.restLower = base + l.w * dot(uLower[i], p);
    float meet = mix(l.restUpper, l.restLower, 0.86);
    l.upper = mix(l.restUpper, meet, uLid[i].x);
    l.lower = mix(l.restLower, meet, uLid[i].y);
    return l;
  }
`;

export const surfaceVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSway;
  varying vec2 vUv;
  varying vec2 vArt;
  varying vec3 vWorld;

  void main() {
    vec3 p = position;
    vArt = vec2(p.x + 495.0, 500.0 - p.y);
    vUv = uv;
    // Hair tips drift a pixel or so; the scalp and face stay rigid.
    float tip = smoothstep(300.0, 40.0, vArt.y) * uSway;
    p.x += tip * (sin(uTime * 0.9 + vArt.x * 0.012) + 0.5 * sin(uTime * 1.7 + vArt.y * 0.03)) * 1.3;
    p.y += tip * sin(uTime * 1.1 + vArt.x * 0.02) * 0.7;
    vec4 w = modelMatrix * vec4(p, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const LIGHT_SURFACE = /* glsl */ `
  uniform mat3 uRot;

  // edge: 1 at the outer silhouette, 0 inside, so creases never pick up rim light
  vec3 lightSurface(vec3 base, vec3 nTex, vec3 world, float edge) {
    vec3 n;
    n.xy = nTex.xy * 2.0 - 1.0;
    n.z = sqrt(max(1.0 - dot(n.xy, n.xy), 0.02));
    n = normalize(uRot * n);
    float gloss = nTex.z;
    vec3 v = normalize(cameraPosition - world);
    float ndv = clamp(dot(n, v), 0.0, 1.0);
    vec3 key = normalize(KEY);

    // The art already carries soft baked light, so the key only models it.
    float wrap = clamp(dot(n, key) * 0.6 + 0.4, 0.0, 1.0);
    vec3 c = base * (vec3(0.56, 0.56, 0.60) + vec3(0.92, 0.90, 0.86) * wrap * wrap * 1.15);
    // Light bleeding through skin warms the terminator.
    float skin = smoothstep(0.04, 0.22, base.r - base.b);
    c += base * vec3(0.20, 0.035, 0.01) * skin * smoothstep(0.75, 0.2, wrap);

    vec3 h = normalize(key + v);
    float ndh = max(dot(n, h), 0.0);
    c += vec3(1.0, 0.95, 0.9) * pow(ndh, mix(14.0, 70.0, gloss)) * mix(0.02, 0.10, gloss);
    c += studio(reflect(-v, n)) * gloss * gloss * mix(0.3, 1.0, edge) * (0.06 + 0.45 * pow(1.0 - ndv, 3.0));
    vec3 side = normalize(n + vec3(0.0, 0.0, -0.35));
    c += (rim(n, ndv) * 1.1
        + CYAN * 0.10 * smoothstep(0.1, 0.8, -side.x)
        + PURPLE * 0.12 * smoothstep(0.1, 0.8, side.x)) * edge * mix(1.0, 0.4, skin);
    return c;
  }
`;

export const headFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uNormal;
  uniform vec4 uBox;
  uniform vec4 uFace;  // brow lift L/R, mouth x/y (art pixels)
  varying vec2 vUv;
  varying vec2 vArt;
  varying vec3 vWorld;
  ${STUDIO}
  ${LIGHT_SURFACE}
  ${LIDS}

  float blob(vec2 p, vec2 c, vec2 r) { vec2 d = (p - c) / r; return exp(-dot(d, d)); }

  void main() {
    vec2 p = vArt;
    float px = max(fwidth(vArt.y), 0.4);

    // Facial micro-movement
    vec2 q = p;
    q.y += uFace.x * blob(p, vec2(385.0, 418.0), vec2(75.0, 30.0));
    q.y += uFace.y * blob(p, vec2(568.0, 392.0), vec2(75.0, 30.0));
    q -= uFace.zw * blob(p, vec2(495.0, 618.0), vec2(80.0, 34.0));

    // Eyelids: skin between the crease and the lash line stretches with the lid
    int i = p.x < 482.0 ? 0 : 1;
    Lid l = lidAt(p.x, i);
    float hole = 0.0;
    float lash = 0.0;
    float wet = 0.0;
    float fold = 0.0;
    if (l.w > 0.0) {
      float crease = l.restUpper - 56.0 * l.w;
      float under = l.restLower + 40.0 * l.w;
      if (p.y > crease && p.y <= l.upper) {
        q.y += crease + (p.y - crease) * (l.restUpper - crease) / max(l.upper - crease, 0.01) - p.y;
        fold = (p.y - crease) / max(l.upper - crease, 0.01);
      } else if (p.y >= l.lower && p.y < under) {
        q.y += under - (under - p.y) * (under - l.restLower) / max(under - l.lower, 0.01) - p.y;
      }
      float e = px * 0.75;
      hole = smoothstep(-e, e, p.y - l.upper) * smoothstep(-e, e, l.lower - p.y);
      float outer = i == 0 ? 1.0 - l.t : l.t;
      float thick = mix(2.6, 5.2, outer) * smoothstep(0.0, 0.16, l.w);
      lash = smoothstep(thick, thick * 0.35, l.upper - p.y) * smoothstep(-2.5, 0.0, l.upper - p.y + 1.5);
      wet = smoothstep(3.2, 0.6, abs(p.y - l.lower - 1.2)) * smoothstep(0.05, 0.3, l.w);
    }

    vec2 shift = vec2(q.x - p.x, p.y - q.y) / uBox.zw;
    vec4 tex = texture2D(uMap, vUv + shift);
    float alpha = tex.a * (1.0 - hole);
    if (alpha < 0.02) discard;

    vec3 n = texture2D(uNormal, vUv + shift).xyz;
    // A closed lid wraps the eyeball, so it catches the key light.
    float shut = clamp(uLid[i].x, 0.0, 1.0);
    n.y += shut * fold * (0.5 - fold) * 0.34;
    vec3 base = toLinear(tex.rgb);
    base *= 1.0 - 0.22 * shut * fold;
    base = mix(base, vec3(0.012, 0.007, 0.006), lash * 0.93);
    base = mix(base, vec3(0.46, 0.16, 0.10), wet * 0.45);
    float edge = smoothstep(0.12, 0.6, 1.0 - textureLod(uMap, vUv, 4.5).a);
    edge *= smoothstep(640.0, 570.0, vArt.y);  // none under the jaw, where the neck is behind it
    vec3 c = lightSurface(base, n, vWorld, edge);
    c += vec3(0.16) * wet * smoothstep(0.5, 0.0, abs(l.t - 0.42)) * (1.0 - shut);
    gl_FragColor = vec4(toDisplay(c), alpha);
  }
`;

export const bodyFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uNormal;
  uniform sampler2D uCaster;    // head texture: its alpha is the shadow caster
  uniform vec4 uCasterBox;
  uniform vec2 uCasterShift;
  varying vec2 vUv;
  varying vec2 vArt;
  varying vec3 vWorld;
  ${STUDIO}
  ${LIGHT_SURFACE}

  float shadow(vec2 offset, float lod) {
    vec2 uv = (vArt - uCasterShift - offset - uCasterBox.xy) / uCasterBox.zw;
    uv.y = 1.0 - uv.y;
    return textureLod(uCaster, clamp(uv, 0.0, 1.0), lod).a;
  }

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.02) discard;
    float edge = smoothstep(0.12, 0.6, 1.0 - textureLod(uMap, vUv, 4.5).a);
    vec3 c = lightSurface(toLinear(tex.rgb), texture2D(uNormal, vUv).xyz, vWorld, edge);
    c *= 1.0 - 0.5 * shadow(vec2(10.0, 22.0), 4.5);
    c *= 1.0 - 0.35 * shadow(vec2(16.0, 46.0), 5.5);
    gl_FragColor = vec4(toDisplay(c), tex.a);
  }
`;

export const eyeVertex = /* glsl */ `
  varying vec3 vLocal;
  varying vec3 vWorld;
  void main() {
    vLocal = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

export const eyeFragment = /* glsl */ `
  uniform int uIndex;
  uniform vec2 uCenter;
  uniform mat3 uGaze;   // eyeball rotation
  uniform mat3 uRot;    // head rotation
  uniform float uRadius;
  uniform float uPupil;
  varying vec3 vLocal;
  varying vec3 vWorld;
  ${STUDIO}
  ${LIDS}

  float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  float noise(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }

  void main() {
    vec3 n = normalize(vLocal);
    vec3 view = normalize(cameraPosition - vWorld) * uRot;  // head space
    vec3 d = n * uGaze;                                     // eyeball space
    vec3 ve = view * uGaze;

    const float IRIS = 0.385;
    float front = step(0.0, d.z);
    float r0 = length(d.xy);
    float inside = front * (1.0 - smoothstep(IRIS - 0.02, IRIS + 0.015, r0));

    // The iris disc sits behind the cornea: refract by sliding with the view.
    vec2 iris = d.xy - (d.xy / max(d.z, 0.3) - ve.xy / max(ve.z, 0.3)) * 0.10 * inside;
    float r = length(iris) / IRIS;
    float a = atan(iris.y, iris.x);

    vec3 sclera = vec3(0.70, 0.665, 0.65);
    sclera = mix(sclera, vec3(0.70, 0.40, 0.34), smoothstep(0.45, 0.95, r0) * 0.45);

    float ang = (a / 6.28318 + 0.5);
    float fibre = noise(ang * 90.0) * 0.6 + noise(ang * 210.0 + r * 3.0) * 0.4;
    vec3 ic = mix(vec3(0.026, 0.009, 0.005), vec3(0.135, 0.050, 0.019), smoothstep(0.25, 0.95, fibre) * 0.75 + 0.1);
    ic = mix(ic, vec3(0.20, 0.085, 0.032), smoothstep(0.62, 0.42, r) * 0.45 * fibre);
    // Key light pools on the far side of the iris.
    vec2 pool = (iris / IRIS) - vec2(0.30, -0.42);
    ic *= 0.75 + 1.7 * exp(-dot(pool, pool) * 3.2);
    ic *= mix(1.0, 0.14, smoothstep(0.74, 1.0, r));
    ic = mix(vec3(0.004), ic, smoothstep(uPupil - 0.045, uPupil + 0.045, r));
    vec3 c = mix(sclera, ic, inside);

    // Form shading and lid occlusion
    c *= 0.50 + 0.62 * clamp(dot(uRot * n, normalize(vec3(-0.3, 0.35, 0.9))), 0.0, 1.0);
    vec2 art = vec2(uCenter.x + vLocal.x, uCenter.y - vLocal.y);
    Lid l = lidAt(art.x, uIndex);
    c *= mix(0.16, 1.0, smoothstep(-2.0, 17.0, art.y - l.upper));
    c *= mix(0.55, 1.0, smoothstep(-1.0, 9.0, l.lower - art.y));
    c *= mix(vec3(0.42, 0.22, 0.18), vec3(1.0), smoothstep(0.0, 0.30, l.w));

    // Catchlights ride the cornea, so they travel less than the iris does.
    vec3 g = uGaze * vec3(0.0, 0.0, 1.0);
    vec2 s = n.xy - g.xy * 0.82 - vec2(-0.115, 0.105);
    s = mat2(0.98, 0.17, -0.17, 0.98) * s;
    vec2 b = abs(s) - vec2(0.030, 0.038);
    float window = 1.0 - smoothstep(0.0, 0.035, length(max(b, 0.0)));
    c += vec3(1.0, 0.97, 0.93) * window * 0.95;
    s = n.xy - g.xy * 0.82 - vec2(0.15, -0.13);
    c += vec3(0.55, 0.75, 0.85) * 0.10 * exp(-dot(s, s) * 420.0);
    gl_FragColor = vec4(toDisplay(c), 1.0);
  }
`;

export const gearVertex = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vLocal;
  void main() {
    vLocal = position;
    vNormalW = mat3(modelMatrix) * normal;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

// Acetate frame, hinges and rivets
export const gearFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uMetal;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  ${STUDIO}
  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(cameraPosition - vWorld);
    float ndv = clamp(dot(n, v), 0.0, 1.0);
    vec3 key = normalize(KEY);
    vec3 c = uColor * (0.45 + 1.1 * max(dot(n, key), 0.0));
    float f = mix(0.05 + 0.6 * pow(1.0 - ndv, 4.0), 0.75, uMetal);
    c += studio(reflect(-v, n)) * f;
    c += vec3(1.0, 0.96, 0.9) * pow(max(dot(n, normalize(key + v)), 0.0), 60.0) * 0.14;
    c += rim(n, ndv) * 0.22;
    gl_FragColor = vec4(toDisplay(c), 1.0);
  }
`;

// Anti-reflective lenses: nothing but reflections, added over the face
export const lensFragment = /* glsl */ `
  uniform vec2 uLensCenter;
  uniform mat3 uRot;
  varying vec3 vWorld;
  varying vec3 vLocal;
  ${STUDIO}
  void main() {
    vec2 k = (vLocal.xy - uLensCenter) / 70.0;
    vec3 n = normalize(uRot * vec3(k * 0.30, 1.0));
    vec3 v = normalize(cameraPosition - vWorld);
    vec3 r = reflect(-v, n);
    float edge = smoothstep(0.55, 1.0, length(k));
    // A soft diagonal sheen that sweeps across as the head turns
    float sweep = r.x * 0.8 - r.y * 0.6;
    float sheen = smoothstep(0.10, 0.0, abs(sweep + 0.52)) + 0.5 * smoothstep(0.035, 0.0, abs(sweep + 0.30));
    vec3 c = vec3(0.75, 0.9, 1.0) * sheen * 0.085;
    c += mix(CYAN, PURPLE, smoothstep(-0.4, 0.4, k.x)) * edge * 0.035;
    gl_FragColor = vec4(c, 1.0);
  }
`;
