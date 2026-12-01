// CV en surimpression (comme sur l'ancien portfolio)
const dialog = document.getElementById('cv-dialog');
if (dialog) {
  const obj = dialog.querySelector('object');
  document.querySelectorAll('[data-open-cv]').forEach((b) =>
    b.addEventListener('click', () => {
      if (!obj.data) obj.data = obj.dataset.src; // chargé à la demande (vitesse)
      dialog.showModal();
    })
  );
  dialog.querySelector('[data-close-cv]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}

// Filtre des projets
const filters = document.querySelectorAll('.filters button');
if (filters.length) {
  const projets = document.querySelectorAll('.projet');
  const count = document.getElementById('filter-count');
  filters.forEach((btn) =>
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const cat = btn.dataset.filter;
      let n = 0;
      projets.forEach((p) => {
        const show = cat === 'all' || p.dataset.cat.split(' ').includes(cat);
        p.hidden = !show;
        if (show) n++;
      });
      count.textContent = n + (n > 1 ? ' projets affichés' : ' projet affiché');
    })
  );
}

// Formulaire de contact : prépare un e-mail (site statique, aucun serveur)
const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nom = form.nom.value.trim();
    const mail = form.email.value.trim();
    const msg = form.message.value.trim();
    status.classList.remove('error');
    if (!nom || !mail || !msg) {
      status.classList.add('error');
      status.textContent = 'Merci de remplir les trois champs.';
      return;
    }
    if (!form.email.checkValidity()) {
      status.classList.add('error');
      status.textContent = 'Votre adresse e-mail semble incorrecte.';
      return;
    }
    const sujet = 'Contact depuis votre portfolio : ' + nom;
    const corps = msg + '\n\n' + nom + '\n' + mail;
    location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(sujet) + '&body=' + encodeURIComponent(corps);
    status.textContent = 'Votre messagerie s’ouvre avec le message prêt à envoyer.';
  });
}
