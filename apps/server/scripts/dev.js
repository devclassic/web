import { spawnSync } from 'cross-spawn'

spawnSync('tsx', ['watch', 'src/index.js'], { stdio: 'inherit' })
