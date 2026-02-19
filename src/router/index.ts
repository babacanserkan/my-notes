import MainLayout from "@/layouts/MainLayout.vue"
import HomePage from "@/pages/HomePage.vue"
import LoginPage from "@/pages/Login/LoginPage.vue"
import RegisterPage from "@/pages/Register/RegisterPage.vue"
import StatsPage from "@/pages/StatsPage.vue"
import { useAuthStore } from "@/stores/storeAuth"
import { createRouter, createWebHistory } from "vue-router"

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            alias: ['/ev', '/home'],
            name: 'home',
            component: HomePage,
            meta: { requiresAuth: true }
        },
        {
            path: '/stats',
            name: 'stats',
            component: StatsPage
        },
        {
            path: '/login',
            name: 'login',
            component: LoginPage,
            meta: { requiresAuth: false }
        },
        {
            path: '/register',
            name: 'register',
            component: RegisterPage
        }
    ],
})

router.beforeEach((to) => {
    if (to.meta.requiresAuth && !useAuthStore().isAuthenticated) {
        return { name: 'login' }
    }
})

export default router