export interface LayerConfig {
  id: string
  type: 'map-image' | 'wms' | 'geojson' | 'feature'
  url: string
  title: string
  visible?: boolean
  layers?: LayerConfig[]
}

export const thirdPartyLayers: LayerConfig[] = [
  {
    id: 'xunta-hidrografia',
    type: 'map-image',
    url: 'https://ideg.xunta.gal/servizos/rest/services/Hidrografia/Hidrografia/MapServer',
    title: 'Hidrografía Xunta de Galicia',
    visible: false,
  },
  {
    id: 'esri-playas',
    type: 'feature',
    url: 'https://services1.arcgis.com/nCKYwcSONQTkPA4K/ArcGIS/rest/services/Playas_2015/FeatureServer/0',
    title: 'Playas España',
    visible: true,
  }
]
