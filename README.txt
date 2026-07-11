============================================================
 ALEJANDRA USAGRE — MAQUILLADORA PROFESIONAL
 Web oficial — Guía de uso y mantenimiento
 Versión 1.0 (definitiva, lista para publicar)
============================================================

Esta web ha sido construida en HTML, CSS y JavaScript "puros"
(sin plantillas ni programas externos), para que puedas
mantenerla tú misma sin conocimientos técnicos avanzados.

Puedes editarla con cualquier editor de texto. Se recomienda
un editor gratuito como Visual Studio Code (https://code.visualstudio.com)
porque resalta el código con colores y es más fácil no cometer
errores, pero también sirve el Bloc de Notas de Windows o
TextEdit de Mac (en modo texto sin formato).


------------------------------------------------------------
1. ESTRUCTURA DE ARCHIVOS
------------------------------------------------------------

Alejandra-Usagre-Web/
│
├── index.html          → El contenido y la estructura de la web
├── css/
│   └── style.css        → Todo el diseño: colores, tipografías, espaciados
├── js/
│   └── script.js         → El comportamiento interactivo (menú, WhatsApp,
│                            galería, formulario, animaciones)
├── images/               → Todas las fotografías y el logotipo
├── favicon/               → El icono que aparece en la pestaña del navegador
└── README.txt              → Este archivo


------------------------------------------------------------
2. CÓMO ABRIR LA WEB
------------------------------------------------------------

No necesitas instalar nada ni usar un servidor.

  1. Entra en la carpeta "Alejandra-Usagre-Web".
  2. Haz doble clic sobre "index.html".
  3. Se abrirá automáticamente en tu navegador (Chrome, Edge o
     Safari) y verás la web tal cual la vería un cliente.

Cada vez que modifiques un archivo, guarda los cambios y
actualiza la página en el navegador pulsando F5 (o Cmd+R en Mac)
para ver el resultado.


------------------------------------------------------------
3. CÓMO CAMBIAR EL TEXTO
------------------------------------------------------------

Todo el texto está dentro de "index.html". Ábrelo con tu editor
de texto y busca los comentarios en MAYÚSCULAS que dicen
"EDITA AQUÍ", por ejemplo:

    <!-- EDITA AQUÍ: titular principal de la web -->
    <h1 class="hero-title">Realza tu belleza...</h1>

Esos comentarios (el texto entre <!-- y -->) son solo notas
para ti: no se ven en la web, así que puedes dejarlos aunque
cambies el texto de al lado.

Secciones con texto fácil de editar:
  - Título principal y subtítulo (portada)
  - Texto de presentación ("Sobre mí")
  - Título, descripción y PRECIO de cada servicio
  - Preguntas frecuentes
  - Opiniones (sustitúyelas por reseñas reales cuando las tengas)
  - Horario y dirección (pie de página)

TRUCO: si tu editor tiene la opción "Buscar y reemplazar"
(en VS Code: Ctrl+H o Cmd+Shift+H), puedes localizar
rápidamente cualquier texto sin tener que leer todo el archivo.


------------------------------------------------------------
4. CÓMO CAMBIAR LOS DATOS DE CONTACTO
      (teléfono, email, Instagram)
------------------------------------------------------------

Estos tres datos aparecen en varias partes de la web (cabecera,
portada, contacto, pie de página, botón flotante de WhatsApp...).
Para no tener que cambiarlos uno a uno, se gestionan desde UN
ÚNICO lugar del archivo "js/script.js".

  1. Abre "js/script.js" con tu editor de texto.
  2. Al principio del archivo verás un bloque así:

        const CONFIG = {
          telefono: "654 997 496",
          telefonoWhatsapp: "34654997496",
          email: "alejandrausagremontes1@gmail.com",
          instagramHandle: "@aleejandrausagre",
        };

  3. Cambia solo lo que hay entre comillas " " y guarda el archivo.
  4. Recarga la web (F5) y verás el dato actualizado en TODA la
     página automáticamente.

IMPORTANTE sobre el teléfono:
  - "telefono" es como se MUESTRA en la web (con espacios).
  - "telefonoWhatsapp" es el número que se usa en los enlaces de
    WhatsApp. Debe escribirse SIN espacios, SIN el símbolo "+" y
    con el prefijo de país delante. España = 34.
    Ejemplo: 654 997 496 → 34654997496

DIRECCIÓN Y HORARIO:
  Estos dos datos SÍ se editan directamente en "index.html"
  (búscalos con Ctrl+F escribiendo "EDITA AQUÍ: dirección" o
  "EDITA AQUÍ: horario"). Si cambias la dirección, recuerda
  también actualizar el mapa (ver punto 8).


------------------------------------------------------------
5. CÓMO CAMBIAR LOS PRECIOS
------------------------------------------------------------

Los precios de la web se muestran en el bloque "Tarifas", justo
debajo de las 4 tarjetas de servicios (Novias, Invitadas,
Eventos, Sesiones de fotos). Hay dos precios principales:

    <span class="pricing-label">En estudio</span>
    <span class="pricing-amount">20€</span>

    <span class="pricing-label">A domicilio</span>
    <span class="pricing-amount">25€</span>

Para cambiarlos, abre "index.html", busca "PRECIO: edita el
importe de aquí" (Ctrl+F) y sustituye "20€" o "25€" por el
importe que quieras, dentro de las etiquetas <span class="pricing-amount">.

Justo debajo del bloque de precios hay una nota que dice:

    "Para bodas y otros servicios especiales, consultar presupuesto."

Puedes editar ese texto igual que cualquier otro (búscalo con
Ctrl+F) si cambian las condiciones en el futuro.

Nota: las 4 tarjetas de servicios (Novias, Invitadas, Eventos,
Sesiones de fotos) ya NO muestran un precio individual — sirven
para mostrar el tipo de trabajo y enlazan directamente a
WhatsApp para consultar disponibilidad. El precio real siempre
se basa en si el maquillaje es en estudio o a domicilio.


------------------------------------------------------------
6. CÓMO CAMBIAR LAS FOTOGRAFÍAS
------------------------------------------------------------

Todas las imágenes están en la carpeta "images/" en formato
.webp (un formato moderno, ligero y compatible con Chrome,
Edge y Safari).

FORMA MÁS FÁCIL — sustituir una foto sin tocar el código:
  1. Convierte tu nueva foto a formato .webp. Puedes usar una
     web gratuita como https://squoosh.app (arrastra la foto,
     elige "WebP" y descárgala).
  2. Ponle EXACTAMENTE el mismo nombre que la foto que vas a
     sustituir (por ejemplo "hero.webp").
  3. Arrastra el archivo nuevo a la carpeta "images/" y
     confirma que quieres reemplazar el archivo existente.
  4. Recarga la web (F5). ¡Listo, no hace falta tocar el código!

