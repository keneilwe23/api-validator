async function runTest() {
  const email = document.getElementById('email').value.trim();
  const url = document.getElementById('url').value.trim();
  const btn = document.getElementById('submitBtn');
  const responseBox = document.getElementById('response');
  const responseBody = document.getElementById('responseBody');
  const statusBadge = document.getElementById('statusBadge');

  if (!email || !url) {
    alert('Please fill in both fields.');
    return;
  }

  btn.disabled = true;
  btn.classList.add('loading');
  responseBox.classList.remove('show');

  const testUrl = `https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task?url=${encodeURIComponent(url)}&email=${encodeURIComponent(email)}`;

  try {
    window.open(testUrl, '_blank');
    statusBadge.textContent = '✓ OPENED';
    statusBadge.className = 'status-badge success';
    responseBody.textContent = 'Validation opened in a new tab. Check the result there.';
  } catch (err) {
    statusBadge.textContent = '✗ FAILED';
    statusBadge.className = 'status-badge error';
    responseBody.textContent = `Error: ${err.message}`;
  }

  responseBox.classList.add('show');
  btn.disabled = false;
  btn.classList.remove('loading');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') runTest();
});