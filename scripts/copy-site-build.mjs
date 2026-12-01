import { cpSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// Sites serves at the origin root; the app's sites mode uses Vite's root base.
const project = fileURLToPath(new URL('../', import.meta.url))
const destination = path.resolve(project, 'dist')
if (path.dirname(destination) !== path.resolve(project) || path.basename(destination) !== 'dist') {
  throw new Error('Refusing to replace a directory outside the Site build output')
}
// Clear only this verified generated output, so old assets do not ship again.
rmSync(destination, { recursive: true, force: true })
cpSync(fileURLToPath(new URL('../app/dist/', import.meta.url)), destination, { recursive: true })
