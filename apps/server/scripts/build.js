import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

fse.removeSync('dist-src')

spawnSync('rolldown', ['-c'], { stdio: 'inherit' })
