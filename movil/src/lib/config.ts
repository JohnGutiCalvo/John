/**
 * Dirección del servidor de DolarShop. La app lee los anuncios de la misma API
 * que usa la web. Para probar contra otro servidor, definí EXPO_PUBLIC_API_URL.
 */
export const SITIO = process.env.EXPO_PUBLIC_API_URL ?? 'https://dolarshop.com.ar';
