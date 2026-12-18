import client from './client'
import admin from './admin'

/**
 * 路由汇总
 * @param {import('fastify').FastifyInstance} app
 */
const routes = app => {
  app.register(client, { prefix: '/client' })
  app.register(admin, { prefix: '/admin' })
}

export default routes
