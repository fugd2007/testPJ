<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pageTitle = computed(() => {
  const title = route.query.title
  return typeof title === 'string' ? title : '業務画面'
})

const sampleRows = [
  { number: '10001', name: 'サンプルデータ A', status: '処理済み' },
  { number: '10002', name: 'サンプルデータ B', status: '確認待ち' },
  { number: '10003', name: 'サンプルデータ C', status: '処理済み' },
]
</script>

<template>
  <section class="business-page">
    <div class="page-heading">
      <div>
        <p class="page-eyebrow">業務メニュー / {{ pageTitle }}</p>
        <h1>{{ pageTitle }}</h1>
      </div>
      <Button label="新規登録" icon="pi pi-plus" class="primary-action" />
    </div>

    <section class="search-panel" aria-label="検索条件">
      <label class="search-field">
        <span>キーワード</span>
        <InputText placeholder="番号・名称を入力" />
      </label>
      <Button label="検索" icon="pi pi-search" class="search-action" />
    </section>

    <section class="results-panel" aria-label="検索結果">
      <div class="results-heading">
        <h2>検索結果</h2>
        <span>{{ sampleRows.length }} 件</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>番号</th><th>名称</th><th>状態</th></tr>
          </thead>
          <tbody>
            <tr v-for="row in sampleRows" :key="row.number">
              <td>{{ row.number }}</td>
              <td>{{ row.name }}</td>
              <td><span class="status-badge" :class="{ pending: row.status === '確認待ち' }">{{ row.status }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </section>
</template>
