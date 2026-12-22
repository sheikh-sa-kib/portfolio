/**
 * Draws the hero portrait as thousands of code characters in 3D space.
 * Each character sits at its own depth, but its position is scaled so that from
 * the starting camera they all line up into the photo. Moving the camera breaks
 * the illusion and lets the visitor fly through it.
 */

export const CAMERA_START = 3;
export const CAMERA_END = -5.6;

const GLYPHS = "{}<>/;=()[]*+&#$";
const FLOATS = 11;

const VERTEX = `
attribute vec3 a_position;
attribute vec3 a_color;
attribute float a_size;
attribute vec4 a_seed;
uniform vec2 u_view;
uniform vec2 u_pointer;
uniform vec2 u_look;
uniform vec2 u_offset;
uniform float u_scale, u_time, u_intro, u_fly, u_camera, u_pixels;
varying vec3 v_color;
varying float v_alpha;
varying float v_glyph;

void main() {
  float start = float(${CAMERA_START});
  float arrive = smoothstep(0.0, 1.0, clamp(u_intro * 1.7 - a_seed.y * 0.7, 0.0, 1.0));
  vec3 p = a_position;
  float spread = (start - p.z) / start;

  vec2 flat_ = p.xy * u_scale + u_offset;
  vec2 away = flat_ - u_pointer;
  float reach = exp(-dot(away, away) * 26.0) * (1.0 - smoothstep(0.0, 0.12, u_fly));
  flat_ += normalize(away + 0.0001) * reach * 0.11;

  p.xy = flat_ * spread;
  float angle = (1.0 - arrive) * (1.6 + a_seed.x * 2.4);
  p.xy = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * p.xy * (1.0 + (1.0 - arrive) * (1.0 + a_seed.z * 2.0));
  p.z -= (1.0 - arrive) * 2.0;
  p.xy += vec2(sin(u_time * 0.5 + a_seed.x * 40.0), cos(u_time * 0.4 + a_seed.z * 40.0)) * 0.0014 * (1.0 + u_fly * 20.0);

  float still = 1.0 - smoothstep(0.0, 0.2, u_fly);
  p.xy -= u_look * 0.007 * still * p.z;

  float depth = u_camera - p.z;
  float inView = step(0.06, depth);
  vec2 screen = p.xy * start / max(depth, 0.06);
  gl_Position = vec4(screen.x * u_view.y / u_view.x, screen.y, 0.0, 1.0) * inView + vec4(4.0, 4.0, 0.0, 1.0) * (1.0 - inView);
  gl_PointSize = min(a_size * u_scale * spread * start / max(depth, 0.06) * u_pixels, 150.0);

  float wave = fract(u_time * 0.11);
  float pulse = smoothstep(0.09, 0.0, abs(a_position.y * 0.5 + a_position.x * 0.3 + 0.75 - wave * 1.5));
  float lit = clamp(reach * 1.5 + pulse * 0.32 * still + step(0.965, a_seed.w) * 0.75, 0.0, 1.0);
  v_color = mix(a_color, vec3(1.0, 0.42, 0.21), lit);
  v_alpha = mix(1.0, 0.5, smoothstep(0.05, 0.3, u_fly)) * arrive * smoothstep(0.06, 0.7, depth) * (1.0 - smoothstep(0.86, 1.0, u_fly));
  v_glyph = floor(a_seed.z * 16.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D u_atlas;
varying vec3 v_color;
varying float v_alpha;
varying float v_glyph;

void main() {
  vec2 cell = vec2(mod(v_glyph, 4.0), floor(v_glyph / 4.0));
  float ink = texture2D(u_atlas, (cell + gl_PointCoord) / 4.0).a;
  gl_FragColor = vec4(v_color * min(ink * 1.7, 1.0) * v_alpha, 1.0);
}`;

