import SimpleRenderer from '@arcgis/core/renderers/SimpleRenderer.js'
import PictureMarkerSymbol from '@arcgis/core/symbols/PictureMarkerSymbol.js'

export function createBeachMarker(): SimpleRenderer {
  const fillColor = '#5DADE2'
  const strokeColor = '#2874A6'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 110 150" width="25" height="41">
    <path d="M50,0 C22.4,0 0,22.4 0,50 C0,77.6 50,150 50,150 C50,150 100,77.6 100,50 C100,22.4 77.6,0 50,0 Z"
      fill="${fillColor}" stroke="${strokeColor}" stroke-width="5" />
    <circle cx="50" cy="50" r="20" fill="white" stroke="${strokeColor}" />
  </svg>`
  const encodedSvg = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22')
  const iconUrl = `data:image/svg+xml;charset=UTF-8,${encodedSvg}`

  return new SimpleRenderer({
    symbol: new PictureMarkerSymbol({
      url: iconUrl,
      width: 25,
      height: 41,
    }),
  })
}
