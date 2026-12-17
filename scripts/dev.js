import { spawn } from 'cross-spawn'

spawn('pnpm', ['-F', 'server', 'dev'])

spawn('pnpm', ['-F', 'ui', 'dev', '-o'])
