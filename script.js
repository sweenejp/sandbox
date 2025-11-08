document.querySelectorAll('.fade-collapse-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const card = toggle.closest('.card');
    const outer = card.querySelector('.fade-collapse-outer');
    const inner = card.querySelector('.fade-collapse-inner');

    // Toggle expanded state
    const expanded = outer.classList.toggle('expanded');
    inner.classList.toggle('expanded');

    // Optionally reflect the state on the button too
    toggle.classList.toggle('expanded', expanded);
  });
});
