<script setup lang="ts">
import MainLayout from '@/layouts/MainLayout.vue';
import { useRoute } from 'vue-router';
import { storeNotes } from '@/stores/storeNotes';
import type { Note } from '@/models/notes';
import { computed } from 'vue';
import router from '@/router';


const route = useRoute();
const noteId = route.params.id as string;
const useStoreNotes = storeNotes();

const note = computed(() => useStoreNotes.notes.find((note: Note) => note.id === noteId));

function handleDelete() {
    if (!noteId) return;
    useStoreNotes.deleteNote(noteId);
    router.push('/');
}

</script>

<template>

    <MainLayout>
        <div class="max-w-2xl mx-auto">
            <article id="note-details">
                <div class="card mt-20 bg-teal-800 bg-base-100 card-md shadow-sm mt-4">
                    <div class="card-body">
                        <h2 class="card-title">Note Details</h2>
                        <p class="line-clamp-5">{{ note?.content || 'Note not found' }}</p>
                        <p class="text-sm text-gray-500"> Oluşturulma Tarihi: {{ note?.createdAt }}</p>
                        <div class="justify-end card-actions">
                            <button @click="handleDelete" class="btn btn-primary">Delete</button>
                            <RouterLink to="/" class="btn btn-primary">Go to notes</RouterLink>
                        </div>
                    </div>
                </div>
            </article>
        </div>
    </MainLayout>

</template>

<style scoped></style>