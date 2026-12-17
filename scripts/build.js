import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

fse.removeSync('dist')

spawnSync('pnpm', ['-F', 'server', 'compile'], { stdio: 'inherit' })

fse.copySync('apps/server/dist', 'dist')

spawnSync('pnpm', ['-F', 'ui', 'g'], { stdio: 'inherit' })

fse.copySync('apps/ui/.output/public', 'dist/public')
