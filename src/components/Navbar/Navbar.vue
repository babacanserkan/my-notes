<script setup lang="ts">
import { useAuthStore } from '@/stores/storeAuth';
import { useRouter } from 'vue-router';

const storeAuth = useAuthStore();
const router = useRouter();


function handleLogout() {
    storeAuth.logout();
    router.push('/login');
}

const links = [
    {
        to: '/',
        label: 'Home'
    },
    {
        to: '/stats',
        label: 'Stats'
    }
]

</script>

<template>
    <nav class="navbar bg-base-100 flex justify-between items-center shadow-sm">
        <div class="">
            <a class="btn btn-ghost text-xl">My Notes</a>
        </div>
        <ul>
            <li class="flex gap-2">
                <RouterLink v-for="link in links" :to="link.label" :key="link.label"
                    active-class="text-primary font-semibold">
                    {{ link.label }}
                </RouterLink>
            </li>
        </ul>
        <div class="flex gap-2">
            <input type="text" placeholder="Search" class="input input-bordered w-24 md:w-auto" />
            <div class="dropdown dropdown-end">
                <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
                    <div class="w-10 rounded-full">
                        <img alt="Tailwind CSS Navbar component"
                            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                    </div>
                </div>
                <ul tabindex="-1"
                    class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li>
                        <p class="text-sm text-gray-500">{{ storeAuth.user?.email }}</p>
                        <a @click="handleLogout" class="justify-between">
                            Logout
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>

<style></style>