# Pingify

Pingify es una herramienta de terminal para comprobar el estado de equipos en la red usando `ping`. Lee direcciones desde un archivo `hosts.txt`, realiza comprobaciones periódicas y registra incidentes en `hosts.log`. Opcionalmente puede enviar notificaciones por correo cuando un host cae o se recupera.

## Características

- Genera `hosts.txt` automáticamente si no existe.
- Ignora líneas vacías y comentarios que empiezan por `#`.
- Hace ping a cada host en intervalos de 30 segundos.
- Registra hosts caídos y recuperados en `hosts.log`.
- Envía alertas por correo si se pasa `-e` o `--email`.
- Usa `.env` para configurar el servidor SMTP.

## Requisitos

- Node.js 18+ compatible con `tsx` y `nodenext`.
- `pnpm` instalado.
- Si usas notificaciones por email: configuraciones SMTP en `.env`.

## Instalación

```bash
pnpm install
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con las variables SMTP necesarias:

```env
MAIL_SERVER=smtp.example.com
MAIL_PORT=465
MAIL_USER=usuario@example.com
MAIL_PASSWD=tu_contraseña
```

No necesitas crear `hosts.txt` manualmente; la aplicación lo hará en la primera ejecución si no existe.

## Formato de `hosts.txt`

- Una dirección por línea.
- Las líneas que comienzan con `#` se ignoran.
- Las líneas vacías se ignoran.

Ejemplo:

```txt
# Servidores de producción
192.168.1.10
example.com
```

## Uso

Iniciar en modo desarrollo:

```bash
pnpm run dev -- -e usuario@example.com
```

Sin notificaciones por email:

```bash
pnpm run dev
```

Compilar y ejecutar:

```bash
pnpm run build
pnpm run start
```

## Cómo funciona

1. Carga variables de entorno con `dotenv`.
2. Busca `hosts.txt` en la carpeta actual.
3. Si no existe, crea el archivo con un ejemplo.
4. Valida el email pasado por CLI si se usa `-e` o `--email`.
5. Lee y parsea los hosts válidos.
6. Entra en un bucle donde:
   - hace ping a cada host,
   - envía correos de alerta si es necesario,
   - escribe eventos en `hosts.log`,
   - espera 30 segundos.

## Estructura del proyecto

```
src/
  index.ts
  plugins/
    argsv.plugin.ts
  services/
    file.service.ts
    host.service.ts
    ping.service.ts
    mail.service.ts
    log.service.ts
  utils/
    regex.util.ts
    validators.util.ts
  models/
    host.model.ts
```

## Notas

- `hosts.log` acumula los eventos de host caído y recuperado.
- Si no se proporciona un email válido, no se envía ningún correo.
- El archivo `hosts.txt` se crea con un ejemplo de formato para ayudarte a empezar.
