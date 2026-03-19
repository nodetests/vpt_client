<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { analyzeAdver } from '@/api/market/index.js'

const searchForm = reactive({
  productName: '复方木芙蓉涂鼻软膏',
  biddingType: 'ecpm',
  pricingType: '',
  analyzeDays: 3,
  returnNum: 3
})

const tableData = ref([])
const loading = ref(false)

const tableColumns = [
  { prop: 'materialName', label: '素材名', minWidth: 120 },
  { prop: 'videoUrl', label: '素材视频地址' },
  { prop: 'landingPageUrl', label: '落地页地址', minWidth: 200 },
  { prop: 'biddingType', label: '竞价方式' },
  { prop: 'pricingType', label: '出价方式' }
]

const dialogVisible = ref(false)
const dialogTitle = ref('')
const dialogContent = ref('')

const suggestionLabels = {
  general: '通用',
  guangDianTong: '广点通',
  juGuangTong: '巨量'
}

const showSuggestion = (row, key) => {
  const suggestions = row.optimizationSuggestions || {}
  dialogTitle.value = suggestionLabels[key] || key
  dialogContent.value = suggestions[key] ?? '暂无内容'
  dialogVisible.value = true
}

const handleQuery = async () => {
  loading.value = true
  try {
    const res = await analyzeAdver(searchForm)
    console.log(res,'res');
    
    const raw = res.data.result || []
    tableData.value = Array.isArray(raw) ? raw : []
  } catch (error) {
    ElMessage.error('查询失败')
    tableData.value = []
  } finally {
    loading.value = false
  }
}

</script>

<template>
  <div class="market-container">
    <el-card>
      <template #header>
        <div class="header-inner">
          <div class="card-header">
            <span>市场分析</span>
          </div>
          <el-form :model="searchForm" inline class="search-form">
          <el-form-item label="产品名称">
            <el-input
              v-model="searchForm.productName"
              placeholder="请输入产品名称"
              clearable
              style="width: 200px"
            />
          </el-form-item>
          <el-form-item label="竞价方式">
            <el-input
              v-model="searchForm.biddingType"
              placeholder="请输入竞价方式"
              clearable
              style="width: 160px"
            />
          </el-form-item>
          <el-form-item label="出价方式">
            <el-input
              v-model="searchForm.pricingType"
              placeholder="请输入出价方式"
              clearable
              style="width: 160px"
            />
          </el-form-item>
          <el-form-item label="分析天数">
            <el-input-number
              v-model="searchForm.analyzeDays"
              :min="1"
              :max="30"
              controls-position="right"
              style="width: 140px"
            />
          </el-form-item>
          <el-form-item label="返回条数">
            <el-input-number
              v-model="searchForm.returnNum"
              :min="1"
              :max="100"
              controls-position="right"
              style="width: 140px"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="loading" @click="handleQuery">查询</el-button>
          </el-form-item>
          </el-form>
        </div>
      </template>

      <el-table :data="tableData" border stripe style="width: 100%" v-loading="loading">
        <el-table-column
          v-for="col in tableColumns"
          :key="col.prop"
          :prop="col.prop"
          :label="col.label"
          :min-width="col.minWidth"
          :width="col.width"
          show-overflow-tooltip
        />
        <el-table-column label="建议优化方向" width="360" align="center">
          <template #default="{ row }">
            <el-button type="text" @click="showSuggestion(row, 'general')">通用</el-button>
            <el-button type="text" @click="showSuggestion(row, 'guangDianTong')">广点通</el-button>
            <el-button type="text" @click="showSuggestion(row, 'juGuangTong')">巨量</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-empty v-if="tableData.length === 0" description="暂无数据" />

      <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
        <div class="suggestion-content">{{ dialogContent }}</div>
        <template #footer>
          <el-button @click="dialogVisible = false">关闭</el-button>
        </template>
      </el-dialog>
    </el-card>
  </div>
</template>

<style scoped>
.market-container {
  padding: 20px;
}

.header-inner {
  width: 100%;
}

.card-header {
  margin-bottom: 16px;
  font-size: 16px;
  font-weight: 600;
}

.search-form {
  margin-bottom: 0;
}

.suggestion-content {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.6;
}
</style>
