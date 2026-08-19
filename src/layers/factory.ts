import MapImageLayer from '@arcgis/core/layers/MapImageLayer.js'
import WMSLayer from '@arcgis/core/layers/WMSLayer.js'
import FeatureLayer from '@arcgis/core/layers/FeatureLayer.js'
import type Layer from '@arcgis/core/layers/Layer.js'
import GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer.js'
import CustomContent from '@arcgis/core/popup/content/CustomContent.js'
import type Graphic from '@arcgis/core/Graphic.js'
import type { LayerConfig } from '../config/layers'
import { createBeachPopupContent } from './beach-popup'
import { createBeachMarker } from './beach-symbol'

// Función para incluir capas en el mapa
export function createLayer(config: LayerConfig): Layer {
  switch (config.type) {
    case 'map-image':
      return new MapImageLayer({
        id: config.id,
        url: config.url,
        title: config.title,
        visible: config.visible ?? true,
      })
    case 'wms':
      return new WMSLayer({
        id: config.id,
        url: config.url,
        title: config.title,
        visible: config.visible ?? true,
      })
    case 'geojson':
      return new GeoJSONLayer({
        id: config.id,
        url: config.url,
        title: config.title,
        visible: config.visible ?? true,
        renderer: createBeachMarker(),
        popupTemplate: {
          title: '{name}',
          content: [
            new CustomContent({
              outFields: ['*'],
              creator: (event: { graphic: Graphic }) =>
                createBeachPopupContent(event.graphic),
            }),
          ],
        },
      })
    case 'feature':
      return new FeatureLayer({
        id: config.id,
        url: config.url,
        title: config.title,
        visible: config.visible ?? true,
        renderer: createBeachMarker(),
        popupTemplate: {
          title: 'Información de la playa',
          content: [
            new CustomContent({
              outFields: ['*'],
              creator: (event: { graphic: Graphic }) =>
                createBeachPopupContent(event.graphic),
            }),
          ],
        },
      })
    default:
      throw new Error(`Unsupported layer type: ${config.type}`)
  }
}