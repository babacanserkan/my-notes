import MainLayout from "@/layouts/MainLayout.vue"
import HomePage from "@/pages/HomePage.vue"
import LoginPage from "@/pages/Login/LoginPage.vue"
import RegisterPage from "@/pages/Register/RegisterPage.vue"
import StatsPage from "@/pages/StatsPage.vue"
import NoteDetails from "@/components/NoteDetails.vue"
import { useAuthStore } from "@/stores/storeAuth"
import { createRouter, createWebHistory } from "vue-router"
import NotFoundPage from "@/pages/NotFoundPage.vue"
import { storeNotes } from "@/stores/storeNotes"
import type { Note } from "@/models/notes"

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
            path: '/note/:id',
            name: 'note-details',
            component: NoteDetails,
            beforeEnter: (to, _, next) => {
                const useStoreNotes = storeNotes();
                const note = useStoreNotes.notes.some((note: Note) => note.id === to.params.id);
                if (!note) {
                    next({ name: 'not-found' })
                }
                next()
            }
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
        },
        {
            path: '/:catchAll(.*)*',
            name: 'not-found',
            component: NotFoundPage
        }
    ],
})

router.beforeEach((to) => {
    if (to.meta.requiresAuth && !useAuthStore().isAuthenticated) {
        return { name: 'login' }
    }
})

export default router