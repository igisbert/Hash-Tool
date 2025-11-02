# Hash Tool

Una pequeña herramienta de hash creada con Electron.

## Características

- **Generar hashes:** Genera hashes a partir de texto o archivos.
- **Múltiples algoritmos:** Soporta MD5, SHA1, SHA256, SHA512 y SHA3.
- **Comparar hashes:** Compara fácilmente dos hashes para comprobar si son idénticos.
- **Copiar al portapapeles:** Copia los hashes generados con un solo clic.
- **Interfaz simple e intuitiva:** Una interfaz limpia y fácil de usar.

## Cómo usar

1.  **Generar un hash:**
    - Introduce el texto que quieres hashear en el campo "Texto a hashear" y haz clic en el botón "Hashear".
    - O selecciona un archivo haciendo clic en el botón "Hashear" en la sección "Archivo".
2.  **Comparar hashes:**
    - Introduce los dos hashes que quieres comparar en los campos "Primer hash" y "Segundo hash".
    - Haz clic en el botón "Comparar".
    - El resultado se mostrará debajo del botón.

## Configuración del proyecto

### Instalar

```bash
$ npm install
```

### Desarrollo

```bash
$ npm run dev
```

### Build

```bash
# Para Windows
$ npm run build:win

# Para macOS
$ npm run build:mac

# Para Linux
$ npm run build:linux
```
