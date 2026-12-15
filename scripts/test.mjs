/**
 * Starts Vitest from the canonical spelling of the project path.
 *
 * On Windows the drive letter's case follows the terminal that started the
 * command (`e:\…` from cmd or Git Bash, `E:\…` from PowerShell). Vitest loads
 * its test runner from the path it was started with, but resolves
 * `import … from 'vitest'` in tests against the canonical path. Node treats
 * the two spellings as different modules, loads Vitest twice and every file
 * fails with "Vitest failed to find the current suite". Switching to the
 * canonical path first keeps both the same. Elsewhere this is a no-op.
 *
 * Usage: node scripts/test.mjs [vitest arguments]
 */
import { realpathSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const projectRoot = realpathSync.native(fileURLToPath(new URL('..', import.meta.url)))
process.chdir(projectRoot)

const cli = realpathSync.native(
  fileURLToPath(new URL('../node_modules/vitest/vitest.mjs', import.meta.url)),
)
process.argv[1] = cli

await import(pathToFileURL(cli).href)
