import * as Linkedom from 'linkedom';
import { GetImageFromUrl } from '@/scripts/dataCacheHandler';

export async function HomeScreenContent() {
  const Url = "https://www.manganato.gg/";
  
  const response = await fetch(Url, {
    method: 'GET', 
    headers: {
      'referer': 'https://www.manganato.gg/',
      'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36'
    }
  });

  const html = await response.text();

  const { document } = Linkedom.parseHTML(html);
  const lastUpdatedMangaObject = document.querySelectorAll('.itemupdate.first');

  const promises = Array.from(lastUpdatedMangaObject).map(async (manga) => {
    try {
      const mangaTitle = manga.querySelector('h3')?.textContent?.trim() || 'Untitled';
      const coverUrl = manga.querySelector('img')?.getAttribute('src');
      
      //let coverUri = null;
      //if (coverUrl) {
      //  coverUri = await GetImageFromUrl(coverUrl); 
      //}
      return { 'title': mangaTitle, 'coverUri': coverUrl, 'link': manga.querySelector('a')?.getAttribute('href') || '' };
    } catch (err) {
      console.error("Erro ao processar item do mangá:", err);
      return null;
    }
  });

  const resultados = await Promise.all(promises);

  return resultados.filter(item => item !== null);
}