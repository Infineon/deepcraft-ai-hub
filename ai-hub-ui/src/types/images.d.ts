//type decleration for different file formats to avoid ts module not found during imports of files.
declare module '*.jpg' {
  const value: string;
  export default value;
}

declare module '*.jpeg' {
  const value: string;
  export default value;
}

declare module '*.png' {
  const value: string;
  export default value;
}

declare module '*.webp' {
  const value: string;
  export default value;
}
declare module '*.svg' {
  const value: string;
  export default value;
}
