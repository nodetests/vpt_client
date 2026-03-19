<script setup>
</script>

<template>
  <div class="system-container">
    <el-card>
      <template #header>
        <span>系统设置</span>
      </template>
      <el-descriptions :column="1" border>
        <el-descriptions-item label="系统名称">广告管理系统</el-descriptions-item>
        <el-descriptions-item label="版本号">v1.0.0</el-descriptions-item>
        <el-descriptions-item label="服务器时间">2026-03-02 12:00:00</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<style scoped>
.system-container {
  padding: 20px;
}
</style>