Nombre de cada foto y dónde se usa:
  - logo.webp              → logotipo rosa (cabecera)
  - logo-dark.webp          → logotipo negro (pie de página)
  - hero.webp                → foto grande de la portada
  - about.webp                 → foto de la sección "Sobre mí"
  - servicio-novia.webp         → foto de la tarjeta "Novias"
  - servicio-invitada.webp       → foto de la tarjeta "Invitadas"
  - servicio-evento.webp          → foto de la tarjeta "Eventos"
  - servicio-fotos.webp            → foto de la tarjeta "Sesiones de fotos"
  - galeria1.webp a galeria10.webp  → las 10 fotos de la Galería


------------------------------------------------------------
7. CÓMO AÑADIR FOTOS NUEVAS A LA GALERÍA
      (más de las 10 que ya hay)
------------------------------------------------------------

  1. Convierte tu foto a .webp (ver punto 6) y guárdala en
     "images/" con un nombre nuevo, por ejemplo "galeria11.webp".

  2. Abre "index.html", busca la sección de la Galería
     (busca "GALERÍA" con Ctrl+F) y copia un bloque completo
     como este:

        <button class="gallery-item" data-img="images/galeria2.webp" aria-label="Ampliar fotografía 10">
          <img src="images/galeria2.webp" alt="Maquillaje de fiesta en tonos dorados y burdeos" loading="lazy">
        </button>

  3. Pégalo justo antes de la línea "</div>" que cierra la
     galería, y cambia:
       - "images/galeria2.webp" (en las DOS partes) por el
         nombre de tu foto nueva, por ejemplo "images/galeria11.webp"
       - El número de "fotografía 10" por el siguiente (11, 12...)
       - El texto "alt=" por una breve descripción de la foto
         (ayuda a la accesibilidad y al posicionamiento en Google)

  4. Guarda y recarga la web.

  Truco: si quieres que una foto ocupe el doble de espacio en
  la cuadrícula (como las fotos grandes que ya hay), añade la
  clase "span-2" así: class="gallery-item span-2"


