# Decisión 1: cómo se conecta el celular con la hoja

**Estado:** propuesta, falta probarla con la cuenta y el celular reales
**Fecha:** 22 de diciembre de 2026
**Deciden:** quien administra la hoja y Cristina

## Contexto

Cristina anota desde un solo celular, a veces sin señal. La hoja es de otra persona, que revisa el tablero. No hay presupuesto fijo ni alguien que mantenga un servidor. Perder o duplicar una anotación es lo más grave que puede pasar.

## Decisión

El celular guarda primero y envía después. Una página en GitHub Pages escribe en el propio celular y manda lo pendiente a un Apps Script que vive dentro de la hoja de Google.

## Opciones

| | Página + Apps Script | AppSheet | Google Forms | Base de datos propia |
|---|---|---|---|---|
| Costo | Gratis | De pago para un negocio | Gratis | Gratis o de pago |
| Sin internet | Sí | Sí, si se configura | No | Hay que construirlo |
| Corregir y cerrar el día | Sí | Sí | No | Sí |
| Diseño propio | Total | Limitado | Casi nada | Total |
| Mantenimiento | Bajo | Bajo | Muy bajo | Alto |

## Cómo evita errores

- **Nada se pierde:** se guarda en el celular antes de enviar, y se reintenta al volver la señal.
- **Nada se duplica:** cada anotación tiene un ID; la hoja actualiza esa fila en vez de crear otra.
- **Un dato dañado no detiene al resto:** la hoja lo rechaza y el celular pide corregirlo.
- **Código atrasado:** si la hoja tiene un código anterior, el celular lo avisa y no da nada por enviado.
- **Celular nuevo:** se recupera desde la hoja.

## Consecuencias

- El enlace lleva la clave: quien lo tenga puede leer y escribir. Por eso no va en el repositorio, y se puede cambiar borrando `CLAVE`.
- Está pensado para un celular a la vez. Si las ayudantes anotaran desde el suyo, habría que revisar esta decisión.
- Google puede cambiar los límites de Apps Script. Con el volumen de un salón no debería notarse.
