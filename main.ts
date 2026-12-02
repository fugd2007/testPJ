import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import App from './App.vue'
import router from './router'
import './styles/main.css'

createApp(App)
  .use(createPinia())
  .use(router)
  .use(PrimeVue, { unstyled: true })
  .component('Button', Button)
  .component('InputText', InputText)
  .mount('#app')
