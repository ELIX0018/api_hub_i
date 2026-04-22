<template>
  <el-config-provider :locale="zhCn">
    <el-container class="app-container">
      <el-header class="header">
        <div class="header-content">
          <div class="logo">
            <el-icon size="30"><Connection /></el-icon>
            <span class="logo-text">API Gateway</span>
          </div>
          <el-menu
            :default-active="activeMenu"
            class="header-menu"
            mode="horizontal"
            background-color="transparent"
            text-color="#fff"
            active-text-color="#409EFF"
            router
          >
            <el-menu-item index="/">
              <el-icon><Setting /></el-icon>
              <span>配置管理</span>
            </el-menu-item>
            <el-menu-item index="/test">
              <el-icon><Cpu /></el-icon>
              <span>API测试</span>
            </el-menu-item>
          </el-menu>
        </div>
      </el-header>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-config-provider>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

const route = useRoute()
const activeMenu = ref('/')

watch(() => route.path, (path) => {
  activeMenu.value = path
}, { immediate: true })
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f5f7fa;
}

#app {
  min-height: 100vh;
}
</style>

<style scoped>
.app-container {
  min-height: 100vh;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0 40px;
  height: 64px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.logo {
  display: flex;
  align-items: center;
  color: white;
  gap: 12px;
}

.logo-text {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 1px;
}

.header-menu {
  border-bottom: none;
}

.header-menu .el-menu-item {
  height: 64px;
  line-height: 64px;
  font-size: 15px;
}

.main-content {
  padding: 30px 40px;
  background-color: #f5f7fa;
}
</style>
