<script setup>
import { ref } from 'vue'

const searchForm = ref({
  type: '',
  startDate: '',
  endDate: ''
})

const logData = ref([])

const handleSearch = () => {
  console.log('搜索日志', searchForm.value)
}
</script>

<template>
  <div class="log-container">
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="日志类型">
          <el-select v-model="searchForm.type" placeholder="请选择" clearable>
            <el-option label="操作日志" value="operation" />
            <el-option label="登录日志" value="login" />
            <el-option label="错误日志" value="error" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="searchForm.startDate"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <el-table :data="logData" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.type === 'error' ? 'danger' : 'info'">
              {{ row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="内容" />
        <el-table-column prop="operator" label="操作人" width="120" />
        <el-table-column prop="ip" label="IP地址" width="140" />
        <el-table-column prop="createTime" label="时间" width="180" />
      </el-table>
      <el-empty v-if="logData.length === 0" description="暂无日志数据" />
    </el-card>
  </div>
</template>

<style scoped>
.log-container {
  padding: 20px;
}

.search-card {
  margin-bottom: 20px;
}
</style>
