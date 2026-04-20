import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import franken from "franken-ui/plugin-vite";
// import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		// tailwindcss(),
		react({
			babel: {
				plugins: [['babel-plugin-react-compiler']],
			},
		}),
		franken({
			preflight: true,
		}),
	],
	server: {
		proxy: {
			// All frontend fetch('/api/...') calls are forwarded to the backend
			'/api': {
				target: 'http://localhost:3000',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ''),
			},
		},
	},
})

