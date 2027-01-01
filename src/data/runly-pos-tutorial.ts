// The Runly POS tutorial: one chapter = one video and its written steps. Videos, captions and posters live in
// public/videos/runly-pos (made with the disposable demo store "Mercado Nogal"; kit in runly-erp .artifacts/pos-tutorial).
// Button and field names must match the screens: change text and video together.
import { POS_RELEASE } from "./runly-pos-release";

const host = POS_RELEASE.instanceUrl.replace("https://", "");
export interface TutorialChapter { id: string; file: string; seconds: number; title: string; where: string; steps: string[]; tip?: string }

export const TUTORIAL_UPLOADED = "2026-12-30";
export const TUTORIAL: TutorialChapter[] = [
  { id: "productos", file: "01-producto", seconds: 85, title: "Da de alta tu primer producto", where: "En Runly, desde el navegador", steps: [
    `Entra a ${host} con tu cuenta de administrador y abre Catálogo.`,
    "Pulsa Nuevo producto. Escribe el nombre como quieres que salga en el ticket, el precio y la categoría. Si puedes, agrega una foto.",
    "Comprueba que Disponible en punto de venta esté encendido y pulsa Crear producto.",
    "Si usas lector, abre la pestaña Venta, pasa el producto en Código de barras y pulsa Guardar precio y códigos.",
  ], tip: "¿Ya tienes tu lista en Excel? Usa Importar / exportar para subir todos los productos de una vez." },
  { id: "caja", file: "02-caja", seconds: 107, title: "Crea la caja de esta computadora", where: "En Runly, desde el navegador", steps: [
    "Abre Punto de venta > Administración > Cajas y crea la caja, por ejemplo Caja mostrador, en su sucursal.",
    "Entra a Cajas conectadas y pulsa Conectar una caja.",
    "Elige la sucursal y la caja, y crea sus folios. Es el texto que llevará cada ticket antes de su número.",
    "Deja abierta esa pantalla: muestra la dirección que vas a escribir en la computadora.",
  ], tip: "Usa una caja nueva para la computadora. Si ya cobras con una desde el navegador, déjala para la web." },
  { id: "instalar", file: "03-instalar", seconds: 72, title: "Descarga e instala Runly POS", where: "En la computadora con Windows 10 u 11", steps: [
    "Descarga el instalador y ábrelo desde las descargas del navegador. Si el navegador lo detiene porque no se descarga con frecuencia, elige Conservar.",
    "Si Windows muestra «Windows protegió su PC», pulsa Más información y después Ejecutar de todas formas. Aparece porque el instalador todavía no lleva firma digital.",
    "Pulsa Siguiente, deja la carpeta que propone y pulsa Siguiente otra vez.",
    "Al terminar deja marcadas las dos casillas y pulsa Terminar. Runly POS se abre solo y queda un acceso en el escritorio.",
  ], tip: "No pide permisos de administrador de Windows. Para actualizar, instala la versión nueva encima: conserva tu conexión, los PIN y tus ventas." },
  { id: "conectar", file: "04-conectar", seconds: 97, title: "Conecta la caja con tu Runly", where: "En Runly POS, una sola vez y con internet", steps: [
    `En Dirección de tu Runly escribe ${host}. Entra con el correo y la contraseña de un administrador y pulsa Conectar.`,
    "Elige la sucursal, la caja y cuánto tiempo podrá vender sin internet. Pulsa Continuar.",
    "Marca quién va a vender. Cada persona escribe su propio PIN, de 6 a 12 números.",
    "Pulsa Conectar esta caja, espera a que se descarguen los productos y pulsa Ir a la caja.",
  ], tip: "La contraseña solo se usa para conectar; no se guarda en la computadora." },
  { id: "vender", file: "05-venta", seconds: 77, title: "Haz tu primera venta", where: "En Runly POS", steps: [
    "Entra con tu PIN y abre la caja con el efectivo que tengas de fondo.",
    "Toca los productos, búscalos por nombre o pasa el lector.",
    "Pulsa Cobrar, elige cómo pagan y confirma. La caja calcula el cambio.",
    "Entrega el ticket y sigue con la siguiente venta.",
  ] },
  { id: "sin-internet", file: "06-sin-internet", seconds: 78, title: "Si se va el internet, sigue cobrando", where: "En Runly POS", steps: [
    "Arriba verás el aviso Sin internet. Sigue cobrando en efectivo, como siempre.",
    "Las ventas quedan guardadas en la computadora y la caja te dice cuántas faltan por enviar.",
    "Al volver la conexión se envían solas. No las repitas ni las captures otra vez.",
  ], tip: "También puedes cobrar con tarjeta si la terminal de tu banco funciona. Transferencia y crédito necesitan conexión." },
  { id: "impresora-y-corte", file: "07-impresora-y-corte", seconds: 86, title: "Conecta la impresora y cierra el día", where: "En Runly POS", steps: [
    "Conecta la impresora y comprueba que aparezca en las impresoras de Windows.",
    "Entra con el PIN de un supervisor y abre Equipos. En Impresora de tickets elige la tuya y el ancho del papel, y guarda.",
    "Pulsa Imprimir prueba y revisa el ancho, los acentos y el corte.",
    "Al terminar el día entra a Caja, cuenta el efectivo y ciérrala. Verás lo esperado, lo contado y la diferencia.",
  ], tip: "Funciona con impresoras térmicas que entienden ESC/POS y con las que ya imprimen desde Windows." },
  { id: "revisar", file: "08-revisar", seconds: 85, title: "Revisa tus ventas desde Runly", where: "En la computadora o el teléfono, donde estés", steps: [
    "En Punto de venta > Ventas abre cualquier venta para ver sus productos y cómo se pagó.",
    "En Analítica mira cuánto vendiste y qué se vende más.",
    "En Cajas conectadas comprueba cuándo se comunicó cada computadora por última vez.",
  ] },
];

