import { defineConfig } from 'vite'

export default defineConfig({
  // Relative, so the same build works on the custom domain and under /Portfolio/ on github.io.
  base: './',
  build: {
    rolldownOptions: {
      onwarn(warning, defaultHandler) {
        const isLucideClientDirective =
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          warning.id?.includes('node_modules/lucide-react/')

        if (isLucideClientDirective) return
        defaultHandler(warning)
      },
    },
  },
})
