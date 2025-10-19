import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { Provider } from "react-redux";


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
