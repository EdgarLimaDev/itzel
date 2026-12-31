import {
	defineConfig,
} from 'vite';

import {
	reactRouter,
} from '@react-router/dev/vite';

// @ts-expect-error type error without @types/node package
import process from 'node:process';

const host = process.env.TAURI_DEV_HOST;

export default defineConfig(() =>
({
	plugins: [
		reactRouter(),
	],

	// Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
	//
	// 1. prevent Vite from obscuring rust errors
	clearScreen: false,
	// 2. tauri expects a fixed port, fail if that port is not available
	server: {
		port: 11500,
		strictPort: true,
		host: host || false,
		hmr: host ? {
			protocol: 'ws',
			host,
			port: 11501,
		} : undefined,
		watch: {
			// 3. tell Vite to ignore watching `src-tauri`
			ignored: [
				'**/src-tauri/**',
			],
		},
	},
}));
