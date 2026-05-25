/** Tarayıcı «PDF olarak kaydet» ile yazdırma (ek bağımlılık yok). */
export function printDilekceElement(element: HTMLElement, title: string): void {
  const win = window.open("", "_blank", "noopener,noreferrer");
  if (!win) {
    window.print();
    return;
  }

  const text = element.innerText;
  win.document.write(`<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { margin: 2cm; }
    body {
      font-family: "Times New Roman", Times, serif;
      font-size: 12pt;
      line-height: 1.5;
      color: #111;
      max-width: 18cm;
      margin: 0 auto;
      white-space: pre-wrap;
    }
  </style>
</head>
<body>${escapeHtml(text)}</body>
</html>`);
  win.document.close();
  win.focus();
  win.onload = () => {
    win.print();
    win.onafterprint = () => win.close();
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
