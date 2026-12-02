<script setup lang="ts">
import { ref, watch } from 'vue'
import Button from 'primevue/button'

interface SubMenuItem {
  id: string
  label: string
  children?: string[]
}

interface MenuItem {
  label: string
  icon: string
  id: string
  children?: SubMenuItem[]
}

const items: MenuItem[] = [
  { id: 'home', label: 'ホーム', icon: 'pi-home' },
  { id: 'production', label: '生産計画', icon: 'pi-calendar-clock', children: [
    { id: 'plan', label: '生産計画', children: ['生産計画照会', '生産計画登録'] },
    { id: 'requirements', label: '所要量計算' },
  ] },
  { id: 'manufacturing', label: '製造管理', icon: 'pi-building', children: [
    { id: 'instructions', label: '製造指示', children: ['製造指示登録', '製造指示照会'] },
    { id: 'results', label: '作業実績', children: ['作業実績入力', '製造実績照会'] },
  ] },
  { id: 'sales', label: '販売管理', icon: 'pi-chart-line', children: [
    { id: 'orders', label: '受注管理', children: ['受注登録', '受注照会'] },
    { id: 'shipping', label: '出荷管理', children: ['出荷指示', '出荷実績照会'] },
    { id: 'sales-results', label: '売上照会' },
  ] },
  { id: 'purchasing', label: '購買管理', icon: 'pi-shopping-cart', children: [
    { id: 'purchase-orders', label: '発注管理', children: ['発注登録', '発注照会'] },
    { id: 'receiving', label: '入荷検収', children: ['入荷登録', '検収照会'] },
  ] },
  { id: 'inventory', label: '在庫管理', icon: 'pi-warehouse', children: [
    { id: 'stock', label: '在庫照会' },
    { id: 'stock-movement', label: '入出庫管理', children: ['入庫登録', '出庫登録'] },
    { id: 'stocktaking', label: '棚卸' },
  ] },
  { id: 'quality', label: '品質管理', icon: 'pi-search', children: [
    { id: 'inspection', label: '検査管理', children: ['検査実績入力', '検査結果照会'] },
    { id: 'nonconformance', label: '不適合管理' },
  ] },
  { id: 'receivables', label: '債権管理', icon: 'pi-wallet', children: [
    { id: 'billing', label: '請求管理', children: ['請求処理', '請求照会'] },
    { id: 'payments-in', label: '入金管理', children: ['入金登録', '入金消込'] },
  ] },
  { id: 'payables', label: '債務管理', icon: 'pi-money-bill', children: [
    { id: 'payment-plan', label: '支払管理', children: ['支払予定照会', '支払処理'] },
    { id: 'payables-balance', label: '債務残高照会' },
  ] },
  { id: 'common', label: '業務共通・締処理', icon: 'pi-file-check', children: [
    { id: 'closing', label: '締処理', children: ['月次締処理', '年次締処理'] },
    { id: 'masters', label: 'マスタ管理', children: ['取引先マスタ', '商品マスタ'] },
    { id: 'batch', label: 'バッチ実行状況' },
  ] },
]

const props = defineProps<{ isOpen: boolean }>()
const activeItem = ref<string | null>(null)
const expandedItem = ref<string | null>(null)
const expandedSubMenu = ref<string | null>(null)
const emit = defineEmits<{
  navigate: [page: { id: string; title: string }]
}>()

watch(() => props.isOpen, (isOpen) => {
  if (!isOpen) {
    activeItem.value = null
    expandedItem.value = null
    expandedSubMenu.value = null
  }
})

// メニュー項目を選択し、子項目がある場合は展開または折りたたむ。
function selectItem(item: MenuItem): void {
  expandedItem.value = item.children?.length
    ? expandedItem.value === item.id ? null : item.id
    : null
  expandedSubMenu.value = null
  if (!item.children?.length) {
    activeItem.value = null
    emit('navigate', { id: item.id, title: item.label })
  } else {
    activeItem.value = item.id
  }
}

// サブメニューを選択し、子メニューがある場合は展開する。
function selectSubMenu(item: MenuItem, child: SubMenuItem): void {
  const subMenuId = `${item.id}-${child.id}`
  if (child.children?.length) {
    activeItem.value = subMenuId
    expandedSubMenu.value = expandedSubMenu.value === subMenuId ? null : subMenuId
  } else {
    activeItem.value = null
    expandedSubMenu.value = null
    expandedItem.value = null
    emit('navigate', { id: subMenuId, title: child.label })
  }
}

// 最下層の項目を選択し、該当する業務画面への遷移を通知する。
function selectChild(item: MenuItem, child: SubMenuItem, grandchild: string, index: number): void {
  const pageId = `${item.id}-${child.id}-${index}`
  activeItem.value = null
  expandedSubMenu.value = null
  expandedItem.value = null
  emit('navigate', { id: pageId, title: grandchild })
}
</script>

<template>
  <aside class="sidebar" aria-label="メインメニュー">
    <nav class="menu-list">
      <div v-for="item in items" :key="item.id" class="menu-group">
        <Button
          class="menu-item"
          :class="{ 'is-active': activeItem === item.id || activeItem?.startsWith(`${item.id}-`) }"
          text
          :aria-expanded="item.children?.length ? expandedItem === item.id : undefined"
          :aria-controls="item.children?.length ? `submenu-${item.id}` : undefined"
          :aria-current="activeItem === item.id ? 'page' : undefined"
          @click="selectItem(item)"
        >
          <i class="menu-icon pi" :class="item.icon" aria-hidden="true"></i>
          <span class="menu-label">{{ item.label }}</span>
          <i v-if="item.children?.length" class="submenu-chevron pi pi-chevron-down" :class="{ 'is-open': expandedItem === item.id }" aria-hidden="true"></i>
        </Button>

        <div v-if="item.children?.length && expandedItem === item.id" :id="`submenu-${item.id}`" class="submenu-list">
          <div v-for="child in item.children" :key="child.id" class="submenu-group">
            <Button
              class="submenu-item"
              text
              :class="{ 'is-active': activeItem === `${item.id}-${child.id}` || activeItem?.startsWith(`${item.id}-${child.id}-`) }"
              :aria-expanded="child.children?.length ? expandedSubMenu === `${item.id}-${child.id}` : undefined"
              :aria-controls="child.children?.length ? `nested-${item.id}-${child.id}` : undefined"
              :aria-current="activeItem === `${item.id}-${child.id}` ? 'page' : undefined"
              @click="selectSubMenu(item, child)"
            >
              <span class="submenu-dot" aria-hidden="true"></span>
              <span>{{ child.label }}</span>
              <i v-if="child.children?.length" class="nested-chevron pi pi-chevron-down" :class="{ 'is-open': expandedSubMenu === `${item.id}-${child.id}` }" aria-hidden="true"></i>
            </Button>

            <div v-if="child.children?.length && expandedSubMenu === `${item.id}-${child.id}`" :id="`nested-${item.id}-${child.id}`" class="nested-list">
              <Button
                v-for="(grandchild, grandchildIndex) in child.children"
                :key="grandchild"
                class="nested-item"
                text
                :class="{ 'is-active': activeItem === `${item.id}-${child.id}-${grandchildIndex}` }"
                :aria-current="activeItem === `${item.id}-${child.id}-${grandchildIndex}` ? 'page' : undefined"
                @click="selectChild(item, child, grandchild, grandchildIndex)"
              >
                <span>{{ grandchild }}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  </aside>
</template>
