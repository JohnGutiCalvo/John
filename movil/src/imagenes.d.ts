// Metro convierte cada imagen importada en un identificador numérico de recurso.
declare module '*.png' {
  const recurso: number;
  export default recurso;
}
