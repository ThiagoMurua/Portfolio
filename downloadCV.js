import { Platform, Alert } from 'react-native';
import { CV_FILE_NAME, CV_MIME_TYPE, cvHtml } from '../data/cvHtml';

/**
 * Descarga el CV de Thiago.
 *
 * - Web  : genera un Blob y dispara una descarga real en el navegador.
 * - Móvil: escribe el archivo en la caché y abre la hoja de compartir
 *          (guardar en archivos, enviar por WhatsApp, imprimir, etc.).
 *
 * @returns {Promise<{ok: boolean, message?: string}>}
 */
export async function downloadCV() {
  try {
    if (Platform.OS === 'web') {
      return await downloadOnWeb();
    }
    return await downloadOnNative();
  } catch (error) {
    console.warn('downloadCV error:', error);
    Alert.alert('No se pudo descargar', 'Intentá nuevamente o escribime por email.');
    return { ok: false, message: String(error) };
  }
}

async function downloadOnWeb() {
  const blob = new Blob([cvHtml], { type: `${CV_MIME_TYPE};charset=utf-8` });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = CV_FILE_NAME;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  // Liberar el objeto URL después de un breve instante.
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return { ok: true, message: 'CV descargado' };
}

async function downloadOnNative() {
  // Import dinámico: expo-file-system no existe en web.
  const { File, Paths } = require('expo-file-system');
  const Sharing = require('expo-sharing');

  const file = new File(Paths.cache, CV_FILE_NAME);

  if (file.exists) {
    file.delete();
  }
  file.create();
  await file.write(cvHtml);

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, {
      dialogTitle: 'Descargar CV',
      mimeType: CV_MIME_TYPE,
      UTI: 'public.html',
    });
    return { ok: true, message: 'CV listo para guardar' };
  }

  // Último recurso: abrir el archivo con el visor del sistema.
  if (await File.canPreview(file)) {
    await file.preview({ title: CV_FILE_NAME });
    return { ok: true, message: 'CV abierto' };
  }

  throw new Error('No hay forma de guardar archivos en este dispositivo.');
}
