<template>
  <h1>Hello World</h1>
  <div>
    <button @click="add()">测试添加</button>
  </div>
  <div class="list">
    <div v-for="item in state.users">
      <div>
        <span>编号:{{ item.id }}</span>
        <span>姓名:{{ item.name }}</span>
        <span>年龄:{{ item.age }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
  const http = useAxios()

  const state = reactive({
    users: [],
  })

  const loadList = async () => {
    const res = await http.get('/api/client/users')
    state.users = res.data.data
  }

  await loadList()

  const add = async () => {
    const res = await http.get('/api/client/users/add')
    await loadList()
  }
</script>

<style scoped>
  .list {
    margin-top: 10px;
    span {
      margin-left: 10px;
      &:first-child {
        margin-left: 0;
      }
    }
  }
</style>
