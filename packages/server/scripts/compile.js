import { spawnSync } from 'cross-spawn'
import fse from 'fs-extra'

fse.removeSync('dist')

spawnSync('tsx', ['scripts/build.js'], { stdio: 'inherit' })

spawnSync(
  'deno',
  [
    'compile',
    '-A',
    '--engine=quickjs',
    '--node-modules-dir=none',
    '--exclude-unused-npm',
    '-o=dist/server',
    'dist-src/index.js',
  ],
  { stdio: 'inherit' },
)

fse.copySync('.env.example', 'dist/.env')
