import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function collectHtmlInputs() {
  const inputs: Record<string, string> = {
    main: path.resolve(__dirname, 'index.html'),
  };
  const folders = ['scholar', 'member', 'ate-chair', 'secretary', 'president'];
  for (const folder of folders) {
    const dirPath = path.resolve(__dirname, folder);
    if (fs.existsSync(dirPath)) {
      for (const file of fs.readdirSync(dirPath)) {
        if (file.endsWith('.html')) {
          const key = `${folder}/${file.replace('.html', '')}`;
          inputs[key] = path.resolve(dirPath, file);
        }
      }
    }
  }
  return inputs;
}

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: collectHtmlInputs(),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