------------------------------------------------------------
8. CÓMO CAMBIAR EL LOGOTIPO
------------------------------------------------------------

Hay dos versiones del logo:
  - images/logo.webp       → versión rosa, para fondos claros
                              (se usa en la cabecera)
  - images/logo-dark.webp    → versión blanca sobre círculo negro,
                                para fondos oscuros (pie de página)

Para cambiarlos, sigue el mismo proceso del punto 6: crea tu
nuevo logo en formato .webp (idealmente cuadrado, por ejemplo
500x500 píxeles, con fondo de color sólido) y sustituye el
archivo manteniendo el mismo nombre.

Si además quieres cambiar el icono de la pestaña del navegador
(el favicon), sustituye los archivos dentro de la carpeta
"favicon/" manteniendo los mismos nombres:
  favicon.ico, favicon-16x16.png, favicon-32x32.png,
  apple-touch-icon.png, android-chrome-192x192.png,
  android-chrome-512x512.png
Puedes generarlos gratis en https://realfavicongenerator.net
subiendo tu logotipo.


------------------------------------------------------------
9. CÓMO CAMBIAR LOS COLORES
------------------------------------------------------------

  1. Abre "css/style.css" con tu editor de texto.
  2. Al principio del archivo verás un bloque grande de
     comentarios que dice "ZONA DE EDICIÓN RÁPIDA — COLORES
     Y TIPOGRAFÍA".
  3. Justo debajo verás algo así:

        --cream:      #FBF5F1;
        --rose-dark:  #A96A5F;
        --espresso:   #241E1B;
        ...

  4. Cada línea es un color con un nombre y un código
     (por ejemplo #A96A5F). Sustituye el código por el nuevo
     color que quieras. Puedes elegir colores y copiar su
     código en una web como https://coolors.co
  5. Guarda el archivo y recarga la web. Como todos los
     elementos de la web usan estos colores "de referencia",
     el cambio se aplica en todas partes automáticamente.


------------------------------------------------------------
10. CÓMO CAMBIAR LA TIPOGRAFÍA (letra)
------------------------------------------------------------

  1. Ve a https://fonts.google.com y elige dos tipografías:
     una para los títulos y otra para el texto normal.
  2. Selecciona los pesos que quieras usar (Regular, Medium,
     Bold...) y copia el enlace <link> que te proporciona
     Google Fonts.
  3. Abre "index.html", busca esta línea (usa Ctrl+F con
     "fonts.googleapis"):

        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond..." rel="stylesheet">

     y sustitúyela por el nuevo enlace que copiaste.
  4. Abre "css/style.css", busca (en la zona de edición
     rápida) estas dos líneas:

        --font-display: 'Cormorant Garamond', serif;
        --font-body: 'Jost', sans-serif;

     y cambia el nombre entre comillas por el nombre exacto
     de tus nuevas tipografías (tal como aparece en Google Fonts).
  5. Guarda ambos archivos y recarga la web.


------------------------------------------------------------
11. CÓMO CAMBIAR LA UBICACIÓN DEL MAPA
------------------------------------------------------------

El mapa de la sección de Contacto es un mapa de Google Maps
insertado mediante una dirección de internet (URL). Si cambias
la dirección del negocio, debes actualizar también esa URL:

  1. Ve a https://www.google.com/maps y busca la nueva dirección.
  2. Haz clic en "Compartir" → "Insertar un mapa" y copia la
     URL que aparece dentro de src="..."
     (o simplemente copia la dirección y sustitúyela dentro de
     la URL actual, manteniendo el mismo formato).
  3. Abre "index.html", busca "google.com/maps" con Ctrl+F,
     y sustituye la URL del atributo src="..." del <iframe>
     por la nueva.


------------------------------------------------------------
12. CÓMO SUBIR LA WEB A INTERNET (GitHub Pages, gratis)
------------------------------------------------------------

GitHub Pages te permite publicar esta web gratis, con un
enlace del tipo:

    https://tuusuario.github.io/alejandra-usagre

PASO A PASO:

  1. Crea una cuenta gratuita en https://github.com (si no
     tienes una).

  2. Crea un nuevo repositorio:
       - Pulsa el botón "+" (arriba a la derecha) → "New repository"
       - Ponle de nombre, por ejemplo: alejandra-usagre
       - Marca la opción "Public" (público)
       - Pulsa "Create repository"

  3. Sube los archivos de la web:
       - Dentro del repositorio recién creado, pulsa
         "uploading an existing file" (o el botón "Add file" →
         "Upload files")
       - Arrastra TODO el contenido de la carpeta
         "Alejandra-Usagre-Web" (index.html, las carpetas css,
         js, images, favicon...) — importante: sube el CONTENIDO
         de la carpeta, no la carpeta en sí
       - Pulsa "Commit changes" para confirmar la subida

  4. Activa GitHub Pages:
       - Ve a la pestaña "Settings" del repositorio
       - En el menú lateral, entra en "Pages"
       - En "Branch", selecciona "main" y la carpeta "/ (root)"
       - Pulsa "Save"

  5. Espera 1-2 minutos. GitHub te mostrará un enlace parecido a:

        https://tuusuario.github.io/alejandra-usagre/

     Ese es el enlace que puedes enviar al cliente. Cada vez
     que subas cambios nuevos a los archivos del repositorio,
     la web publicada se actualizará sola en unos minutos.

  NOTA: este proyecto ya incluye un archivo ".nojekyll" vacío
  en la raíz, necesario para que GitHub Pages muestre
  correctamente todas las carpetas (css, js, images, favicon)
  sin restricciones adicionales.


