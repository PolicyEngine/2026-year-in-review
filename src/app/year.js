export function start(data) {
  const $ = (q) => document.querySelector('.yir ' + q);
  const pick = $('#place');
  if (!pick) return;
  document.documentElement.classList.add('js');
  const say = $('#say span'), was = $('#say small'), copy = $('#copy'), said = $('#said');
  function draw() {
    const k = pick.value, p = data.places[k];
    [say.textContent, was.textContent] = p ? p.say : data.all;
    data.rows.forEach((_, i) => {
      $('#bar' + i).hidden = !!p;
      const one = $('#one' + i);
      one.hidden = !p;
      if (!p) return;
      const [where, note] = p.rows[i], w = one.querySelector('.where'), n = one.querySelector('.note');
      w.textContent = where;
      w.classList.toggle('no', !p.has[i]);
      n.textContent = note;
      n.hidden = !note;
    });
    copy.textContent = p ? data.copy.one.replace('{place}', pick.options[pick.selectedIndex].text) : data.copy.all;
    said.textContent = '';
  }
  function fromHash() {
    const h = location.hash.slice(1).toUpperCase();
    pick.value = data.places[h] ? h : '';
    draw();
  }
  pick.addEventListener('change', () => {
    draw();
    history.replaceState(null, '', pick.value ? '#' + pick.value : location.pathname + location.search);
  });
  addEventListener('hashchange', fromHash);
  copy.addEventListener('click', async () => {
    const p = data.places[pick.value];
    const text = [p ? say.textContent : data.copyAll, p ? was.textContent : '', p ? p.tail : 'It doesn’t cover every rule.', data.copy.tail, location.origin + location.pathname + location.hash].filter(Boolean).join(' ');
    try { await navigator.clipboard.writeText(text); said.textContent = 'Copied.'; } catch { said.textContent = text; }
  });
  fromHash();
}
