import type Graphic from '@arcgis/core/Graphic.js'
import Point from '@arcgis/core/geometry/Point.js'
import { webMercatorToGeographic } from '@arcgis/core/geometry/support/webMercatorUtils.js'
import { fetchWeather } from '../services/weather'

interface FieldConfig {
  label: string
  visible: boolean
}

const fieldLabels: Record<string, FieldConfig> = {
  Comunidad_: { label: 'Comunidad autónoma',                  visible: true  },
  Provincia:  { label: 'Provincia',                           visible: true  },
  Isla:       { label: 'Isla',                                visible: true  },
  Código_IN:  { label: 'Código INE',                          visible: true  },
  Término_M:  { label: 'Término municipal',                   visible: true  },
  Web_munici: { label: 'Web municipal',                       visible: true  },
  Identifica: { label: 'Identificador',                       visible: false  },
  Nombre:     { label: 'Nombre',                              visible: true  },
  Nombre_alt: { label: 'Nombre alternativo 1',                visible: true  },
  Nombre_a_1: { label: 'Nombre alternativo 2',                visible: true  },
  Descripci:  { label: 'Descripción',                         visible: true  },
  Longitud:   { label: 'Longitud',                            visible: true  },
  Anchura:    { label: 'Anchura',                             visible: true  },
  Variación:  { label: 'Variación de la marea',               visible: true  },
  Grado_ocup: { label: 'Grado de ocupación',                  visible: true  },
  Grado_urba: { label: 'Grado de urbanización',               visible: true  },
  Paseo_mar:  { label: 'Paseo marítimo',                      visible: true  },
  Tipo_paseo: { label: 'Tipo de paseo',                       visible: true  },
  Tipo_de_ar: { label: 'Tipo de arena',                       visible: true  },
  Condicione: { label: 'Condiciones',                         visible: true  },
  Zona_fonde: { label: 'Zona de fondeo',                      visible: true  },
  Nudismo:    { label: 'Nudismo',                             visible: true  },
  Vegetació:  { label: 'Vegetación',                          visible: true  },
  Vegetaci_1: { label: 'Situación de la vegetación',          visible: true  },
  Actuacio_1: { label: 'Actuaciones',                         visible: true  },
  Bandera_az: { label: 'Bandera azul',                        visible: true  },
  Auxilio_y_: { label: 'Servicio de auxilio y salvamento 1',  visible: true  },
  Auxilio_y1: { label: 'Servicio de auxilio y salvamento 2',  visible: true  },
  Señalizac:  { label: 'Señalización',                        visible: true  },
  Señaliza_:  { label: 'Tipo de señalización',                visible: true  },
  Forma_de_a: { label: 'Forma de acceso',                     visible: true  },
  Acceso_dis: { label: 'Acceso para discapacitados',          visible: true  },
  Carretera_: { label: 'Carretera',                           visible: true  },
  Autobús:    { label: 'Autobús',                             visible: true  },
  Autobús_t:  { label: 'Tipo de autobús',                     visible: true  },
  Aparcamien: { label: 'Aparcamiento',                        visible: true  },
  Aparcami_1: { label: 'Situación de aparcamiento 1',         visible: true  },
  Aparcami_2: { label: 'Situación de aparcamiento 2',         visible: true  },
  Aseos:      { label: 'Aseos',                               visible: true  },
  Lavapies:   { label: 'Lavapiés',                            visible: true  },
  Duchas:     { label: 'Duchas',                              visible: true  },
  Papelera:   { label: 'Papelera',                            visible: true  },
  Servicio_l: { label: 'Servicio de limpieza',                visible: true  },
  Alquiler_s: { label: 'Alquiler de sombrillas',              visible: true  },
  Alquiler_n: { label: 'Alquiler de hamacas',                 visible: true  },
  Oficina_tu: { label: 'Oficina de turismo',                  visible: true  },
  Establecim: { label: 'Establecimientos',                    visible: true  },
  Zona_infan: { label: 'Zona infantil',                       visible: true  },
  Zona_depor: { label: 'Zona deportiva',                      visible: true  },
  Club_naút:  { label: 'Club náutico',                        visible: true  },
  Zona_Surf:  { label: 'Zona surf',                           visible: true  },
  Observacio: { label: 'Observaciones',                       visible: true  },
  Huso:       { label: 'Huso',                                visible: true  },
  Puerto_dep: { label: 'Puerto deportivo',                    visible: true  },
  Web_puerto: { label: 'Web del puerto',                      visible: true  },
  Distancia_: { label: 'Distancia',                           visible: true  },
  Dirección:  { label: 'Dirección',                           visible: true  },
  Teléfono_:  { label: 'Teléfono',                            visible: true  },
  Distancia1: { label: 'Distancia 1',                         visible: true  },
  Fachada_Li: { label: 'Fachada litoral',                     visible: true  },
  Espacio_pr: { label: 'Espacio protegido',                   visible: true  },
  Espacio__1: { label: 'Espacio protegido',                   visible: true  },
  Coordenada: { label: 'Coordenada',                          visible: true  },
  Coordena_2: { label: 'Coordenada',                          visible: true  },
  Coordena_3: { label: 'Coordenada',                          visible: true  },
  Coordena_4: { label: 'Coordenada',                          visible: true  },
  Coordena_5: { label: 'Coordenada',                          visible: true  },
  URL_MAGRAM: { label: 'URL MAGRAM',                          visible: false },
}

export async function createBeachPopupContent(feature: Graphic): Promise<string> {
  const attrs = feature.attributes as Record<string, unknown>
  const hiddenFields = ['OBJECTID', 'FID', 'GlobalID', 'Shape', 'shape']
  const rows = Object.entries(attrs)
    .filter(([key]) => !hiddenFields.includes(key))
    .map(([key, value]) => {
      const config = fieldLabels[key]
      if (config?.visible === false) return ''
      const label = config?.label ?? key
      const displayValue = value == null || value === '' ? '—' : String(value)
      return `<tr><td><b>${label}</b></td><td>${displayValue}</td></tr>`
    })
    .join('')

  const geometry = feature.geometry as Point | null
  let weather = ''
  if (geometry != null) {
    if (geometry.spatialReference?.isWebMercator) {
      const geo = webMercatorToGeographic(geometry) as Point
      const lat = geo.latitude ?? geo.y
      const lon = geo.longitude ?? geo.x
      weather = await fetchWeather(lat, lon)
    } else if (geometry.latitude != null && geometry.longitude != null) {
      weather = await fetchWeather(geometry.latitude, geometry.longitude)
    } else if (geometry.spatialReference?.wkid === 4326) {
      weather = await fetchWeather(geometry.y, geometry.x)
    }
  }

  return `${weather}<hr><table>${rows}</table>`
}
