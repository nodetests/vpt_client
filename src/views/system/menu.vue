<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getMenuList, addMenuList, updateMenuList, deleteMenuList } from '@/api/system/menu'

const menuData = ref([])
const dialogVisible = ref(false)
const dialogTitle = ref('添加菜单')
const isEdit = ref(false)
const formRef = ref(null)

const initForm = () => ({
  id: null,
  name: '',
  path: '',
  icon: '',
  menuid: 0,
  sort: 0
})

const menuForm = ref(initForm())

const rules = {
  name: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
  path: [{ required: true, message: '请输入路由路径', trigger: 'blur' }]
}

// 将树形菜单扁平化为一级选项列表（仅取顶级菜单作为可选父级）
const parentMenuOptions = computed(() => {
  return menuData.value.map(item => ({
    id: item.id,
    name: item.name || item.title
  }))
})

const handleOnSearch = () => {
  getMenuList({}).then(res => {
    menuData.value = res.data
  })
}

const resetForm = () => {
  menuForm.value = initForm()
  nextTick(() => {
    formRef.value?.clearValidate()
  })
}

const handleAdd = () => {
  isEdit.value = false
  dialogTitle.value = '添加菜单'
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  dialogTitle.value = '编辑菜单'
  menuForm.value = {
    id: row.id,
    name: row.name || row.title,
    path: row.path,
    icon: row.icon || '',
    menuid: row.menuid || 0,
    sort: row.sort || 0,
    title: row.title || '',
  }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (!valid) return

    try {
      const data = { ...menuForm.value }

      // menuid 为空时传 0
      if (!data.menuid) {
        data.menuid = 0
      }
      data.title = data.name
      console.log(data,'data');
      
      if (isEdit.value) {
        await updateMenuList(data)
        ElMessage.success('编辑成功')
      } else {
        delete data.id
        await addMenuList(data)
        ElMessage.success('添加成功')
      }

      dialogVisible.value = false
      handleOnSearch()
    } catch (error) {
      console.error('提交失败', error)
    }
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm(`确定删除菜单「${row.name || row.title}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    deleteMenuList({id: row.id}).then(res => {
      if (res.code === 200) {
        ElMessage.success('删除成功')
        handleOnSearch()
      } else {
        ElMessage.error('删除失败')
      }
    })
  }).catch(() => {})
}

// 判断当前编辑菜单是否是某个选项的父级/自身，防止循环引用
const isDisabledOption = (optionId) => {
  if (!isEdit.value) return false
  return optionId === menuForm.value.id
}

onMounted(() => {
  handleOnSearch()
})
</script>

<template>
  <div class="menu-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>菜单管理</span>
          <div>
            <el-button type="primary" @click="handleOnSearch">查询</el-button>
            <el-button type="primary" @click="handleAdd">添加菜单</el-button>
          </div>
        </div>
      </template>
      <!-- default-expand-all -->
      <el-table :data="menuData" row-key="id"  style="width: 100%">
        <el-table-column prop="name" label="菜单名称">
          <template #default="{ row }">
            {{ row.name || row.title }}
          </template>
        </el-table-column>
        <el-table-column prop="path" label="路由路径" />
        <el-table-column prop="icon" label="图标" width="120" />
        <el-table-column prop="menuid" label="父级菜单ID" width="120">
          <template #default="{ row }">
            <span v-if="row.menuid">{{ row.menuid }}</span>
            <el-tag v-else type="info" size="small">顶级菜单</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-switch v-model="row.status" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180">
          <template #default="{ row }">
            <el-button size="small" type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-empty v-if="menuData.length === 0" description="暂无菜单数据" />
    </el-card>

    <!-- 添加/编辑菜单弹框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="550px" destroy-on-close>
      <el-form ref="formRef" :model="menuForm" :rules="rules" label-width="100px">
        <el-form-item label="父级菜单">
          <el-select
            v-model="menuForm.menuid"
            placeholder="无（作为顶级菜单）"
            clearable
            style="width: 100%"
          >
            <el-option
              v-for="item in parentMenuOptions"
              :key="item.id"
              :label="item.name"
              :value="item.id"
              :disabled="isDisabledOption(item.id)"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="菜单名称" prop="name">
          <el-input v-model="menuForm.name" placeholder="请输入菜单名称" />
        </el-form-item>
        <el-form-item label="路由路径" prop="path">
          <el-input v-model="menuForm.path" placeholder="请输入路由路径" />
        </el-form-item>
        <el-form-item label="图标">
          <el-input v-model="menuForm.icon" placeholder="请输入图标名称，如 House、Setting" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="menuForm.sort" :min="0" controls-position="right" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.menu-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
