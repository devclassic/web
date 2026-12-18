/**
 * 后台路由
 * @param {import('fastify').FastifyInstance} app
 */
const admin = app => {
  // 路由 /users
  app.register(
    app => {
      // 测试路由
      app.get('/', (request, reply) => {
        return { success: true, message: '获取用户成功', data: [] }
      })
    },
    { prefix: '/users' },
  )
}

export default admin
