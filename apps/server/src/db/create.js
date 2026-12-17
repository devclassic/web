/**
 * 创建表结构和填充初始数据
 * @param {import('knex').Knex} db
 */
const create = async db => {
  if (await db.schema.hasTable('init')) {
    return
  }

  await db.schema.createTable('init', table => {
    table.string('log')
  })

  await db.table('init').insert({ log: '初始化完成' })

  // 测试用户表
  await db.schema.createTable('users', table => {
    table.increments('id', { primaryKey: true })
    table.string('name')
    table.integer('age')
  })
}

export default create
