export interface ImageResponse {
    fileSizeBytes: number;
    url: string;
}

export type ApiEndpoint = 'dog' | 'fox' | 'cat';