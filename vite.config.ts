import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          about: path.resolve(__dirname, 'about.html'),
          services: path.resolve(__dirname, 'services.html'),
          portfolio: path.resolve(__dirname, 'portfolio.html'),
          blog: path.resolve(__dirname, 'blog.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          privacy: path.resolve(__dirname, 'privacy-policy.html'),
          terms: path.resolve(__dirname, 'terms.html'),
          bakery: path.resolve(__dirname, 'projects/bakery-website.html'),
          restaurant: path.resolve(__dirname, 'projects/restaurant-website.html'),
          cafe: path.resolve(__dirname, 'projects/cafe-website.html'),
          ecommerce: path.resolve(__dirname, 'projects/ecommerce-website.html'),
          android: path.resolve(__dirname, 'projects/android-app.html'),
          guideBusinessWebsite: path.resolve(__dirname, 'blog/how-to-build-fast-business-website.html'),
          guideKotlinFirebase: path.resolve(__dirname, 'blog/kotlin-firebase-android-app-architecture.html'),
          guideNetlifyCicd: path.resolve(__dirname, 'blog/netlify-github-cicd-deployment-guide.html'),
          guideWhatsappOrdering: path.resolve(__dirname, 'blog/whatsapp-ordering-for-restaurants-and-bakeries.html'),
          guideTechnicalSeo: path.resolve(__dirname, 'blog/seo-checklist-for-small-business-websites.html'),
          guideEcommerceUx: path.resolve(__dirname, 'blog/ecommerce-ux-conversion-optimization.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
