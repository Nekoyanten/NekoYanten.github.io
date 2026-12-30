// Materiales del sistema solar. Cada superficie se dibuja con ruido, sin imágenes.
import { AdditiveBlending, BackSide, Color, ShaderMaterial } from 'three';

const RUIDO = /* glsl */ `
  float azar(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float ruido(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
    return mix(mix(mix(azar(i), azar(i + vec3(1,0,0)), f.x), mix(azar(i + vec3(0,1,0)), azar(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(azar(i + vec3(0,0,1)), azar(i + vec3(1,0,1)), f.x), mix(azar(i + vec3(0,1,1)), azar(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float nubes(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 6; i++) { s += a * ruido(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
  float vetas(vec3 p) { float n = nubes(p + 1.6 * nubes(p * .9 + 4.)); return pow(1. - abs(2. * n - 1.), 14.); }
`;
const VERTICE = /* glsl */ `
  varying vec3 vP, vN, vM;
  void main() {
    vP = position; vN = normalize(mat3(modelMatrix) * normal);
    vec4 m = modelMatrix * vec4(position, 1.); vM = m.xyz;
    gl_Position = projectionMatrix * viewMatrix * m;
  }
`;

// Tipos: 0 gaseoso, 1 lava, 2 red de luz, 3 continentes y ciudades, 4 cráteres, 5 hielo, 6 circuitos, 7 líneas de texto, 8 casillas.
export const materialPlaneta = ({ tipo, colores, luz }, semilla) => new ShaderMaterial({
  defines: { TIPO: tipo },
  uniforms: {
    uTiempo: { value: 0 }, uFuerza: { value: 1 }, uSemilla: { value: semilla * 7.3 },
    uA: { value: new Color(colores[0]) }, uB: { value: new Color(colores[1]) }, uC: { value: new Color(colores[2]) }, uLuz: { value: new Color(luz) },
  },
  vertexShader: VERTICE,
  fragmentShader: /* glsl */ `
    uniform float uTiempo, uFuerza, uSemilla; uniform vec3 uA, uB, uC, uLuz;
    varying vec3 vP, vN, vM;
    ${RUIDO}
    float crateres(vec3 p) {
      float h = 0., a = 1.;
      for (int o = 0; o < 3; o++) {
        vec3 i = floor(p), f = fract(p); float d = 9.;
        for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
          vec3 g = vec3(x, y, z); vec3 c = g + vec3(azar(i + g), azar(i + g + 9.1), azar(i + g + 5.7)) - f; d = min(d, length(c));
        }
        h += a * (smoothstep(.0, .42, d) - .45 * smoothstep(.36, .46, d) * (1. - smoothstep(.46, .62, d)) * -1.);
        p = p * 2.1 + 3.; a *= .5;
      }
      return h * .5;
    }
    float relieve(vec3 p) {
      #if TIPO == 1
        return nubes(p * 2.6) - .35 * vetas(p * 1.5);
      #elif TIPO == 2
        return .5 * nubes(p * 3.4);
      #elif TIPO == 3
        return smoothstep(.47, .72, nubes(p * 1.9));
      #elif TIPO == 4
        return crateres(p * 1.9) + .35 * nubes(p * 5.);
      #elif TIPO == 5
        return .5 * vetas(p * 1.4) + .3 * nubes(p * 4.);
      #elif TIPO == 6
        vec3 c = abs(fract(p * 5.) - .5); return .12 * step(.2, max(c.x, max(c.y, c.z)) - .24);
      #else
        return 0.;
      #endif
    }
    void main() {
      vec3 p = vP + uSemilla, N = normalize(vN), V = normalize(cameraPosition - vM), L = normalize(-vM);
      // Relieve: se inclina la normal según cuánto cambia la altura alrededor.
      #if TIPO != 0
        float e = .012, h = relieve(p);
        vec3 t = normalize(cross(vP, vec3(.02, 1., .01))), b = cross(normalize(vP), t);
        float ht = relieve(p + t * e), hb = relieve(p + b * e);
        vec3 inclinada = normalize(vP) - 7. * ((ht - h) * t + (hb - h) * b);
        N = normalize(N + (normalize(inclinada) - normalize(vP)) * .75);
      #endif
      float dia = max(dot(N, L), 0.), suave = smoothstep(-.18, .5, dot(normalize(vN), L)), borde = pow(1. - max(dot(normalize(vN), V), 0.), 3.);
      vec3 color = uA, luz = vec3(0.);
      #if TIPO == 0
        float y = vP.y * 5.5 + 1.1 * nubes(vP * vec3(2., 5., 2.) + vec3(uTiempo * .03, 0., uSemilla));
        float f = nubes(vec3(y * 1.7, uSemilla, 1.)), g = nubes(vec3(vP.x * 3., y * 3., vP.z * 3. + uTiempo * .04));
        color = mix(uA, uB, smoothstep(.25, .6, f)); color = mix(color, uC, smoothstep(.5, .78, f * .65 + g * .42));
        vec2 m = vec2(atan(vP.z, vP.x) - .9, (vP.y + .3) * 2.2); color = mix(color, uC, .8 * exp(-dot(m, m) * 16.));
      #elif TIPO == 1
        color = mix(uA, uB, smoothstep(.3, .7, h + .2));
        float v = vetas(p * 1.5); luz = uC * v * (1.5 + .5 * sin(uTiempo * 1.3 + nubes(p) * 12.)) + vec3(1., .75, 1.) * pow(v, 5.);
      #elif TIPO == 2
        color = mix(uA, uB, h * 1.6);
        float v = vetas(p * 1.15), w = vetas(p * 2.3 + 3.); float pulso = .55 + .45 * sin(uTiempo * 1.6 - vP.y * 7. + nubes(p * 2.) * 8.);
        luz = uC * (v * 1.7 + w * .55) * (.6 + pulso) + vec3(.9, .82, 1.) * pow(v, 4.) * pulso;
      #elif TIPO == 3
        float tierra = step(.001, h); color = mix(uA * (.75 + .6 * nubes(p * 6.)), mix(uB, vec3(.82, .76, .95), smoothstep(.35, .9, h)), tierra);
        float n = smoothstep(.52, .74, nubes(p * 2.4 + vec3(uTiempo * .02, 0., 0.) + 8.)); 
        float ciudad = tierra * smoothstep(.62, .8, ruido(p * 34.)) * smoothstep(.42, .62, nubes(p * 5.));
        luz = uC * ciudad * 1.9 * (1. - suave) * (1. - n); color = mix(color, vec3(.93, .9, 1.), n * .85);
        color += (1. - tierra) * vec3(.7, .75, 1.) * pow(max(dot(reflect(-L, N), V), 0.), 28.);
      #elif TIPO == 4
        color = mix(uA, uB, smoothstep(.2, .75, h)); color = mix(color, uC, smoothstep(.62, .95, nubes(p * 3.) + h * .25));
      #elif TIPO == 5
        float n = nubes(p * 1.6 + nubes(p * 2.2)); color = mix(uA, uB, smoothstep(.3, .6, n)); color = mix(color, uC, smoothstep(.55, .75, n));
        color = mix(color, uA * .5, .8 * vetas(p * 1.4)); color += .9 * pow(max(dot(reflect(-L, N), V), 0.), 18.);
      #elif TIPO == 7
        // Renglones que siguen los paralelos; unas pocas palabras quedan resaltadas, como la respuesta encontrada.
        float alto = asin(clamp(normalize(vP).y, -1., 1.)) * 13., fila = floor(alto), fy = fract(alto);
        float ancho = cos((fila + .5) / 13.), giro = atan(vP.z, vP.x);
        vec2 aro = vec2(cos(giro), sin(giro)) * ancho;
        float letra = smoothstep(.36, .42, ruido(vec3(aro * 11., fila * 5.3 + uSemilla))) * step(.16, azar(vec3(fila, 3., 7.)));
        float renglon = smoothstep(.26, .32, fy) * (1. - smoothstep(.62, .68, fy)) * smoothstep(.12, .3, ancho);
        float hallada = smoothstep(.65, .7, ruido(vec3(aro * 2.3, fila * 2.1 + 4.)));
        color = mix(uA, uB, nubes(p * 2.2)) + uB * .25 * smoothstep(.93, 1., fy);
        luz = mix(vec3(.62, .52, .9) * .62, uC * (1.35 + .35 * sin(uTiempo * 1.4 + fila)), hallada) * letra * renglon;
      #elif TIPO == 8
        // Casillas de calendario en cada paralelo: las cumplidas se encienden y se apagan por turnos.
        float alto = asin(clamp(normalize(vP).y, -1., 1.)) * 6.4 + .5, fila = floor(alto);
        float cuantas = max(4., floor(cos((fila) / 6.4) * 34.)), giro = (atan(vP.z, vP.x) / 6.28318 + .5) * cuantas;
        vec2 c = vec2(fract(giro), fract(alto)) - .5; vec2 q = abs(c) - .27;
        float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .1;
        float dentro = 1. - smoothstep(-.015, .015, d), filo = 1. - smoothstep(.0, .035, abs(d + .02));
        vec3 dato = vec3(floor(giro), fila, 3. + floor(uSemilla)); float suerte = azar(dato);
        float hecha = step(.52, suerte) * (.72 + .28 * sin(uTiempo * 1.1 + suerte * 40.));
        color = mix(uA, uB, .5 * nubes(p * 2.4) + .55 * dentro);
        luz = uC * (dentro * hecha * (.35 + .75 * azar(dato + 7.)) + filo * .28);
      #else
        vec3 c = p * 5., celda = floor(c), f = abs(fract(c) - .5); float m = max(f.x, max(f.y, f.z));
        float via = smoothstep(.455, .485, m), on = step(.62, azar(celda + 2.)), ventana = step(.45, azar(floor(p * 34.))) * step(.25, fract(p.x * 34.)) * step(.25, fract(p.y * 34.));
        color = mix(uB, uA, azar(celda)); float onda = .5 + .5 * sin(uTiempo * 2. - dot(celda, vec3(1.3, 2.1, .7)));
        luz = uC * (via * (.35 + .9 * onda) + on * ventana * .8) + vec3(1., .85, .6) * on * ventana * .25;
      #endif
      vec3 final = color * (dia * 1.5 + .15 + .05 * uLuz) + luz + uLuz * borde * (.25 + 1.1 * suave);
      gl_FragColor = vec4(final * uFuerza, 1.);
      #include <colorspace_fragment>
    }
  `,
});

