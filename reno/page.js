(() => {
  const byId = id => document.getElementById(id);
  function hit(event) {
    try {
      if (localStorage.shh_me || !/github\.io$/.test(location.hostname) || self !== top) return;
      const from = (new URLSearchParams(location.search).get('s') || '').replace(/[^a-z0-9]/g, '').slice(0, 8);
      for (const name of from ? [event, event + '-' + from] : [event]) {
        fetch('https://abacus.jasoncameron.dev/hit/reno-stats/' + name, { keepalive: true }).catch(() => {});
      }
    } catch {}
  }
  hit('open');

  const canvas = byId('frame'), result = byId('result'), status = byId('status');
  const company = byId('company'), make = byId('make');
  const download = byId('download'), share = byId('share');
  const editor = Reveal.editor(canvas, byId('zoom'), byId('angle'), byId('overlay'));
  const keys = ['before', 'after'];
  let active, file, loading = 0;

  if (Reveal.types.length) {
    make.textContent = 'Make video (.' + Reveal.extension(Reveal.types[0]) + ')';
  } else {
    make.disabled = true;
    status.textContent = 'Recording unavailable. Try another browser.';
  }

  function select(key) {
    active = key;
    editor.select(key);
    byId('drawing').hidden = true;
    canvas.hidden = byId('align').hidden = false;
    for (const name of keys) {
      const button = byId('edit-' + name);
      button.disabled = !editor.photos[name];
      button.setAttribute('aria-pressed', name === key);
    }
    byId('overlay-row').hidden = !editor.photos.before || !editor.photos.after;
  }
  byId('reset').onclick = editor.reset;
  for (const key of keys) {
    byId('edit-' + key).onclick = () => select(key);
    const picker = byId(key);
    picker.onchange = async () => {
      const input = picker.files[0];
      if (!input) return;
      picker.value = '';
      picker.disabled = make.disabled = true;
      loading++;
      status.textContent = '';
      try {
        const photo = await Reveal.load(input);
        const old = editor.photos[key];
        if (old) old.pixels.width = 0;
        editor.photos[key] = photo;
        picker.parentElement.classList.add('ready');
        picker.setAttribute('aria-label', 'Replace ' + key + ' photo');
        select(key);
        hit(key);
      } catch {
        status.textContent = 'Choose a readable photo.';
      } finally {
        picker.disabled = false;
        loading--;
        make.disabled = loading > 0 || !Reveal.types.length;
        if (!Reveal.types.length) status.textContent = 'Recording unavailable. Try another browser.';
      }
    };
  }

  function view(mode) {
    byId('pickers').hidden = byId('settings').hidden = mode !== 'edit';
    byId('recording').hidden = mode !== 'record';
    byId('export').hidden = result.hidden = mode !== 'result';
    canvas.hidden = mode === 'result';
    canvas.inert = mode !== 'edit';
    status.textContent = '';
  }
  company.oninput = () => company.setCustomValidity('');
  make.onclick = async () => {
    for (const key of keys) {
      if (!editor.photos[key]) {
        status.textContent = 'Choose your ' + key + ' photo.';
        byId(key).click();
        return;
      }
    }
    company.setCustomValidity(company.value.trim() ? '' : 'Enter your company name.');
    if (!company.reportValidity()) return;
    view('record');
    byId('stage').scrollIntoView({ block: 'center' });
    try {
      file = await Reveal.record(canvas, editor.photos, company.value.trim(), byId('credit').checked, byId('progress'));
      const suffix = ' (.' + Reveal.extension(file.type) + ')';
      download.textContent = 'Download' + suffix;
      share.textContent = 'Share' + suffix;
      download.download = file.name;
      result.src = download.href = URL.createObjectURL(file);
      view('result');
      if (matchMedia('(max-width: 820px)').matches) result.scrollIntoView({ block: 'start' });
      result.play().catch(() => { /* Native controls remain available. */ });
      hit('made');
    } catch {
      view('edit');
      select(active);
      status.textContent = 'Keep this page open and try again, or switch browsers.';
      status.scrollIntoView({ block: 'nearest' });
    }
  };
  byId('edit').onclick = () => {
    result.pause();
    URL.revokeObjectURL(download.href);
    result.removeAttribute('src');
    result.load();
    download.removeAttribute('href');
    file = null;
    view('edit');
    select(active);
    byId('stage').scrollIntoView({ block: 'center' });
  };
  download.onclick = () => hit('saved');
  share.onclick = async () => {
    const data = { files: [file] };
    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
        await navigator.share(data);
        hit('saved');
        return;
      }
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
    download.click();
    status.textContent = 'Share the downloaded file.';
  };

  const want = byId('want'), form = byId('request'), business = byId('business');
  want.onclick = () => {
    hit('want');
    want.hidden = true;
    want.setAttribute('aria-expanded', 'true');
    form.hidden = false;
    business.focus();
  };
  business.oninput = () => business.setCustomValidity('');
  form.onsubmit = async event => {
    event.preventDefault();
    const send = byId('send');
    if (send.disabled) return;
    const name = business.value.trim(), link = byId('url').value.trim();
    business.setCustomValidity(name ? '' : 'Enter your company name.');
    if (!business.reportValidity()) return;
    byId('retry').textContent = '';
    send.disabled = true;
    try {
      await fetch('https://docs.google.com/forms/d/e/1FAIpQLSdroUQKXKg8J9RdhHYyRjs0lOPl7n-EFhFH5PiWV_qoHVcnfA/formResponse', {
        method: 'POST', mode: 'no-cors',
        body: new URLSearchParams({
          'entry.1620067060': 'RENO',
          'entry.1339270647': [name, link].filter(Boolean).join(' | '),
          'entry.1760932335': byId('email').value.trim()
        })
      });
      hit('sent');
      form.hidden = true;
      byId('reply').href = 'mailto:coolschumi456@gmail.com?subject=' + encodeURIComponent('RENO — Finished photo — ' + name);
      byId('followup').hidden = false;
      byId('followup').focus();
    } catch {
      byId('retry').textContent = 'Please try again.';
    } finally {
      send.disabled = false;
    }
  };

  for (const video of document.querySelectorAll('video[autoplay]')) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.autoplay = false;
      video.pause();
      video.controls = true;
    }
  }
})();

(() => {
  const seen = new Set(), choice = new Map();
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const videos = document.querySelectorAll('.month video');
  const sync = video => {
    const on = choice.get(video) ?? !still.matches;
    if (on && !document.hidden && seen.has(video)) video.play().catch(() => {});
    else video.pause();
  };
  const watch = new IntersectionObserver(rows => {
    for (const { target, isIntersecting } of rows) {
      if (isIntersecting) seen.add(target); else seen.delete(target);
      sync(target);
    }
  });
  videos.forEach(video => {
    video.parentElement.onclick = () => { choice.set(video, video.paused); sync(video); };
    watch.observe(video);
  });
  document.addEventListener('visibilitychange', () => videos.forEach(sync));
})();