------------------------------------------------------------
12.1 ALTERNATIVA: SUBIR LA WEB A NETLIFY (gratis, aún más fácil)
------------------------------------------------------------

Netlify es otra opción gratuita y muy sencilla, sin necesidad
de usar Git:

  1. Ve a https://app.netlify.com y crea una cuenta gratuita.

  2. En el panel principal, busca la zona que dice algo como
     "Drag and drop your site output folder here" (arrastra
     aquí la carpeta de tu web).

  3. Arrastra la carpeta completa "Alejandra-Usagre-Web"
     (con index.html dentro) sobre esa zona.

  4. En unos segundos, Netlify publicará la web y te dará un
     enlace como:

        https://nombre-aleatorio.netlify.app

  5. Opcional: en "Site settings" → "Change site name" puedes
     elegir un nombre más bonito, por ejemplo:

        https://alejandra-usagre.netlify.app

Cada vez que quieras actualizar la web, vuelve a arrastrar la
carpeta actualizada sobre tu sitio en el panel de Netlify.


------------------------------------------------------------
13. COMPATIBILIDAD
------------------------------------------------------------

La web ha sido construida para funcionar correctamente en:
  - Google Chrome (versión reciente)
  - Microsoft Edge (versión reciente)
  - Safari (versión reciente, Mac y iPhone/iPad)

Las imágenes están en formato .webp, compatible con estos
tres navegadores desde hace varios años.


------------------------------------------------------------
14. DUDAS FRECUENTES
------------------------------------------------------------

P: He cambiado un texto y no se actualiza en el navegador.
R: Guarda el archivo y recarga la página con F5 (o Cmd+R en
   Mac). Si sigue sin verse, prueba a recargar "forzando la
   caché": Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac).

P: He sustituido una foto pero no aparece.
R: Comprueba que el nombre del archivo nuevo es EXACTAMENTE
   igual (incluidas mayúsculas/minúsculas) y que la extensión
   es ".webp".

P: ¿Puedo usar fotos en formato .jpg o .png en vez de .webp?
R: Sí. Simplemente usa esa extensión en el nombre del archivo
   y actualiza también su nombre dentro de "index.html" en el
   atributo src="images/nombre.jpg" correspondiente.

------------------------------------------------------------

Proyecto desarrollado a medida para Alejandra Usagre Makeup Artist.
