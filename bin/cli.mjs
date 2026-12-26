#!/usr/bin/env node
import { fileURLToPath } from 'node:url'

// Le cache de npx peut disparaître. Les installations doivent rester autonomes.
const args = process.argv.slice(2)
if (args.includes('--symlink')) {
  console.error('Utilisez le CLI skills avec une source permanente pour créer des liens symboliques.')
  process.exitCode = 1
} else {
  const source = fileURLToPath(new URL('../skills/', import.meta.url))
  const cli = 'skills/bin/cli.mjs'
  process.argv = [process.execPath, fileURLToPath(import.meta.resolve(cli)), 'add', source, '--copy', ...args]
  await import(cli)
}
