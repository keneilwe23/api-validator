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
    const res = await fetch(testUrl);
    const text = await res.text();

    let formatted;
    try {
      const json = JSON.parse(text);
      formatted = JSON.stringify(json, null, 2);
    } catch {
      formatted = text;
    }

    statusBadge.textContent = res.ok ? '✓ SUCCESS' : '✗ ERROR';
    statusBadge.className = `status-badge ${res.ok ? 'success' : 'error'}`;
    responseBody.textContent = formatted;
  } catch (err) {
    statusBadge.textContent = '✗ FAILED';
    statusBadge.className = 'status-badge error';
    responseBody.textContent = `Network error: ${err.message}`;
  }

  responseBox.classList.add('show');
  btn.disabled = false;
  btn.classList.remove('loading');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') runTest();
});