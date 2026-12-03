/** Ruta pública de un asset de una sección: asset('apple.com-watch', 'assets/foto.png') */
export const asset = (folder: string, file: string) => encodeURI(`${import.meta.env.BASE_URL}assets/${folder}/${file}`)
