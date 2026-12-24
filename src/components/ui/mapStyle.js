// The free OpenFreeMap style, recolored to match the site. No account or key needed.
const STYLE = 'https://tiles.openfreemap.org/styles/positron'

const COLORS = {
  background: ['background-color', '#f6f6fd'],
  park: ['fill-color', '#e6e9fb'],
  landcover_wood: ['fill-color', '#e6e9fb'],
  landuse_residential: ['fill-color', '#efeffa'],
  building: ['fill-color', '#e3e4f5'],
  water: ['fill-color', '#bcc3f7'],
  waterway: ['line-color', '#bcc3f7'],
  highway_path: ['line-color', '#e3e4f3'],
  highway_minor: ['line-color', '#d5d7ee'],
  highway_major_casing: ['line-color', '#bfc2e4'],
  highway_motorway_casing: ['line-color', '#a9aedd'],
  highway_motorway_bridge_casing: ['line-color', '#a9aedd'],
}

export async function loadMapStyle(lang) {
  const response = await fetch(STYLE)
  if (!response.ok) throw new Error('The map style did not load')
  const style = await response.json()
  const names = lang === 'ar'
    ? ['coalesce', ['get', 'name:ar'], ['get', 'name']]
    : ['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']]
  for (const layer of style.layers) {
    if (COLORS[layer.id]) {
      const [property, color] = COLORS[layer.id]
      layer.paint = { ...layer.paint, [property]: color }
    }
    if (JSON.stringify(layer.layout?.['text-field'] ?? '').includes('name')) {
      layer.layout['text-field'] = names
      layer.paint = { ...layer.paint, 'text-color': layer.id.startsWith('label') ? '#1a1533' : '#5a5575' }
    }
  }
  return style
}
