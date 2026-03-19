<script setup>
</script>

<template>
  <div class="home-container">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="今日广告投放" :value="1289" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="活跃账户数" :value="156" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="今日消耗(元)" :value="28653.5" :precision="2" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic title="转化率" :value="3.68" suffix="%" />
        </el-card>
      </el-col>
    </el-row>

    <el-card class="mt-20">
      <template #header>
        <span>数据概览</span>
      </template>
      <el-empty description="暂无数据" />
    </el-card>
  </div>
</template>

<style scoped>
.home-container {
  padding: 20px;
}

.mt-20 {
  margin-top: 20px;
}
</style>
