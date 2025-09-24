// src/types/index.ts
export interface ImageResponse {
    fileSizeBytes: number;
    url: string;
}

export type Tab = {
    id: string;
    label: string;
    apiUrl: string;
};
