(() => {
  document.documentElement.classList.add('js');
  const topo = document.querySelector('.topo');
  const rolar = () => topo.classList.toggle('solido', scrollY > 30);
  addEventListener('scroll', rolar, { passive: true }); rolar();
  const abas = [...document.querySelectorAll('[role=tab]')];
  const abrir = aba => abas.forEach(a => {
    const on = a === aba;
    a.setAttribute('aria-selected', on); a.tabIndex = on ? 0 : -1;
    document.getElementById(a.getAttribute('aria-controls')).classList.toggle('on', on);
  });
  abas.forEach((a, i) => {
    a.addEventListener('click', () => abrir(a));
    a.addEventListener('keydown', e => {
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!passo) return;
      const prox = abas[(i + passo + abas.length) % abas.length];
      abrir(prox); prox.focus();
    });
  });
  abrir(abas[0]);
  const form = document.getElementById('form'), status = document.getElementById('status');
  let mapa = '';
  document.getElementById('gps').addEventListener('click', () => {
    if (!navigator.geolocation) { status.textContent = 'Seu navegador não informa a localização. Digite o endereço.'; return; }
    status.textContent = 'Buscando sua localização...';
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      mapa = `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`;
      if (!form.origem.value) form.origem.value = 'Minha localização atual';
      status.textContent = 'Localização anexada à mensagem.';
    }, () => { status.textContent = 'Não foi possível obter a localização. Digite o endereço.'; }, { timeout: 10000 });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const msg = ['Olá! Vim pelo site e preciso de um guincho.', `Transporte: ${d.get('tipo')}`,
      d.get('modelo') && `Modelo: ${d.get('modelo')}`, `Onde está: ${d.get('origem')}`, mapa && `Mapa: ${mapa}`,
      d.get('destino') && `Destino: ${d.get('destino')}`].filter(Boolean).join('\n');
    window.open(`https://wa.me/5581989153598?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
})();
