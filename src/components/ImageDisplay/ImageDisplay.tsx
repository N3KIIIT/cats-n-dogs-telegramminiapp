import React from 'react';
import LoadingSpinner from "@/components/Loading/Loading";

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
                <LoadingSpinner/>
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
