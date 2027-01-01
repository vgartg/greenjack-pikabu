// Before the first paint: dark unless the player has chosen the light theme. The policy allows no scripts inside the page.
try {
  if (localStorage.getItem('greenjack.theme') === 'light') document.documentElement.dataset.theme = 'light';
} catch {
  // private mode
}
