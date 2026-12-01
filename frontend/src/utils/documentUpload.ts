export const DOCX_FILE_ACCEPT = ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export const isDocxFile = (file: File) => file.name.toLowerCase().endsWith(".docx");
