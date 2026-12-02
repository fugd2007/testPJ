<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import SidebarMenu from '../components/SidebarMenu.vue'

const isSidebarOpen = ref(true)
const router = useRouter()
const now = new Date()
const currentDate = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`
const businessLocation = '本社工場'
const userName = 'サンプルユーザー'

// 選択されたメニューの業務画面へルーターで遷移する。
function navigateToPage(page: { id: string; title: string }): void {
  void router.push({
    name: 'business',
    params: { pageId: page.id },
    query: { title: page.title },
  })
}
</script>

<template>
  <div class="app-shell" :class="{ 'sidebar-collapsed': !isSidebarOpen }">
    <header class="topbar">
      <Button
        class="back-button"
        icon="pi pi-angle-left"
        :aria-label="isSidebarOpen ? 'メニューを閉じる' : 'メニューを開く'"
        text
        @click="isSidebarOpen = !isSidebarOpen"
      />
      <a class="brand" href="#home" aria-label="ホーム">
        <span class="brand-name">原材料管理システム</span>
      </a>
      <div class="topbar-user-info">
        <time class="topbar-date">{{ currentDate }}</time>
        <span class="topbar-business-location">{{ businessLocation }}</span>
        <span class="topbar-user-name">{{ userName }}</span>
        <Button
          class="logout-button"
          icon="pi pi-sign-out"
          aria-label="ログアウト"
          title="ログアウト"
          type="button"
        />
      </div>
    </header>
    <div class="workspace">
      <SidebarMenu :is-open="isSidebarOpen" @navigate="navigateToPage" />
      <main class="main-content" aria-label="コンテンツ">
        <RouterView />
      </main>
    </div>
  </div>
</template>
