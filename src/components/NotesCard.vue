<script setup lang="ts">
import { storeNotes } from '@/stores/storeNotes';
import { RouterLink } from 'vue-router';

const useStoreNotes = storeNotes();

function handleDelete(id: string) {
    useStoreNotes.deleteNote(id);
}

</script>

<template>

    <Section id="notes-card" class="grid grid-cols-4">
        <RouterLink :to="`/note/${note.id}`" v-for="note of useStoreNotes.notes" :key="note.id">
            <article class="card border xl:max-w-xs border-gray-200 bg-base-100 w-96 shadow-sm mt-4 flex">
                <div class="card-body">
                    <div class="card-actions justify-end">
                        <button @click="handleDelete(note.id)" class="btn btn-square btn-error btn-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <p class="line-clamp-5">{{ note.content }}</p>
                    <p class="text-sm text-gray-500">{{ note.createdAt }}</p>
                </div>
            </article>
        </RouterLink>
    </Section>

</template>

<style scoped></style>