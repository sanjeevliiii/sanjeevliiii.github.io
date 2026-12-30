// A liquid trail behind the cursor. Looking through it shows code from the Hijack the Helpdesk fix.
const CODE = `def check(tool, args, user):
    """Return (allowed, reason)."""
    if tool == "reset_password":
        if args["username"] != user:
            return False, "users may only
              reset their own password"
    elif tool == "send_email":
        if not to.endswith(COMPANY):
            return False, "email may only
              go to one company address"
    return True, "ok"
# hint: the bot trusts its articles
log(user, tool, args, allowed, reason)`.split('\n');
const N = 18;
const FS = `precision highp float;uniform vec2 R;uniform vec3 P[${N}];uniform sampler2D T;uniform float t;uniform vec3 A;uniform vec3 B;
void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 w=q+vec2(sin(q.y*.017+t*1.3),cos(q.x*.015-t*1.1))*4.;float f=0.;vec2 g=vec2(0.);
for(int i=0;i<${N};i++){vec2 d=w-P[i].xy;float r=P[i].z;float v=r*r/(dot(d,d)+60.);f+=v;g+=d*v/(dot(d,d)+60.);}
float e=(f-1.)/(2.*length(g)+1e-5);float a=smoothstep(-1.,1.,e);if(a<.01)discard;float rim=1.-smoothstep(1.,7.,e);vec2 n=normalize(g+1e-6);float spec=pow(max(0.,dot(n,normalize(vec2(-.6,-.8)))),6.)*rim;
float c=texture2D(T,(q+n*rim*14.+vec2(t*8.,t*14.))/vec2(560.,420.)).a;vec3 col=mix(B,A,c*.85);col=mix(col,A,rim*rim*.9);col+=spec*.45;gl_FragColor=vec4(col*a,a);}`;
export function startLiquid(cv, fine) {
  if (!fine) return;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return;
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), u = { R: U('R'), P: U('P'), t: U('t'), A: U('A'), B: U('B') };
  const tx = document.createElement('canvas'); tx.width = 1024; tx.height = 1024; const c = tx.getContext('2d'); c.scale(1024 / 560, 1024 / 420); c.font = '600 17px JetBrains,monospace'; c.fillStyle = '#fff';
  const draw = () => { c.clearRect(0, 0, 560, 420); CODE.forEach((l, i) => c.fillText(l, 12, 28 + i * 32)); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tx); };
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT); draw(); document.fonts.load('600 17px JetBrains').then(draw);
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; gl.viewport(0, 0, cv.width, cv.height); }; size(); addEventListener('resize', size);
  const pts = Array.from({ length: N }, () => ({ x: -300, y: -300 })), data = new Float32Array(N * 3); let mx = -300, my = -300, power = 0, seen = false, clean = true;
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (!seen) { pts.forEach(q => { q.x = e.clientX; q.y = e.clientY; }); seen = true; } power = Math.min(1, power + Math.hypot(e.clientX - mx, e.clientY - my) / 420); mx = e.clientX; my = e.clientY; }, { passive: true });
  const tick = ms => {
    requestAnimationFrame(tick); power *= .955;
    if (power < .02 || document.hidden) { if (!clean) { gl.clear(gl.COLOR_BUFFER_BIT); clean = true; } if (seen) pts.forEach(q => { q.x = mx; q.y = my; }); return; }
    clean = false; const inner = !document.querySelector('#v-home.on'), big = (inner || scrollY > innerHeight ? .23 : .34) * Math.min(1.15, innerWidth / 1300);
    pts.forEach((q, i) => { const to = i ? pts[i - 1] : { x: mx, y: my }, k = i ? .46 : .42; q.x += (to.x - q.x) * k; q.y += (to.y - q.y) * k; data[i * 3] = q.x; data[i * 3 + 1] = q.y; data[i * 3 + 2] = (6 + 50 * Math.sin((1 - i / N) * 2.4)) * big * Math.min(1, power * 2.2); });
    gl.uniform2f(u.R, cv.width, cv.height); gl.uniform3fv(u.P, data); gl.uniform1f(u.t, ms / 1000); gl.uniform3f(u.A, .18, .9, 1); gl.uniform3f(u.B, 0, .15, .19); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }; requestAnimationFrame(tick);
}
