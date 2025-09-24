"use client";

import { useState, useEffect } from 'react';
import { ImageDisplay } from '@/components/ImageDisplay';
import { Tabs } from '@/components/Tabs';
import { fetchImageUrl} from '@/services/api';
import { ImageResponse, Tab } from '@/types';

const tabs: Tab[] = [
    { id: 'dogs', label: 'Собаки', apiUrl: 'https://random.dog/woof.json' },
    { id: 'cats', label: 'Кошки', apiUrl: 'https://cataas.com/cat' },
];

export default function Home() {
    const [imageUrl, setImageUrl] = useState<string>('');
    const [activeTab, setActiveTab] = useState<string>('dogs');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleFetchImage = async () => {
        setIsLoading(true);
        try {
            const tab = tabs.find((t) => t.id === activeTab);
            if (!tab) return;
   
            const url = await fetchImageUrl(tab.apiUrl);
            setImageUrl(url);
            
        } catch (error) {
            console.error('Ошибка при загрузке изображения:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        handleFetchImage();
    }, [activeTab]);

    return (
        <div className="app">
            <ImageDisplay
                imageUrl={imageUrl}
                onClick={handleFetchImage}
                isLoading={isLoading}
            />
            <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
    );
}
