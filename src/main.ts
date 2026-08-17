import './style.css'

import '@arcgis/map-components/components/arcgis-map'
import '@arcgis/map-components/components/arcgis-search'
import '@arcgis/map-components/components/arcgis-legend'
import '@arcgis/map-components/components/arcgis-expand'
import '@arcgis/map-components/components/arcgis-basemap-gallery'
import '@arcgis/map-components/components/arcgis-layer-list'
import '@arcgis/map-components/components/arcgis-zoom'
import '@arcgis/map-components/components/arcgis-fullscreen'
import '@arcgis/map-components/components/arcgis-distance-measurement-2d'
import '@arcgis/map-components/components/arcgis-coordinate-conversion'

import Basemap from '@arcgis/core/Basemap.js'
import LocalBasemapsSource from '@arcgis/core/widgets/BasemapGallery/support/LocalBasemapsSource.js'
import type { ArcgisMap } from '@arcgis/map-components/components/arcgis-map'
import type { ArcgisBasemapGallery } from '@arcgis/map-components/components/arcgis-basemap-gallery'
import { createLayer, thirdPartyLayers } from './layers.config'

const viewElement = document.getElementById('viewDiv') as ArcgisMap | null
const basemapGallery = document.querySelector('arcgis-basemap-gallery') as ArcgisBasemapGallery | null

// Se configura la lista de mapas base disponibles
function configureBasemapGallery(): void {
  if (!basemapGallery) return

  const basemapIds = ['streets', 'satellite', 'topo-vector', 'gray-vector', 'osm']
  const basemaps = basemapIds
    .map((id) => Basemap.fromId(id))
    .filter((b): b is Basemap => b != null)

  basemapGallery.source = new LocalBasemapsSource({ basemaps })
}

// Se añaden las capas de terceros
function addThirdPartyLayers(): void {
  console.log('addThirdPartyLayers - ready:', viewElement?.ready, 'map:', viewElement?.map != null)
  if (!viewElement?.ready || !viewElement.map) return

  for (const config of thirdPartyLayers) {
    console.log('Añadiendo capa:', config.id, config.type)
    viewElement.map.layers.add(createLayer(config))
  }
}

// Se ejecuta cuando la vista está lista
function onViewReady(): void {
  addThirdPartyLayers()
  configureBasemapGallery()
}

// Se ejecuta cuando la vista está lista
if (viewElement) {
  if (viewElement.ready) {
    onViewReady()
  } else {
    viewElement.addEventListener('arcgisViewReadyChange', () => onViewReady(), { once: true })
  }
}
