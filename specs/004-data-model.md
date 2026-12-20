# 004 Modelo de datos

## Configuración del sitio

La configuración de sitio debe incluir:

- nombre visible
- descripción
- locale
- idioma
- items de navegación
- copy del hero
- roles objetivo

## Entidad de contenido de proyecto

Fuente esperada: `.mdx` local

Campos sugeridos de frontmatter:

- title
- summary
- published
- featured
- year
- role
- stack
- tags

## Entidad de contenido de experiencia

Fuente esperada: `.mdx` local

Campos sugeridos de frontmatter:

- title
- summary
- company
- period
- focus
- published

## Contacto

Los canales de contacto se definen en `src/content/site/profile-content.ts` como enlaces directos de correo, LinkedIn y GitHub. No hay formulario, persistencia de contactos, backend propio ni variables de entorno de Supabase requeridas.

## No objetivos

- no hay diseño relacional de base de datos para v1
- no hay esquema de CMS
- no hay modelo de auth
