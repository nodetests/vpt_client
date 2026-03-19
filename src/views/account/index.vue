<script setup>
</script>

<template>
  <div class="account-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>账户管理</span>
          <el-button type="primary">添加账户</el-button>
        </div>
      </template>
      <el-table :data="[]" style="width: 100%">
        <el-table-column prop="id" label="账户ID" width="100" />
        <el-table-column prop="name" label="账户名称" width="180" />
        <el-table-column prop="platform" label="平台" width="120" />
        <el-table-column prop="balance" label="余额" width="120" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column label="操作">
          <template #default>
            <el-button size="small" type="primary">编辑</el-button>
            <el-button size="small" type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-empty v-if="true" description="暂无账户数据" />
    </el-card>
  </div>
</template>

<style scoped>
.account-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
