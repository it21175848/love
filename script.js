const letter = document.querySelector('details');
letter.addEventListener('toggle', () => {
  letter.querySelector('summary').textContent = letter.open ? 'Fold my letter' : 'Open my letter';
});
