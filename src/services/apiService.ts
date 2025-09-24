import { ImageResponse, ApiEndpoint } from '@/types/api';

const API_ENDPOINTS: Record<ApiEndpoint, string> = {
    dog: 'https://random.dog/woof.json',
    fox: 'https://randomfox.ca/floof/',
    cat: 'https://aws.random.cat/meow'
};

export class ApiService {
    static async getImage(endpoint: ApiEndpoint): Promise<ImageResponse> {
        try {
            const response = await fetch(API_ENDPOINTS[endpoint]);
            const data = await response.json();

            // Приводим разные форматы ответов к единому формату
            switch (endpoint) {
                case 'fox':
                    return { fileSizeBytes: 0, url: data.image };
                case 'cat':
                    return { fileSizeBytes: 0, url: data.file };
                default:
                    return data;
            }
        } catch (error) {
            throw new Error(`Failed to fetch image: ${error}`);
        }
    }
}