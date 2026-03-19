<script setup>
</script>

<template>
  <div class="overview-container">
    <el-card>
      <template #header>
        <span>数据总览</span>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="总投放量">12,580</el-descriptions-item>
        <el-descriptions-item label="总消耗">¥156,890.00</el-descriptions-item>
        <el-descriptions-item label="平均点击率">2.35%</el-descriptions-item>
        <el-descriptions-item label="平均转化率">1.28%</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<style scoped>
.overview-container {
  padding: 20px;
}
</style>
