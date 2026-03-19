<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getTrendList, addTrend, updateTrend, deleteTrend } from '@/api/market/trend/index.js'

const searchForm = reactive({
  start_time: '',
  end_time: ''
})

const pagination = reactive({
  page: 1,
  page_size: 10,
  total: 0
})

const tableData = ref([])
const loading = ref(false)

const dialogVisible = ref(false)
const dialogTitle = ref('新增')
const isEdit = ref(false)
const formRef = ref(null)
const form = reactive({
  id: null,
  create_time: '',
  category: '',
  trend: '',
  rate: ''
})

const rules = {
  create_time: [{ required: true, message: '请选择日期', trigger: 'change' }],
  category: [{ required: true, message: '请输入分类', trigger: 'blur' }]
}

const normalizeList = (res) => {
  const raw =
    res?.result ??
    res?.data?.list ??
    res?.data?.records ??
    res?.list ??
    res?.data
  return Array.isArray(raw) ? raw : []
}

const normalizeTotal = (res) => {
  return (
    Number(
      res?.total ??
        res?.data?.total ??
        res?.data?.count ??
        res?.data?.pageTotal
    ) || 0
  )
}

const fetchList = async () => {
  loading.value = true
  try {
    let json = {
      page: pagination.page,
      page_size: pagination.page_size,
      start_time: searchForm.start_time || '',
      end_time: searchForm.end_time || ''
    }
    console.log(json,'json');
    
    const res = await getTrendList(json)
    tableData.value = normalizeList(res)
    pagination.total = normalizeTotal(res) || tableData.value.length
  } catch (e) {
    ElMessage.error('查询失败')
    tableData.value = []
    pagination.total = 0
  } finally {
    loading.value = false
  }
}

const handleQuery = () => {
  pagination.page = 1
  fetchList()
}

const handleSizeChange = (size) => {
  pagination.page_size = size
  pagination.page = 1
  fetchList()
}

const handleCurrentChange = (page) => {
  pagination.page = page
  fetchList()
}

const resetForm = () => {
  form.id = null
  form.create_time = ''
  form.category = ''
  form.trend = ''
  form.rate = ''
}

const handleAdd = () => {
  isEdit.value = false
  dialogTitle.value = '新增'
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  dialogTitle.value = '修改'
  form.id = row.id
  form.create_time = row.create_time ?? ''
  form.category = row.category ?? ''
  form.trend = row.trend != null ? String(row.trend) : ''
  form.rate = row.rate != null ? String(row.rate) : ''
  dialogVisible.value = true
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定删除该条记录吗？', '提示', {
    type: 'warning'
  })
    .then(async () => {
      await deleteTrend({ id: row.id })
      ElMessage.success('删除成功')
      fetchList()
    })
    .catch(() => {})
}

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    try {
      const payload = {
        create_time: form.create_time,
        category: form.category,
        trend: form.trend,
        rate: form.rate
      }
      if (isEdit.value) {
        payload.id = form.id
        await updateTrend(payload)
        ElMessage.success('修改成功')
      } else {
        await addTrend(payload)
        ElMessage.success('新增成功')
      }
      dialogVisible.value = false
      fetchList()
    } catch (e) {
      console.error(e)
    }
  })
}

onMounted(() => {
  fetchList()
})
</script>

<template>
  <div class="trend-container">
    <el-card>
      <template #header>
        <div class="header-inner">
          <div class="card-header">
            <span>市场趋势</span>
            <el-button type="primary" @click="handleAdd">新增</el-button>
          </div>
          <el-form :model="searchForm" inline class="search-form">
            <el-form-item label="开始时间">
              <el-date-picker
                v-model="searchForm.start_time"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="开始时间"
                clearable
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item label="结束时间">
              <el-date-picker
                v-model="searchForm.end_time"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="结束时间"
                clearable
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :loading="loading" @click="handleQuery">查询</el-button>
            </el-form-item>
          </el-form>
        </div>
      </template>

      <el-table :data="tableData" border stripe style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="create_time" label="日期" min-width="160" show-overflow-tooltip />
        <el-table-column prop="category" label="分类" width="140" show-overflow-tooltip />
        <el-table-column prop="trend" label="趋势指数" min-width="120" show-overflow-tooltip />
        <el-table-column prop="rate" label="变化率" width="120" show-overflow-tooltip />
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">修改</el-button>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.page_size"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>

      <el-empty v-if="!loading && tableData.length === 0" description="暂无趋势数据" />
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="520px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="日期" prop="create_time">
          <el-date-picker
            v-model="form.create_time"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="请选择日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-input v-model="form.category" placeholder="请输入分类" />
        </el-form-item>
        <el-form-item label="趋势指数">
          <el-input v-model="form.trend" placeholder="趋势指数" />
        </el-form-item>
        <el-form-item label="变化率">
          <el-input v-model="form.rate" placeholder="变化率" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.trend-container {
  padding: 20px;
}

.header-inner {
  width: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: 600;
}

.search-form {
  margin-bottom: 0;
}

.pagination-wrap {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
