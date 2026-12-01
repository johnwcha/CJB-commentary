import { cpSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Sites serves at the origin root; the app's sites mode uses Vite's root base.
cpSync(fileURLToPath(new URL('../app/dist/', import.meta.url)),
  fileURLToPath(new URL('../dist/', import.meta.url)), { recursive: true })
