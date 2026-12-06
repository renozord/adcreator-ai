# AdCreator AI

Aplicación web inicial para generar textos e imágenes publicitarias con IA.

## Funciones

- Generación de titulares, texto principal, CTA, hashtags e idea visual.
- Generación de imágenes para publicaciones cuadradas, stories y banners.
- Selección de público, plataforma y tono.
- Copia del texto y descarga de la imagen.
- La clave de API se mantiene en el servidor; nunca se expone en el navegador.

## Requisitos

- Node.js 20 o superior.
- Una clave de API de OpenAI con facturación/crédito disponible y acceso a los modelos configurados.

## Instalación en Windows

1. Instala Node.js desde https://nodejs.org/
2. Descomprime el proyecto.
3. Abre la carpeta `adcreator-ai`.
4. En la barra de dirección del Explorador escribe `cmd` y pulsa Enter.
5. Ejecuta:

```bash
npm install
```

6. Copia `.env.example` y renombra la copia como `.env`.
7. Abre `.env` y sustituye `pega_aqui_tu_clave_api` por tu clave de API.
8. Inicia la aplicación:

```bash
npm start
```

9. Abre http://localhost:3000 en el navegador.

## Subir a GitHub

1. Crea un repositorio nuevo llamado `adcreator-ai`.
2. No subas nunca el archivo `.env` ni tu clave API.
3. Desde la terminal, dentro de la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Primera versión de AdCreator AI"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/adcreator-ai.git
git push -u origin main
```

Cambia `TU-USUARIO` por tu nombre de usuario de GitHub.

## Seguridad y costes

- `.env` está excluido mediante `.gitignore`.
- No publiques tu clave API, ni siquiera en capturas o ejemplos.
- Las llamadas a la API pueden generar costes. Consulta los precios y límites vigentes antes de generar contenido.
- La generación de imágenes puede requerir que tu organización tenga habilitado el modelo correspondiente.
- Revisa los anuncios antes de publicarlos: la IA no debe inventar precios, descuentos, garantías ni características del producto.

## Estructura

```text
adcreator-ai/
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Próximas mejoras

- Guardar campañas e historial.
- Subir una fotografía del producto como referencia.
- Crear varias versiones A/B.
- Exportar diseños en formatos para cada red social.
- Añadir cuentas de usuario y panel de campañas.
