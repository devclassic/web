import 'dotenv/config'
import fastify from 'fastify'
import cors from '@fastify/cors'
import serve from '@fastify/static'
import { join } from 'path'
import routes from './routes'
import db from './db'

const app = fastify()

app.register(cors)
app.register(serve, { root: join(process.cwd(), 'public') })
app.register(routes, { prefix: '/api' })

app.addHook('onClose', async () => {
  await db.destroy()
})

const host = process.env.HOST ?? '0.0.0.0'
const port = process.env.PORT ?? 3000

app.listen({ host, port }, (err, addr) => {
  if (err) {
    throw err
  }
  console.log(`server on ${addr}`)
})
