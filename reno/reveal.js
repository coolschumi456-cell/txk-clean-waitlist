// Each layer keeps its own transform in output pixels, independent of the preview size.
const Reveal = (() => {
  const W = 1080, H = 1920;
  const clamp = (x, limit) => Math.max(-limit, Math.min(limit, x));
  const defaults = () => ({ x: 0, y: 0, zoom: 1, angle: 0 });

  async function load(file) {
    const url = URL.createObjectURL(file);
    const image = new Image();
    try {
      image.src = url;
      await image.decode();
      if (!image.naturalWidth || !image.naturalHeight) throw new Error('Invalid photo');
      const scale = Math.min(1, 3072 / Math.max(image.naturalWidth, image.naturalHeight));
      const pixels = document.createElement('canvas');
      pixels.width = Math.max(1, Math.round(image.naturalWidth * scale));
      pixels.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const ctx = pixels.getContext('2d', { alpha: false });
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, pixels.width, pixels.height);
      ctx.drawImage(image, 0, 0, pixels.width, pixels.height);
      return { pixels, ...defaults() };
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  // Project the frame onto the rotated photo's axes to keep every corner covered.
  function geometry(photo) {
    const rotation = photo.angle * Math.PI / 180;
    const c = Math.cos(rotation), s = Math.sin(rotation);
    const w = W * Math.abs(c) + H * Math.abs(s);
    const h = H * Math.abs(c) + W * Math.abs(s);
    const fit = Math.max(w / photo.pixels.width, h / photo.pixels.height);
    return { c, s, rotation, w, h, scale: fit * photo.zoom };
  }

  function paint(ctx, photo) {
    const { c, s, rotation, w, h, scale } = geometry(photo);
    const width = photo.pixels.width * scale, height = photo.pixels.height * scale;
    const u = clamp(photo.x * c + photo.y * s, Math.max(0, (width - w) / 2));
    const v = clamp(photo.y * c - photo.x * s, Math.max(0, (height - h) / 2));
    photo.x = u * c - v * s;
    photo.y = u * s + v * c;
    ctx.save();
    ctx.translate(W / 2 + photo.x, H / 2 + photo.y);
    ctx.rotate(rotation);
    ctx.drawImage(photo.pixels, -width / 2, -height / 2, width, height);
    ctx.restore();
  }

  function editor(canvas, zoom, angle, overlay) {
    const ctx = canvas.getContext('2d', { alpha: false });
    const photos = {};
    const pointers = new Map();
    let current;

    function show() {
      const other = photos.before === current ? photos.after : photos.before;
      if (overlay.checked && other) {
        paint(ctx, other);
        ctx.globalAlpha = .5;
      }
      paint(ctx, current);
      ctx.globalAlpha = 1;
      zoom.value = current.zoom;
      angle.value = current.angle;
    }

    function select(key) {
      pointers.clear();
      current = photos[key];
      show();
    }
    function reset() {
      Object.assign(current, defaults());
      show();
    }
    zoom.oninput = () => { current.zoom = +zoom.value; show(); };
    angle.oninput = () => { current.angle = +angle.value; show(); };
    overlay.onchange = show;
    canvas.onkeydown = event => {
      const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      if (!move) return;
      event.preventDefault();
      current.x += move[0] * 10;
      current.y += move[1] * 10;
      show();
    };

    function position(event) {
      const box = canvas.getBoundingClientRect();
      return { x: (event.clientX - box.left) * W / box.width - W / 2,
               y: (event.clientY - box.top) * H / box.height - H / 2 };
    }
    function gesture() {
      const [a, b] = pointers.values();
      if (!b) return { ...a, distance: 1 };
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
               distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
    }
    canvas.onpointerdown = event => {
      if (pointers.size >= 2 || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, position(event));
    };
    canvas.onpointermove = event => {
      if (!pointers.has(event.pointerId)) return;
      const from = gesture();
      pointers.set(event.pointerId, position(event));
      const to = gesture();
      const next = Math.min(4, Math.max(1, current.zoom * to.distance / from.distance));
      // Zoom about the midpoint of the fingers, not about the frame centre.
      current.x = to.x + (current.x - from.x) * next / current.zoom;
      current.y = to.y + (current.y - from.y) * next / current.zoom;
      current.zoom = next;
      show();
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture =
      event => pointers.delete(event.pointerId);
    return { photos, select, reset, show };
  }

  const types = [
    'video/mp4;codecs=avc1.420028', 'video/mp4', 'video/webm;codecs=vp8', 'video/webm'
  ].filter(type => window.MediaRecorder && HTMLCanvasElement.prototype.captureStream &&
                   MediaRecorder.isTypeSupported(type));
  const extension = type => type.startsWith('video/mp4') ? 'mp4' : 'webm';

  function flatten(photo) {
    const plane = document.createElement('canvas');
    plane.width = W;
    plane.height = H;
    paint(plane.getContext('2d', { alpha: false }), photo);
    return plane;
  }

  function companyTitle(ctx, company) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#22231f';
    ctx.textAlign = 'center';
    ctx.font = 'bold 92px "Helvetica Neue", Arial, sans-serif';
    const words = company.split(/\s+/);
    let lines = [company];
    if (ctx.measureText(company).width > 900 && words.length > 1) {
      let best = Infinity;
      for (let i = 1; i < words.length; i++) {
        const pair = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
        const width = Math.max(...pair.map(line => ctx.measureText(line).width));
        if (width < best) { best = width; lines = pair; }
      }
    }
    const size = 92 * Math.min(1, 900 / Math.max(...lines.map(line => ctx.measureText(line).width)));
    ctx.font = 'bold ' + size + 'px "Helvetica Neue", Arial, sans-serif';
    lines.forEach((line, i) => ctx.fillText(line, W / 2, H / 2 + (i - (lines.length - 1) / 2) * size * 1.1, 900));
  }

  function draw(ctx, before, after, seconds, title, credit) {
    ctx.textBaseline = 'middle';
    if (seconds < 1.2) {
      ctx.drawImage(before, 0, 0);
    } else if (seconds < 3.6) {
      const x = Math.round(W * (seconds - 1.2) / 2.4);
      ctx.drawImage(before, 0, 0);
      if (x > 0) ctx.drawImage(after, 0, 0, x, H, 0, 0, x, H);
      ctx.fillStyle = 'white';
      ctx.fillRect(x - 4, 0, 8, H);
    } else if (seconds < 5.6) {
      const push = .07 * (seconds - 3.6) / 2;
      ctx.drawImage(after, -W * push / 2, -H * push / 2, W * (1 + push), H * (1 + push));
    } else {
      companyTitle(ctx, title);
    }
    if (seconds < 1.2 || (seconds >= 3.6 && seconds < 5.6)) {
      const label = seconds < 1.2 ? 'BEFORE' : 'AFTER';
      ctx.textAlign = 'left';
      ctx.font = 'bold 40px Arial, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(76, 120, ctx.measureText(label).width + 60, 88);
      ctx.fillStyle = '#22231f';
      ctx.fillText(label, 106, 166);
    }
    if (credit) {
      ctx.textAlign = 'center';
      ctx.font = '24px Arial, sans-serif';
      ctx.fillStyle = 'rgba(22,23,19,.78)';
      ctx.fillRect(W / 2 - 128, H - 103, 256, 46);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('made with Perpetual', W / 2, H - 79);
    }
  }

  async function record(canvas, photos, title, credit, progress) {
    const ctx = canvas.getContext('2d');
    const before = flatten(photos.before), after = flatten(photos.after);
    const render = t => { draw(ctx, before, after, t, title, credit); progress.value = t; };
    render(0);
    const stream = canvas.captureStream(30);
    try {
      for (const mimeType of types) {
        let recorder;
        try {
          recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 8000000 });
        } catch { continue; }
        const chunks = [];
        let failed = false, interrupted = false, animation;
        const stopped = new Promise(resolve => { recorder.onstop = resolve; });
        recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
        recorder.onerror = () => { failed = true; };
        const stop = () => { if (recorder.state !== 'inactive') recorder.stop(); };
        const interrupt = () => {
          if (document.hidden) { interrupted = true; stop(); }
        };
        try { recorder.start(); } catch { continue; }
        const start = performance.now();
        function tick() {
          const elapsed = (performance.now() - start) / 1000;
          if (elapsed >= 7) { stop(); return; }
          render(elapsed);
          animation = requestAnimationFrame(tick);
        }
        document.addEventListener('visibilitychange', interrupt);
        tick();
        await stopped;
        document.removeEventListener('visibilitychange', interrupt);
        cancelAnimationFrame(animation);
        if (interrupted) throw new Error('Keep this page open and try again.');
        if (failed || !chunks.length) continue;
        const ext = extension(chunks[0].type || mimeType);
        return new File(chunks, 'reveal.' + ext, { type: 'video/' + ext });
      }
      throw new Error('Recording unavailable. Try a different browser.');
    } finally {
      stream.getTracks().forEach(track => track.stop());
      before.width = after.width = 0;
    }
  }
  return { load, editor, record, extension, types };
})();
