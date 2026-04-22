<template>
  <div class="monitor-page">
    <el-row :gutter="24" class="monitor-row">
      <el-col :span="7" class="left-panel">
        <el-card class="config-card" shadow="hover">
          <template #header>
            <div class="panel-header">
              <el-icon size="18"><Link /></el-icon>
              <span>中转API链接</span>
              <el-badge :value="configs.length" class="item" />
            </div>
          </template>
          <div class="config-list">
            <el-empty v-if="configs.length === 0" description="暂无配置" :image-size="60" />
            <div
              v-else
              v-for="config in configs"
              :key="config.id"
              class="config-item"
              :class="{ active: selectedConfig?.id === config.id }"
              @click="selectConfig(config)"
            >
              <div class="config-header">
                <el-tag :type="getProviderTagType(config.provider)" size="small">
                  {{ getProviderName(config.provider) }}
                </el-tag>
                <span class="config-time">{{ formatTime(config.created_at) }}</span>
              </div>
              <div class="config-url" :title="config.base_url">
                <el-icon><Link /></el-icon>
                <span>{{ truncateUrl(config.base_url) }}</span>
              </div>
              <div class="config-id" :title="config.id">
                ID: {{ config.id }}
              </div>
            </div>
          </div>
        </el-card>

        <el-card class="source-card" shadow="hover">
          <template #header>
            <div class="panel-header">
              <el-icon size="18"><Document /></el-icon>
              <span>API源链接</span>
              <el-badge :value="savedSources.length" class="item" />
            </div>
          </template>
          <div class="source-list">
            <el-empty v-if="savedSources.length === 0" description="暂无保存的源链接" :image-size="60" />
            <div
              v-else
              v-for="source in savedSources"
              :key="source.id"
              class="source-item"
              :class="{ active: selectedSource?.id === source.id }"
              @click="selectSource(source)"
            >
              <div class="source-header">
                <el-tag type="info" size="small">已保存</el-tag>
                <span class="source-time">{{ formatTime(source.createdAt) }}</span>
              </div>
              <div class="source-url" :title="source.originalBaseUrl">
                <el-icon><Location /></el-icon>
                <span>{{ truncateUrl(source.originalBaseUrl) }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="17" class="right-panel">
        <el-card class="detail-card" shadow="hover">
          <template #header>
            <div class="detail-header">
              <template v-if="selectedConfig">
                <el-icon size="18" color="#409EFF"><InfoFilled /></el-icon>
                <span>{{ getProviderName(selectedConfig.provider) }} 配置详情</span>
              </template>
              <template v-else-if="selectedSource">
                <el-icon size="18" color="#67C23A"><Document /></el-icon>
                <span>源链接详情</span>
              </template>
              <template v-else>
                <el-icon size="18"><Select /></el-icon>
                <span>请选择一个链接查看详情</span>
              </template>
            </div>
          </template>

          <div v-if="!selectedConfig && !selectedSource" class="empty-detail">
            <el-empty description="请从左侧选择一个链接查看详情" :image-size="120" />
          </div>

          <div v-else class="detail-content">
            <el-tabs v-model="activeTab" class="detail-tabs">
              <el-tab-pane label="基本信息" name="basic">
                <div class="basic-info">
                  <el-descriptions :column="1" border size="small">
                    <template v-if="selectedConfig">
                      <el-descriptions-item label="配置ID">
                        <el-tag type="primary">{{ selectedConfig.id }}</el-tag>
                      </el-descriptions-item>
                      <el-descriptions-item label="模型供应商">
                        <el-tag :type="getProviderTagType(selectedConfig.provider)">
                          {{ getProviderName(selectedConfig.provider) }}
                        </el-tag>
                      </el-descriptions-item>
                      <el-descriptions-item label="API地址">
                        <div class="url-display">
                          <el-input :model-value="selectedConfig.base_url" readonly size="small" />
                          <el-button type="primary" link @click="copyToClipboard(selectedConfig.base_url)">
                            复制
                          </el-button>
                        </div>
                      </el-descriptions-item>
                      <el-descriptions-item label="中转密钥">
                        <div class="url-display">
                          <el-input 
                            :model-value="selectedConfig.proxy_key" 
                            type="password" 
                            show-password
                            readonly 
                            size="small" 
                          />
                          <el-button type="primary" link @click="copyToClipboard(selectedConfig.proxy_key)">
                            复制
                          </el-button>
                        </div>
                      </el-descriptions-item>
                      <el-descriptions-item label="中转地址">
                        <div class="url-display">
                          <el-input :model-value="getFullProxyUrl(selectedConfig)" readonly size="small" />
                          <el-button type="primary" link @click="copyToClipboard(getFullProxyUrl(selectedConfig))">
                            复制
                          </el-button>
                        </div>
                      </el-descriptions-item>
                      <el-descriptions-item label="创建时间">
                        <el-tag type="info">{{ formatDateTime(selectedConfig.created_at) }}</el-tag>
                      </el-descriptions-item>
                    </template>
                    <template v-else-if="selectedSource">
                      <el-descriptions-item label="配置ID">
                        <el-tag type="primary">{{ selectedSource.id }}</el-tag>
                      </el-descriptions-item>
                      <el-descriptions-item label="源API地址">
                        <div class="url-display">
                          <el-input :model-value="selectedSource.originalBaseUrl" readonly size="small" />
                          <el-button type="primary" link @click="copyToClipboard(selectedSource.originalBaseUrl)">
                            复制
                          </el-button>
                        </div>
                      </el-descriptions-item>
                      <el-descriptions-item label="中转地址">
                        <div class="url-display">
                          <el-input :model-value="selectedSource.fullUrl" readonly size="small" />
                          <el-button type="primary" link @click="copyToClipboard(selectedSource.fullUrl)">
                            复制
                          </el-button>
                        </div>
                      </el-descriptions-item>
                      <el-descriptions-item label="保存时间">
                        <el-tag type="info">{{ formatDateTime(selectedSource.createdAt) }}</el-tag>
                      </el-descriptions-item>
                    </template>
                  </el-descriptions>
                </div>
              </el-tab-pane>

              <el-tab-pane label="链接历史" name="history">
                <div class="history-info">
                  <div v-if="loadingLogs" class="loading-history">
                    <el-icon class="is-loading" size="24"><Loading /></el-icon>
                    <span>加载历史记录中...</span>
                  </div>
                  <el-empty v-else-if="logs.length === 0" description="暂无请求记录" :image-size="80" />
                  <div v-else class="log-list">
                    <div
                      v-for="log in logs"
                      :key="log.id"
                      class="log-item"
                      @click="showLogDetail(log)"
                    >
                      <div class="log-header">
                        <div class="log-left">
                          <el-tag :type="log.status === '200' ? 'success' : 'danger'" size="small">
                            {{ log.method }}
                          </el-tag>
                          <span class="log-path">{{ truncatePath(log.path) }}</span>
                        </div>
                        <div class="log-right">
                          <el-tag :type="log.status === '200' ? 'success' : 'danger'" size="small">
                            {{ log.status }}
                          </el-tag>
                          <span class="log-time">{{ formatTime(log.created_at) }}</span>
                        </div>
                      </div>
                      <div v-if="log.messages && log.messages.length > 0" class="log-preview">
                        <div v-for="(msg, idx) in log.messages.slice(-2)" :key="idx" class="message-preview">
                          <el-tag :type="msg.role === 'user' ? 'primary' : 'success'" size="small">
                            {{ msg.role === 'user' ? '用户' : '助手' }}
                          </el-tag>
                          <span class="message-content">{{ truncateMessage(msg.content, 80) }}</span>
                        </div>
                        <div v-if="log.assistant_content" class="assistant-preview">
                          <el-tag type="success" size="small">助手回复</el-tag>
                          <span class="message-content">{{ truncateMessage(log.assistant_content, 100) }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog
      v-model="logDetailVisible"
      title="请求详情"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-descriptions :column="1" border v-if="selectedLog">
        <el-descriptions-item label="请求ID">
          {{ selectedLog.id }}
        </el-descriptions-item>
        <el-descriptions-item label="请求方法">
          <el-tag>{{ selectedLog.method }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="请求路径">
          {{ selectedLog.path }}
        </el-descriptions-item>
        <el-descriptions-item label="响应状态">
          <el-tag :type="selectedLog.status === '200' ? 'success' : 'danger'">
            {{ selectedLog.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="请求时间">
          {{ formatDateTime(selectedLog.created_at) }}
        </el-descriptions-item>
      </el-descriptions>

      <el-divider content-position="left">对话内容</el-divider>
      
      <div v-if="selectedLog?.messages?.length > 0" class="dialog-messages">
        <div
          v-for="(msg, idx) in selectedLog.messages"
          :key="idx"
          class="dialog-message"
          :class="msg.role"
        >
          <div class="msg-role">
            <el-tag :type="msg.role === 'user' ? 'primary' : 'success'" size="small">
              {{ msg.role === 'user' ? '用户' : '助手' }}
            </el-tag>
          </div>
          <div class="msg-content">{{ msg.content }}</div>
        </div>
        <div v-if="selectedLog.assistant_content" class="dialog-message assistant">
          <div class="msg-role">
            <el-tag type="success" size="small">助手回复</el-tag>
          </div>
          <div class="msg-content">{{ selectedLog.assistant_content }}</div>
        </div>
      </div>
      <el-empty v-else description="无对话内容" :image-size="60" />
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { getAllConfigs, getConfigLogs } from '../api'

const configs = ref([])
const savedSources = ref([])
const selectedConfig = ref(null)
const selectedSource = ref(null)
const logs = ref([])
const loadingLogs = ref(false)
const activeTab = ref('basic')
const logDetailVisible = ref(false)
const selectedLog = ref(null)

const PROVIDER_NAMES = {
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  zhipu: '智谱AI',
  deepseek: 'DeepSeek',
  qwen: '阿里千问',
  custom: '自定义'
}

const PROVIDER_TYPES = {
  openai: 'primary',
  anthropic: 'success',
  zhipu: 'warning',
  deepseek: 'danger',
  qwen: 'info',
  custom: ''
}

const getProviderName = (provider) => {
  return PROVIDER_NAMES[provider] || provider
}

const getProviderTagType = (provider) => {
  return PROVIDER_TYPES[provider] || ''
}

const formatTime = (timeStr) => {
  if (!timeStr) return ''
  const date = new Date(timeStr)
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

const formatDateTime = (timeStr) => {
  if (!timeStr) return ''
  const date = new Date(timeStr)
  return date.toLocaleString('zh-CN')
}

const truncateUrl = (url) => {
  if (!url) return ''
  if (url.length > 40) {
    return url.substring(0, 40) + '...'
  }
  return url
}

const truncatePath = (path) => {
  if (!path) return ''
  if (path.length > 30) {
    return '...' + path.substring(path.length - 30)
  }
  return path
}

const truncateMessage = (msg, maxLen = 80) => {
  if (!msg) return ''
  if (msg.length > maxLen) {
    return msg.substring(0, maxLen) + '...'
  }
  return msg
}

const getFullProxyUrl = (config) => {
  if (!config) return ''
  const baseUrl = window.location.origin
  return `${baseUrl}/proxy/${config.id}/v1`
}

const loadSavedSources = () => {
  const configs = JSON.parse(localStorage.getItem('apiConfigs') || '[]')
  savedSources.value = configs
}

const loadConfigs = async () => {
  try {
    const response = await getAllConfigs()
    configs.value = response.data
  } catch (error) {
    console.error('加载配置列表失败:', error)
  }
}

const loadLogs = async (configId) => {
  if (!configId) return
  loadingLogs.value = true
  try {
    const response = await getConfigLogs(configId, 50)
    logs.value = response.data
  } catch (error) {
    console.error('加载日志失败:', error)
    logs.value = []
  } finally {
    loadingLogs.value = false
  }
}

const selectConfig = (config) => {
  selectedConfig.value = config
  selectedSource.value = null
  loadLogs(config.id)
  activeTab.value = 'basic'
}

const selectSource = (source) => {
  selectedSource.value = source
  selectedConfig.value = null
  logs.value = []
  activeTab.value = 'basic'
  
  const matchingConfig = configs.value.find(c => c.id === source.id)
  if (matchingConfig) {
    loadLogs(matchingConfig.id)
  }
}

const showLogDetail = (log) => {
  selectedLog.value = log
  logDetailVisible.value = true
}

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    ElMessage.success('已复制到剪贴板')
  } catch (error) {
    ElMessage.error('复制失败，请手动复制')
  }
}

onMounted(() => {
  loadConfigs()
  loadSavedSources()
})
</script>

<style scoped>
.monitor-page {
  height: calc(100vh - 124px);
}

.monitor-row {
  height: 100%;
}

.left-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.config-card,
.source-card {
  border-radius: 12px;
  display: flex;
  flex-direction: column;
}

.config-card {
  flex: 0 0 55%;
}

.source-card {
  flex: 1;
}

:deep(.el-card__body) {
  flex: 1;
  overflow: hidden;
  padding: 16px;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
}

.panel-header .item {
  margin-left: auto;
}

.config-list,
.source-list {
  height: 100%;
  overflow-y: auto;
}

.config-item,
.source-item {
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid #EBEEF5;
  margin-bottom: 8px;
}

.config-item:hover,
.source-item:hover {
  border-color: #409EFF;
  background: #ECF5FF;
}

.config-item.active,
.source-item.active {
  border-color: #409EFF;
  background: #ECF5FF;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.config-header,
.source-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.config-time,
.source-time {
  font-size: 12px;
  color: #909399;
}

.config-url,
.source-url {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #606266;
  margin-bottom: 4px;
}

.config-id {
  font-size: 12px;
  color: #909399;
  font-family: 'Consolas', monospace;
}

.right-panel {
  height: 100%;
}

.detail-card {
  height: 100%;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
}

.empty-detail {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-content {
  height: 100%;
  overflow: hidden;
}

.detail-tabs {
  height: 100%;
}

:deep(.el-tabs__content) {
  height: calc(100% - 40px);
  overflow-y: auto;
}

.basic-info,
.history-info {
  padding: 10px 0;
}

.url-display {
  display: flex;
  align-items: center;
  gap: 8px;
}

.url-display .el-input {
  flex: 1;
}

.loading-history {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  gap: 12px;
  color: #909399;
}

.log-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.log-item {
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #EBEEF5;
  cursor: pointer;
  transition: all 0.2s;
}

.log-item:hover {
  border-color: #C0C4CC;
  background: #FAFAFA;
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.log-left,
.log-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.log-path {
  font-size: 13px;
  color: #606266;
  font-family: 'Consolas', monospace;
}

.log-time {
  font-size: 12px;
  color: #909399;
}

.log-preview {
  padding-top: 8px;
  border-top: 1px dashed #EBEEF5;
}

.message-preview {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 6px;
}

.assistant-preview {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px dashed #E4E7ED;
}

.message-content {
  font-size: 13px;
  color: #606266;
  line-height: 1.5;
  flex: 1;
}

.dialog-messages {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dialog-message {
  padding: 12px;
  border-radius: 8px;
  background: #F5F7FA;
}

.dialog-message.user {
  background: #ECF5FF;
}

.dialog-message.assistant {
  background: #F0F9EB;
}

.msg-role {
  margin-bottom: 8px;
}

.msg-content {
  font-size: 14px;
  line-height: 1.7;
  color: #303133;
  white-space: pre-wrap;
  word-break: break-word;
}

:deep(.el-descriptions__label) {
  font-weight: 600;
  background-color: #f5f7fa;
  width: 120px;
}

:deep(.el-descriptions__content) {
  padding-left: 16px;
}
</style>
