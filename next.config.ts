/** @type {import('next').NextConfig} */

const nextConfig = {
    output: 'export',
    reactStrictMode: true,
    basePath: '/cats-n-dogs-telegramminiapp', // замените your-repo-name на имя вашего репозитория
    assetPrefix: '/cats-n-dogs-telegramminiapp/', // замените your-repo-name на имя вашего репозитория
    images: {
        unoptimized: true // GitHub Pages не поддерживает оптимизацию изображений Next.js
    }
}

export default nextConfig;