export const materialSol = () => new ShaderMaterial({
  uniforms: { uTiempo: { value: 0 } },
  vertexShader: VERTICE,
  fragmentShader: /* glsl */ `
    uniform float uTiempo; varying vec3 vP, vN, vM;
    ${RUIDO}
    void main() {
      float n = nubes(vP * 2.6 + vec3(0., uTiempo * .06, uTiempo * .04) + 1.3 * nubes(vP * 3. - uTiempo * .05));
      float cara = max(dot(normalize(vN), normalize(cameraPosition - vM)), 0.);
      vec3 c = mix(vec3(.23, .06, .75), vec3(.62, .33, 1.), smoothstep(.3, .55, n));
      c = mix(c, vec3(1., .93, 1.), smoothstep(.5, .78, n + .22 * cara));
      gl_FragColor = vec4(c * (1.05 + .55 * (1. - cara)), 1.);
      #include <colorspace_fragment>
    }
  `,
});

export const materialHalo = (luz) => new ShaderMaterial({
  uniforms: { uLuz: { value: new Color(luz) }, uFuerza: { value: 1 } },
  vertexShader: VERTICE, side: BackSide, transparent: true, depthWrite: false, blending: AdditiveBlending,
  fragmentShader: /* glsl */ `
    uniform vec3 uLuz; uniform float uFuerza; varying vec3 vP, vN, vM;
    void main() {
      vec3 N = normalize(vN), V = normalize(vM - cameraPosition);
      float a = pow(clamp(dot(N, V) * 1.75, 0., 1.), 3.2) * (.18 + .82 * smoothstep(-.35, .6, dot(N, normalize(-vM))));
      gl_FragColor = vec4(uLuz, a * .8 * uFuerza);
      #include <colorspace_fragment>
    }
  `,
});

