/** @type {import('next').NextConfig} */
module.exports = {
    reactStrictMode: true,
    turbopack: {
        resolveAlias: {
            '~': './src',
        },
    },
};
