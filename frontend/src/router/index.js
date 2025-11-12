import { createRouter, createWebHistory } from 'vue-router'
import Register from '../views/Register.vue'
import VerifyEmail from '../views/VerifyEmail.vue'
import Login from '../views/Login.vue'

const routes = [
  { path: '/', redirect: '/register' },
  { path: '/register', name: 'Register', component: Register },
  { path: '/verify', name: 'VerifyEmail', component: VerifyEmail },
  { path: '/login', name: 'Login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
