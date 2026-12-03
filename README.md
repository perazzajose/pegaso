# ONG Pegaso Chuy · sitio de adopciones

Sitio donado por [ConectaTuMundo](https://conectatumundo.net) a la ONG Pegaso Chuy.

- **Sitio público** (`index.html`): animales en adopción, solicitud de adopción, cómo ayudar, finales felices.
- **Panel de voluntarios** (`admin.html`): cargar animales con foto desde el celular, cambiar estados, ver solicitudes y ofrecimientos.
- **Backend**: Supabase, proyecto `conectatumundo` (Postgres + Storage + Auth). Esquema y políticas en `supabase-schema.sql`.
  Tablas: `animales`, `solicitudes_adopcion`, `ofrecimientos`, `voluntarios`, `veterinarias`; bucket `fotos`.
- **Configuración**: todo lo propio de la ONG está en `config.js`.

## Dos modos (`modo` en `config.js`)
- **`ong`** (actual): sitio propio de Pegaso. Formulario de adopción, solicitudes en el panel, donaciones, tránsito y voluntariado.
- **`vitrina`**: si Pegaso no lo quiere, el sitio queda como vitrina particular. Cada animal se carga en el panel con el **link de la publicación**, **quién lo publicó** y un **WhatsApp** opcional; el botón de adoptar lleva ahí. Se ocultan donar, ayudar, solicitudes y ofrecimientos. Para activarlo, usar el bloque comentado al final de `config.js` En vitrina no se muestra el logo de Pegaso (`logo: ""`); además hay que cambiar el `<title>`, el favicon y el `og:image` de `index.html` y `admin.html`, que hoy son de Pegaso.

En modo `ong` el link de publicación también se puede cargar y aparece como "Ver publicación original".

Los animales sin nombre se muestran por especie, sexo y tamaño ("Perra mediana") con su número (N.º).

## Dar de alta un voluntario
1. Supabase → Authentication → Users → *Add user* (email + contraseña, marcar "Auto confirm").
2. SQL Editor:
   ```sql
   insert into public.voluntarios (user_id, nombre)
   select id, 'Nombre' from auth.users where email = 'voluntario@ejemplo.com';
   ```

## Mantenimiento
`.github/workflows/keep-alive.yml` consulta la base cada 2 días para que el plan gratis no se pause (con 3 reintentos, y sin que GitHub lo desactive por falta de commits).
