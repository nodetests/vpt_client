<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  platform: '',
  appId: '',
  appSecret: '',
  remark: ''
})

const platformOptions = [
  { label: '微信', value: 'wechat' },
  { label: '抖音', value: 'douyin' },
  { label: '快手', value: 'kuaishou' },
  { label: '百度', value: 'baidu' },
  { label: '头条', value: 'toutiao' }
]

const handleSubmit = () => {
  console.log('提交表单', form)
}

const handleReset = () => {
  form.name = ''
  form.platform = ''
  form.appId = ''
  form.appSecret = ''
  form.remark = ''
}
</script>

<template>
  <div class="add-container">
    <el-card>
      <template #header>
        <span>添加账户</span>
      </template>
      <el-form :model="form" label-width="100px" style="max-width: 500px">
        <el-form-item label="账户名称" required>
          <el-input v-model="form.name" placeholder="请输入账户名称" />
        </el-form-item>
        <el-form-item label="投放平台" required>
          <el-select v-model="form.platform" placeholder="请选择平台" style="width: 100%">
            <el-option
              v-for="item in platformOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="App ID">
          <el-input v-model="form.appId" placeholder="请输入App ID" />
        </el-form-item>
        <el-form-item label="App Secret">
          <el-input v-model="form.appSecret" type="password" placeholder="请输入App Secret" show-password />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped>
.add-container {
  padding: 20px;
}
</style>
