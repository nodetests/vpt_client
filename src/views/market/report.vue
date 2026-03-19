<script setup>
</script>

<template>
  <div class="report-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>分析报告</span>
          <el-button type="primary" size="small">生成报告</el-button>
        </div>
      </template>
      <el-empty description="暂无分析报告" />
    </el-card>
  </div>
</template>

<style scoped>
.report-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
