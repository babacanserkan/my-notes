<script setup lang="ts">
import H1 from '@/components/H1.vue';
import MainLayout from '@/layouts/MainLayout.vue';
import { useAuthStore } from '@/stores/storeAuth';
import { storeNotes } from '@/stores/storeNotes';
import { onMounted } from 'vue';

const useStoreAuth = useAuthStore();
const useStoreNotes = storeNotes();

onMounted(() => {
    useStoreNotes.loadNotes();
})
</script>

<template>
    <MainLayout>
        <H1>İstatisliklerim</H1>

        <div class="stats shadow flex flex-col justify-center items-center gap-4">
            <div class="stat border-2 border-gray-200 rounded-md p-4">
                <div class="overflow-x-auto">
                    <h2 class="text-2xl font-bold mb-4 text-rose-200">Kullanıcı Bilgileri</h2>
                    <table class="table table-zebra">
                        <!-- head -->
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Kullanıcı Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{{ useStoreAuth.user?.id }}</td>
                                <td>{{ useStoreAuth.user?.email }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="stat border-2 border-gray-200 rounded-md p-4">
                <h2 class="text-2xl font-bold mb-4 text-rose-200">Kullanıcı Notları</h2>
                <table class="table table-zebra">
                    <!-- head -->
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Not</th>
                            <th>Oluşturulma Tarihi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="note in useStoreNotes.notes" :key="note.id">
                            <td>{{ note.id }}</td>
                            <td>{{ note.content }}</td>
                            <td>{{ note.createdAt }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </MainLayout>
</template>



<style></style>