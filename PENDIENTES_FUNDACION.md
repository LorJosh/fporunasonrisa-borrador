# Pendientes de la Fundación · insumos para completar el sitio

Documento de trabajo para la Fundación Por Una Sonrisa. El sitio no publica datos, equivalencias de costo, porcentajes financieros, fichas de vivienda, PDFs ni nombres que no estén verificados en el repositorio. Esta lista reúne lo que falta para activarlos.

## 1. Imágenes locales (`assets/images/`)

Resoluciones medidas sobre los archivos actuales. Se recomienda reemplazar por originales HD (no reescalados ni capturas de pantalla) y mantener formato WebP/JPEG optimizado.

| Archivo | Resolución actual | Uso actual (v9) | ¿Requiere reemplazo HD? | Recomendación |
| --- | --- | --- | --- | --- |
| `logo.png` | 512 × 236 | Cabecera, pie y favicon en las 3 páginas | Sí (prioritario en escritorio) | Solicitar el logotipo original en **SVG vectorial** o **PNG transparente ≥ 2000 px** para máxima nitidez en escritorio |
| `banner-1.webp` | 1920 × 1080 | Fotografía principal del Hero editorial y póster del modal de video | No urgente | Cubre bien hasta 1920 px; idealmente foto `≥ 2400 px` con aire natural y mini-documental real de 60–90 s |
| `banner3.webp` | 1000 × 563 | Escena dinámica “Fondo Común” en la calculadora (`index.html`) y configurador (`sumate.html`) | Recomendable | Original ≥ 1600 × 900 para pantallas retina |
| `banner4.webp` | 1000 × 563 | Programa 01 (Alimentación) y vista fija del índice de programas | Recomendable | Original ≥ 1600 × 900 para pantallas retina |
| `banner5.webp` | 1000 × 563 | Programa 03 (Educación) y ficha de Miramar en el Atlas | Recomendable | Original ≥ 1600 × 900 para pantallas retina |
| `banner7.webp` | 845 × 563 | Ficha de Mangaña en el Atlas | Sí | Original ≥ 1600 × 1066 para pantallas retina |
| `02.webp` | 1000 × 745 | Díptico de Viviendas Dignas · “Realidad en terreno” (madera sobre pilotes) y visor Ampliar | Recomendable | Original ≥ 1600 × 1192 + par del **mismo ángulo exterior** Antes / Después para reactivar el comparador deslizable |
| `03.webp` | 1000 × 745 | Pieza 1 de En terreno (etiqueta neutral) y póster de clip territorial | Recomendable | **Confirmar por escrito con la Fundación** si corresponde a una vivienda entregada o a una vivienda anterior antes de salir a producción |
| `02-1.webp` | 1000 × 745 | Pieza 2 de En terreno (Misión Médica) y póster de clip Misión Médica | Recomendable | Original ≥ 1600 × 1192 |
| `04-1.webp` | 1000 × 745 | Programa 02 (Salud), ficha de La Plata en el Atlas, panel de Voluntariado Médico y escena “Brigada Médica” en `sumate.html` | Recomendable | Original ≥ 1600 × 1192 |
| `ayuda1.jpg` | 519 × 414 | Ficha de La Sierpe en el Atlas (lancha Correo La Sierpe 2) | Sí | Original ≥ 1400 × 1117; hoy queda justa en escritorio y pantallas retina |
| `ayuda2.jpg` | 519 × 414 | Programa 04 (Viviendas), díptico “Obra comunitaria” (albañilería), visor “Ampliar” y escena “Vivienda #9” en configuradores | Sí (prioritario) | Original ≥ 1600 × 1200 |
| *(pendiente)* **Par real Antes / Después** | — | Faltan dos fotos exteriores desde el **mismo encuadre** (fachada anterior vs. vivienda terminada) para reactivar el comparador interactivo | Sí (prioritario) | Dos horizontales `4:3` (`≥ 1600 × 1200`) de una vivienda entregada del Plan 75, con autorización de la familia |
| `ayuda3.jpg` | 519 × 414 | Pieza 3 de En terreno y visor fotográfico de Escuela Dominical | Sí | Original ≥ 1400 × 1117; al ampliar en visor supera su tamaño nativo |
| `bienvenidos.jpg` | 556 × 684 | Manifiesto 2008 (`index.html`), escena “Empresas · RSE” en calculadora y panel de Empresas en `sumate.html` | Sí | Original ≥ 1200 × 1477 para evitar reescalado en pantallas retina |

También se recomienda producir un **mini-documental real de 60 a 90 segundos (1080p, audio limpio)** con llegada en lancha, testimonio real y explicación del Fondo Común. Mientras tanto, el botón del Hero enlaza honestamente al clip existente como *Ver video en terreno (0:12)*.

