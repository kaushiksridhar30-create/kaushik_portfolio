export function downloadResume(): void {
  const link = document.createElement('a');
  link.href = '/Kaushik_S_Resume.pdf';
  link.download = 'Kaushik_S_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
