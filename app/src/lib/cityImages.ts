// Freely-licensed photos from Wikimedia Commons, hotlinked via the stable
// Special:FilePath endpoint (Wikimedia's documented way to link a file by
// name without depending on its internal hash path). Verified reachable
// before use — each returns a real image/jpeg.
function commonsFile(name: string, width = 1200) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    name
  )}?width=${width}`;
}

export const CITY_IMAGES: Record<string, string> = {
  Tokyo: commonsFile("Tokyo-skyline.jpg"),
  Kyoto: commonsFile("FushimiInariTorii.jpg"),
  Osaka: commonsFile("Osaka_Castle.jpg"),
  Nara: commonsFile("Nara_deer_lounging_at_Todaiji.jpg"),
  Hakone: commonsFile("Mt._Fuji_from_Hakone.jpg"),
};
