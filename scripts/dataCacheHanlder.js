import * as FileSystem from 'expo-file-system/legacy';

const CACHE_FOLDER = `${FileSystem.cacheDirectory}image_cache/`;




async function cacheDirerctory() {
  const dirInfo = await FileSystem.getInfoAsync(CACHE_FOLDER);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(CACHE_FOLDER, { intermediates: true });
  }
}

export async function GetImageFromUrl(url, ttlEmMilissegundos = 3600000) {
  await cacheDirerctory();
  const filename = url.replace(/[^a-zA-Z0-9]/g, '_');
  console.log("filename: ", filename);
  const FileDir = `${CACHE_FOLDER}${filename}.png`;

  const infoArquivo = await FileSystem.getInfoAsync(FileDir);

  const now = Date.now();

  if (infoArquivo.exists) {
    const tempoModificacao = infoArquivo.modificationTime * 1000; 
    const idadeDoArquivo = now - tempoModificacao;

    if (idadeDoArquivo < ttlEmMilissegundos) {
      return FileDir;
    } else {
      await FileSystem.deleteAsync(FileDir, { idempotent: true });
    }
  }

  try {
   const resolve = await FileSystem.downloadAsync(
      url,
      FileDir,
      {
        headers: {
          'referer': 'https://www.manganato.gg/',
          'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36'
        }
      }
    );
    const uri = resolve.uri;

    return uri;
  } catch (error) {
    console.error("failed to download external imagem from url", error);
    return url || "";
  }
}