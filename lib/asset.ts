/** Address of a file in public/; next/link adds the base path by itself, files need it */
export const asset = (path: string) => `${process.env.BASE_PATH ?? ''}${path}`
