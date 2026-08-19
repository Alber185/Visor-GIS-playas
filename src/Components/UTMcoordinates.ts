import type { ArcgisMap } from '@arcgis/map-components/components/arcgis-map'
import type MapView from '@arcgis/core/views/MapView.js'
import type { ResourceHandle } from '@arcgis/core/core/Handles.js'
import * as projectOperator from '@arcgis/core/geometry/operators/projectOperator.js'
import Point from '@arcgis/core/geometry/Point.js'
import SpatialReference from '@arcgis/core/geometry/SpatialReference.js'

class UtmCoordinatesElement extends HTMLElement {
  private view?: MapView
  private handle?: ResourceHandle

  connectedCallback() {
    this.render()
    this.attachToMap()
  }

  disconnectedCallback() {
    this.handle?.remove()
  }

  private render() {
    this.innerHTML = `
      <div class="utm-coords" style="padding: 4px 8px; margin-bottom: 4px; background: rgba(255,255,255,0.9); font-family: sans-serif; font-size: 12px; border-radius: 4px; box-shadow: 0 1px 4px rgba(0,0,0,0.3);">
        <span class="utm-label" style="font-weight: bold;">UTM:</span>
        <span class="utm-value">--</span>
      </div>
    `
  }

  private async attachToMap() {
    const map = this.closest('arcgis-map')
    if (!map) return

    await this.waitForMapReady(map)

    const view = (map as ArcgisMap).view
    if (!view) return
    this.view = view

    if (!projectOperator.isLoaded()) {
      await projectOperator.load()
    }

    this.handle = this.view.on('pointer-move', async (event) => {
      const point = this.view!.toMap({ x: event.x, y: event.y })
      const utmText = await this.projectToUtm(point)
      const value = this.querySelector('.utm-value')
      if (value) value.textContent = utmText
    })
  }

  private waitForMapReady(map: Element): Promise<void> {
    return new Promise((resolve) => {
      if ((map as ArcgisMap).ready) {
        resolve()
        return
      }
      map.addEventListener('arcgisViewReadyChange', () => resolve(), { once: true })
    })
  }

  private projectToUtm(point: Point): string {
    if (!point) return '--'
    const geographic = projectOperator.execute(point, new SpatialReference({ wkid: 4326 })) as Point | null | undefined
    if (!geographic || geographic.longitude == null || geographic.latitude == null) return '--'
    const zone = Math.floor((geographic.longitude + 180) / 6) + 1
    const wkid = geographic.latitude >= 0 ? 32600 + zone : 32700 + zone
    const utm = projectOperator.execute(geographic, new SpatialReference({ wkid })) as Point | null | undefined
    if (!utm) return '--'
    return `Zona ${zone} · X ${utm.x.toFixed(0)} · Y ${utm.y.toFixed(0)}`
  }
}

customElements.define('utm-coordinates', UtmCoordinatesElement)
