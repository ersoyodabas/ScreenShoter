document.getElementById('captureBtn').addEventListener('click', () => {
  // Aktif sekmeyi yakala
  chrome.tabs.captureVisibleTab(null, { format: 'png' }, (dataUrl) => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `ekran_goruntusu_${timestamp}.png`;

    // Dosyayı indir
    chrome.downloads.download({
      url: dataUrl,
      filename: fileName,
      saveAs: true // Kullanıcıya nereye kaydedeceğini sorar (isteğe bağlı)
    });
  });
});