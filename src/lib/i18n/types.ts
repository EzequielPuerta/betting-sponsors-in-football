/** Un mensaje es un texto con `{param}` o una funcion (para plurales y frases armadas). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Message = string | ((p: any) => string);

/** Rotulos del encabezado de un .md, en grupos anidados */
export type Labels = { [key: string]: Labels | string };
