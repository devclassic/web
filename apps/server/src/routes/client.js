import db from '../db'

/**
 * 前端路由
 * @param {import('fastify').FastifyInstance} app
 */
const client = app => {
  // 路由 /users
  app.register(
    app => {
      // 测试获取全部用户
      app.get('/', async (request, reply) => {
        const users = await db.table('users').orderBy('id', 'desc')
        return { success: true, message: '获取用户成功', data: users }
      })

      // 测试添加一个用户
      app.get('/add', async (request, reply) => {
        await db.table('users').insert({ name: 'whr001', age: 35 })
        return { success: true, message: '添加用户成功' }
      })
    },
    { prefix: '/users' },
  )
}

export default client
