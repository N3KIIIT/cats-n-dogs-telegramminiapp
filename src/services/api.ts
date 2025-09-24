// src/services/api.ts
import axios from 'axios';
import { ImageResponse } from '../types';

// Функция для получения URL изображения с API
export const fetchImageUrl = async (apiUrl: string): Promise<string> => {
    try {
        // Если API возвращает JSON с полем url (например, cataas.com/cat/json)
        if (apiUrl.includes('cataas.com')) {
            const response = await axios.get<ImageResponse>(`${apiUrl}`, {
                headers: {
                    'Accept': 'application/json',
                },
            });
            return response.data.url;
        }
        // Для других API
        else {
            const response = await axios.get<ImageResponse>(apiUrl, {
                headers: {
                    'Accept': 'application/json',
                },
            });
            if (response.data.url) {
                return response.data.url;
            } else {
                throw new Error('Неизвестная структура ответа от API');
            }
        }
    } catch (error) {
        console.error('Ошибка при загрузке изображения:', error);
        throw error;
    }
};
