const status = document.querySelector<HTMLParagraphElement>('#backend-status');

if (status) {
  fetch('/api/health')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Backend returned ${response.status}`);
      }
      return response.json() as Promise<{ status: string }>;
    })
    .then((health) => {
      status.textContent = `Backend status: ${health.status}`;
    })
    .catch((error: unknown) => {
      status.textContent = 'Backend is unavailable';
      console.error('Could not reach backend:', error);
    });
}
