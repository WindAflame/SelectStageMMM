// Integration with Mega Man Maker.
//
// MMM levels are identified by a numeric ID; in-game you can look a level up by its ID.
// TODO: if MMM exposes a URL protocol / deep link, set it here (e.g. 'mmm://level/{id}')
// so "Ouvrir dans MMM" launches the game directly. Until then we copy the ID and
// open the MMM website.

export const MMM_LEVEL_URL_TEMPLATE = null
export const MMM_WEBSITE = 'https://megamanmaker.com/'

export function levelUrl(levelId) {
  return MMM_LEVEL_URL_TEMPLATE ? MMM_LEVEL_URL_TEMPLATE.replace('{id}', encodeURIComponent(levelId)) : MMM_WEBSITE
}

export async function copyLevelId(levelId) {
  try {
    await navigator.clipboard.writeText(String(levelId))
    return true
  } catch {
    return false
  }
}
