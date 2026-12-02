import { createRouter, createWebHistory } from 'vue-router'
import BusinessView from '../views/BusinessView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: {
        name: 'business',
        params: { pageId: 'home' },
        query: { title: 'ホーム' },
      },
    },
    {
      path: '/business/:pageId',
      name: 'business',
      component: BusinessView,
    },
  ],
})

export default router