export const materialAnillo = (colores) => new ShaderMaterial({
  uniforms: { uA: { value: new Color(colores[1]) }, uB: { value: new Color(colores[2]) }, uFuerza: { value: 1 } },
  vertexShader: VERTICE, transparent: true, depthWrite: false,
  fragmentShader: /* glsl */ `
    uniform vec3 uA, uB; uniform float uFuerza; varying vec3 vP, vN, vM;
    ${RUIDO}
    void main() {
      float r = (length(vP.xy) - 1.35) / .9, n = ruido(vec3(r * 38., 1., 1.)), g = ruido(vec3(r * 9., 5., 2.));
      float a = smoothstep(0., .06, r) * (1. - smoothstep(.9, 1., r)) * (.18 + .8 * n * g) * (1. - .85 * smoothstep(.02, .0, abs(r - .62) - .02));
      gl_FragColor = vec4(mix(uA, uB, n) * uFuerza, a * uFuerza);
      #include <colorspace_fragment>
    }
  `,
});

// La órbita brilla detrás de su planeta, como una estela.
export const materialOrbita = (luz) => new ShaderMaterial({
  uniforms: { uLuz: { value: new Color(luz) }, uAngulo: { value: 0 }, uFuerza: { value: 1 } },
  transparent: true, depthWrite: false, blending: AdditiveBlending,
  vertexShader: 'attribute float angulo; varying float vA; void main() { vA = angulo; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: /* glsl */ `
    uniform vec3 uLuz; uniform float uAngulo, uFuerza; varying float vA;
    void main() {
      float atras = mod(uAngulo - vA + 6.28318, 6.28318) / 6.28318;
      gl_FragColor = vec4(uLuz, (.13 + .85 * pow(1. - atras, 5.)) * (.25 + .75 * uFuerza));
      #include <colorspace_fragment>
    }
  `,
});