> **Nota de producto v9:** Se retiraron de la interfaz pública todas las vitrinas vacías (*“en preparación editorial”* / *“pendiente de publicación”*) para no restar autoridad al sitio. Todo lo listado aquí queda documentado para activarse en cuanto la Fundación entregue el material verificado.

## 2. Costos unitarios verificados para la calculadora

La calculadora de portada y el simulador de Súmate no muestran equivalencias numéricas ni reparto porcentual del Fondo Común. El bloque `COSTOS_UNITARIOS` en `app.js` está en `null` con un `TODO`. Para activarlo se necesita, con soporte documental:

- Costo verificado de **un día de alimentación por niño** (desayuno + almuerzo), separando insumos, gas, transporte y operación.
- Costo verificado de **un kit escolar** (útiles, uniformes, morral) y de **un portátil** o beca anual.
- Costo verificado de **una brigada médica** y de la operación mensual de botiquines/telemedicina.
- Costo de **una etapa o de una vivienda digna completa**, con materiales, transporte en lancha y mano de obra.
- Costo de **una jornada de Escuela Dominical**.
- Cierre contable que respalde el porcentaje que se asigna a cada uno de los cinco destinos del Fondo Común (se activa en `FONDO_AUDITADO_PCT` de `app.js` para reflejar los pesos reales en el gráfico SVG de `transparencia.html`). Hoy la dona muestra cinco partes iguales como estructura operativa sin porcentajes inventados.

## 3. Datos legales, institucionales y documentales

- **NIT** de la Fundación y **Certificado de Existencia y Representación Legal** vigente.
- **RUT actualizado** con Régimen Tributario Especial DIAN (Casilla 53, Código 04) en PDF verificable.
- **Estados financieros e informe de gestión** del último cierre anual certificado.
- **Certificación bancaria** y datos oficiales para transferencias.
- Nombre del **representante legal** y del **contador/revisor fiscal** que firman los certificados.
- **Junta directiva y equipo voluntario**: nombres, cargos, trayectoria breve, foto autorizada y autorización de tratamiento de imagen.
- **Política de Tratamiento de Datos** aprobada y fecha de última actualización.
- Canales oficiales de atención y horario de respuesta para consultas de datos y certificados.
- Confirmación escrita de la **vigencia RTE DIAN** y de las condiciones del descuento del Art. 257 E.T. que se publican.

## 4. Fichas de viviendas y crónicas

- **Confirmación de `03.webp` (casa azul pintada con techo metálico):** confirmar con la Fundación antes de salir a producción si esta fotografía corresponde a una **vivienda ya entregada** dentro del Plan 75 o a una **vivienda anterior de madera** que el programa busca reemplazar, para asegurar que la leyenda y el contexto editorial sean 100 % exactos.
- **Logotipo original en alta resolución:** solicitar a la Fundación el archivo maestro del logotipo en **SVG** (preferido) o **PNG de alta resolución** para mejorar su nitidez en el header de escritorio.
- **Vivienda 1 a 8 (entregadas):** número de vivienda, comunidad, familia o titulares con su autorización de imagen, fechas de inicio y entrega, fotos antes/después, materiales y evidencia del proceso. Hoy el registro muestra “Ficha verificable pendiente de publicación” porque el repositorio solo cuenta el total de 8 y la historia general de Alba Cecilia y sus 3 niñas.
- **Vivienda 9 (meta activa):** confirmar si ya tiene familia asignada, ubicación, etapa y presupuesto; hoy solo se publica como siguiente hito.
- **Crónicas largas:** textos autorizados, entrevistas verificadas, créditos fotográficos y fechas para la historia de Alba Cecilia y la del comedor de La Sierpe (2016 madera → 2021 ladrillo y cerámica).
- **Registro de las 75 viviendas:** hitos, fechas y responsables por etapa; el sitio solo muestra 8 entregadas, #9 activa y #10–75 como reserva futura.

## 5. Verificaciones de contenido y accesibilidad

- Confirmar con la Fundación las cifras publicadas: **141 niños, 4 comunidades, 18 años, 5 jornadas médicas y 8 de 75 viviendas**.
- Revisar y aprobar el texto del manifiesto fundador y la cita “¿Qué tal si juntos les devolvemos la esperanza?”.
- Autorizaciones de imagen de los menores y familias que aparecen en fotos y videos.
- Prueba con lector de pantalla real (NVDA/VoiceOver) y con usuarios de conexión lenta antes de publicar.
- Sustituir la vista previa local (`dev-server.mjs`) por el despliegue definitivo cuando la Fundación apruebe el contenido.
