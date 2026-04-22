import { createRouter, createWebHistory } from 'vue-router'
import ConfigPage from '../views/ConfigPage.vue'
import TestPage from '../views/TestPage.vue'

const routes = [
  {
    path: '/',
    name: 'Config',
    component: ConfigPage,
    meta: { title: '配置管理' }
  },
  {
    path: '/test',
    name: 'Test',
    component: TestPage,
    meta: { title: 'API测试' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - API Gateway` : 'API Gateway'
  next()
})

export default router
