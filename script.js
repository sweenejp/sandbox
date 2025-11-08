document.querySelectorAll('.fade-collapse-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const card = toggle.closest('.card');
    const outer = card.querySelectorAll('.fade-collapse-outer');
    const inner = card.querySelectorAll('.fade-collapse-inner');

    // Toggle expanded state
    outer.forEach(element => element.classList.toggle('expanded'));
    inner.forEach(element => element.classList.toggle('expanded'));

    toggle.classList.toggle('expanded');
  });
});