// The Android chapters (/runly-pos/android): filmed from the real app, same store.
export const ANDROID_UPLOADED = "2026-12-31";
export const ANDROID_TUTORIAL: TutorialChapter[] = [
  { id: "instalar-android", file: "11-android-instalar", seconds: 69, title: "Descarga e instala la app", where: "En tu teléfono o tableta", steps: [
    "Abre esta página en tu teléfono y pulsa Descargar para Android. Si el navegador te avisa, confirma la descarga.",
    "Abre Descargas y toca el archivo de Runly POS.",
    "La primera vez, Android te pide permiso. Pulsa Configuración y activa Confiar en esta fuente; en algunos teléfonos dice Permitir desde esta fuente.",
    "Pulsa Instalar. Si Google recomienda analizar la app, pulsa Analizar app: es una revisión de seguridad y tarda un momento.",
  ], tip: "Para actualizar, instala la versión nueva encima: conserva tus ventas y tus PIN." },
  { id: "conectar-android", file: "12-android-conectar", seconds: 71, title: "Conecta tu teléfono como caja", where: "Una sola vez y con internet", steps: [
    `Crea en Runly una caja nueva para el teléfono, en Punto de venta > Administración > Cajas. En el teléfono escribe ${host}; no hace falta poner https.`,
    "Entra con el correo o el nombre de usuario de un administrador y su contraseña, y pulsa Conectar.",
    "Elige la sucursal, la caja y cuántos días podrá vender sin internet. Pulsa Continuar.",
    "Marca quién va a cobrar. Cada persona escribe su PIN, de 6 a 12 números, dos veces. Pulsa Conectar esta caja y después Ir a la caja.",
  ], tip: "Cada equipo lleva su propia caja: no uses la de otra computadora." },
  { id: "vender-android", file: "13-android-vender", seconds: 70, title: "Escanea y cobra con tu teléfono", where: "En Runly POS para Android", steps: [
    "Toca la foto del producto, o toca el botón de la cámara. La primera vez, acepta el permiso.",
    "Pon el código de barras o QR dentro del recuadro. La caja lee únicamente ese código, aunque haya otros alrededor.",
    "Cierra la cámara, toca Cobrar y escribe con cuánto te pagan. La caja calcula el cambio.",
    "Toca Confirmar cobro y entrega el ticket. Sin internet funciona igual: las ventas se envían solas cuando regresa.",
  ], tip: "Para tickets en papel, un supervisor conecta la impresora en Equipos, por Wi-Fi o Bluetooth." },
];

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
// `v` changes when the videos are made again, so nobody keeps an old one from the browser cache (v2: new narration).
export const videoUrl = (file: string, ext: "mp4" | "vtt" | "webp") => `/videos/runly-pos/${file}.${ext}?v=2`;