function glyphAtlas() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const context = canvas.getContext("2d")!;
  context.font = "900 58px ui-monospace, Menlo, Consolas, monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = context.strokeStyle = "#fff";
  context.lineWidth = 3;
  [...GLYPHS].forEach((glyph, i) => {
    const x = (i % 4) * 64 + 32;
    const y = Math.floor(i / 4) * 64 + 34;
    context.fillText(glyph, x, y);
    context.strokeText(glyph, x, y);
  });
  return canvas;
}

async function loadPoints(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const { width, height } = image;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, width, height);

  const points: number[] = [];
  const cell = 2 / height;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 128) continue;
      const [r, g, b] = [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255];
      const light = r * 0.3 + g * 0.59 + b * 0.11;
      // Lift the shadows so dark hair and beard keep their detail.
      const tone = 0.12 + Math.min(light, 0.22) * 0.95 + Math.pow(light, 1.8) * 0.78;
      const grey = 0.3;
      const mix = (channel: number) => Math.min((tone * (channel * (1 - grey) + light * grey)) / Math.max(light, 0.06), 1);
      // Dissolve the lower and side edges so the portrait melts into the page.
      if (Math.random() < Math.max(0, (y / height - 0.72) * 2.6)) continue;
      if (Math.random() < (Math.abs(x / width - 0.5) * 2 - 0.62) * 2.7) continue;
      points.push(
        (x - width / 2) * cell, 1 - y * cell, 0.9 - Math.random() * 6.2,
        mix(r), mix(g), mix(b),
        cell * (1.35 + light * 0.75),
        Math.random(), Math.random(), Math.random(), Math.random(),
      );
    }
  }
  for (let i = 0; i < 700; i++) {
    const tone = 0.15 + Math.random() * 0.4;
    points.push(
      (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 2.6, 0.9 - Math.random() * 6.2,
      tone, tone * 0.96, tone * 0.9,
      cell * (0.6 + Math.random() * 0.7),
      Math.random(), Math.random(), Math.random(), Math.random(),
    );
  }
  return new Float32Array(points);
}

export type SceneState = { fly: number; pointer: [number, number]; look: [number, number] };

export async function createPortraitScene(canvas: HTMLCanvasElement, src: string, still: boolean) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!gl) throw new Error("WebGL is not available");

  const points = await loadPoints(src);
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "Shader error");
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Could not link shaders");
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  let offset = 0;
  for (const [name, size] of [["a_position", 3], ["a_color", 3], ["a_size", 1], ["a_seed", 4]] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, FLOATS * 4, offset * 4);
    offset += size;
  }

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, glyphAtlas());
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(12 / 255, 12 / 255, 14 / 255, 1);

  const uniform = Object.fromEntries(
    ["u_view", "u_pointer", "u_look", "u_offset", "u_scale", "u_time", "u_intro", "u_fly", "u_camera", "u_pixels"].map((name) => [
      name,
      gl.getUniformLocation(program, name),
    ]),
  );

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const narrow = width < 768;
    gl.uniform2f(uniform.u_view, width, height);
    gl.uniform1f(uniform.u_scale, narrow ? Math.min(0.74, (width / height) * 1.32) : 0.96);
    gl.uniform2f(uniform.u_offset, 0, narrow ? 0.2 : 0.0);
    gl.uniform1f(uniform.u_pixels, canvas.height / 2);
  };

  const draw = (seconds: number, { fly, pointer, look }: SceneState) => {
    gl.uniform1f(uniform.u_time, still ? 2 : seconds);
    gl.uniform1f(uniform.u_intro, still ? 1 : Math.min(seconds / 2.4, 1));
    gl.uniform1f(uniform.u_fly, fly);
    gl.uniform1f(uniform.u_camera, CAMERA_START + (CAMERA_END - CAMERA_START) * fly);
    gl.uniform2f(uniform.u_pointer, pointer[0], pointer[1]);
    gl.uniform2f(uniform.u_look, look[0], look[1]);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, points.length / FLOATS);
  };

  resize();
  return { draw, resize };
}
