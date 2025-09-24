import { apiClient } from './api';
import { DogImageResponse, CatImageResponse, FoxImageResponse, ApiType, ImageData } from '../types';

const API_ENDPOINTS = {
    dog: 'https://random.dog/woof.json',
    cat: 'https://api.thecatapi.com/v1/images/search',
    fox: 'https://randomfox.ca/floof/'
};

class ImageService {
    async fetchImage(apiType: ApiType): Promise<ImageData> {
        try {
            switch (apiType) {
                case 'dog':
                    const dogResponse = await apiClient.get<DogImageResponse>(API_ENDPOINTS.dog);
                    return { url: dogResponse.data.url, type: 'dog' };

                case 'cat':
                    const catResponse = await apiClient.get<CatImageResponse[]>(API_ENDPOINTS.cat);
                    return { url: catResponse.data[0].url, type: 'cat' };

                case 'fox':
                    const foxResponse = await apiClient.get<FoxImageResponse>(API_ENDPOINTS.fox);
                    return { url: foxResponse.data.image, type: 'fox' };

                default:
                    throw new Error(`Unknown API type: ${apiType}`);
            }
        } catch (error) {
            console.error(`Error fetching image from ${apiType}:`, error);
            throw new Error(`Failed to fetch image from ${apiType}`);
        }
    }

    isValidImageUrl(url: string): boolean {
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
        return imageExtensions.some(ext => url.toLowerCase().includes(ext));
    }
}

export const imageService = new ImageService();