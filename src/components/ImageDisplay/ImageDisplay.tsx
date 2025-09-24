import React from 'react';

interface ImageDisplayProps {
    imageUrl: string;
    onClick: () => void;
    isLoading: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({
                                                              imageUrl,
                                                              onClick,
                                                              isLoading,
                                                          }) => {
    return (
        <div className="image-container" 
             onClick={onClick}>
            {isLoading ? (
                <div className="loader">Загрузка...</div>
            ) : (
                imageUrl && (
                    <img
                        src={imageUrl}
                        alt="Fetched content"
                        className="fullscreen-image"
                    />
                )
            )}
        </div>
    );
};
