<script setup>
import { reactive } from 'vue'

const form = reactive({
  siteName: '广告管理系统',
  logo: '',
  copyright: '© 2026 广告管理系统',
  recordNumber: ''
})

const handleSave = () => {
  console.log('保存设置', form)
}
</script>

<template>
  <div class="basic-container">
    <el-card>
      <template #header>
        <span>基本设置</span>
      </template>
      <el-form :model="form" label-width="120px" style="max-width: 600px">
        <el-form-item label="网站名称">
          <el-input v-model="form.siteName" placeholder="请输入网站名称" />
        </el-form-item>
        <el-form-item label="网站Logo">
          <el-upload action="#" :auto-upload="false" :show-file-list="false">
            <el-button type="primary">上传Logo</el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="版权信息">
          <el-input v-model="form.copyright" placeholder="请输入版权信息" />
        </el-form-item>
        <el-form-item label="备案号">
          <el-input v-model="form.recordNumber" placeholder="请输入备案号" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存设置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped>
.basic-container {
  padding: 20px;
}
</style>
