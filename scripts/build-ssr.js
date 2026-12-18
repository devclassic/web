import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

fse.removeSync('dist')

spawnSync('pnpm', ['-F', 'server', 'compile'], { stdio: 'inherit' })

fse.copySync('packages/server/dist', 'dist/server')

const file = 'packages/ui/nuxt.config.ts'
const content = fse.readFileSync(file, 'utf-8')
fse.writeFileSync(file, content.replace(/ssr:\s*(true|false)/, 'ssr: true'))

spawnSync('pnpm', ['-F', 'ui', 'build'], { stdio: 'inherit' })

fse.copySync('packages/ui/.output', 'dist/ssr')
