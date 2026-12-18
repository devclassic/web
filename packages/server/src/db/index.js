import knex from 'knex'
import client from 'knex-node-sqlite'
import { join } from 'path'
import fse from 'fs-extra'
import create from './create'

const dir = join(process.cwd(), 'data')

await fse.mkdirs(dir)

const db = knex({
  client,
  connection: {
    filename: join(dir, 'data.db'),
  },
})

await create(db)

export default db
