import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@fontsource/inter/400'
import '@fontsource/inter/500'
import '@fontsource/inter/600'
import '@fontsource/inter/700'
import '@fontsource/inter/800'
import '@fontsource/inter/900'
import '@fontsource/space-grotesk/300'
import '@fontsource/space-grotesk/400'
import '@fontsource/space-grotesk/500'
import '@fontsource/space-grotesk/600'
import '@fontsource/space-grotesk/700'
import 'material-symbols/outlined.css'

import './style.css'

document.documentElement.classList.add('dark')

const app = createApp(App)
app.use(router)
app.mount('#app')
