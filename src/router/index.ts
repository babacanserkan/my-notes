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
    // Uygulamanın tarayıcıda history API ile SPA olarak çalışmasını sağlar. 
    // URL'leri düzgün yönetmek ve sayfa yenilemeden gezinmek için kullanılır.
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
            meta: { requiresAuth: true },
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
            component: StatsPage,
            meta: { requiresAuth: true }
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

router.beforeEach((to, _, next) => {
    const useStoreAuth = useAuthStore();
    useStoreAuth.loadUser();

    if (to.meta.requiresAuth && !useStoreAuth.isAuthenticated) {
        next({ name: 'login' })
    } else if ((to.name === 'login' || to.name === 'register') && useStoreAuth.isAuthenticated) {
        next({ name: 'home' })
    } else {
        next();
    }
})
export default router