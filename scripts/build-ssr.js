import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

fse.removeSync('dist')

spawnSync('pnpm', ['-F', 'server', 'compile'], { stdio: 'inherit' })

fse.copySync('apps/server/dist', 'dist/server')

spawnSync('pnpm', ['-F', 'ui', 'build'], { stdio: 'inherit' })

fse.copySync('apps/ui/.output', 'dist/ssr')
