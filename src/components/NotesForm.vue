<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watchEffect } from 'vue';
import { storeNotes } from '@/stores/storeNotes';

const useStoreNotes = storeNotes();
const textareaRef = useTemplateRef<HTMLTextAreaElement>('textarea-note');

const note = ref('');
const noteLength = computed(() => note.value.length)

watchEffect(() => {
    if (noteLength.value >= 200) {
        console.warn('Note is too long');
        alert('You have reached the maximum length of 200 characters');
    }
})

function handleSubmit() {
    if (noteLength.value === 0) return;


    useStoreNotes.addNote(note.value);
    note.value = '';
    textareaRef.value?.focus();
}

onMounted(() => {
    textareaRef.value?.focus();
})

</script>

<template>

    <section id="notes-form">
        <form @submit.prevent="handleSubmit" class="space-y-4">
            <div class="relative">
                <!-- <label for="note" id="note">Enter your note:</label> -->
                <textarea ref="textarea-note" v-model.trim="note" placeholder="Enter your note here..."
                    class="textarea textarea-primary w-full h-40 resize-none"
                    :class="{ 'textarea-secondary': noteLength >= 200 }" maxlength="200">

                </textarea>

                <span class="absolute bottom-2 right-2 text-sm text-gray-300"
                    :class="{ 'text-red-500': noteLength >= 200 }">
                    {{ noteLength }} / 200
                </span>

            </div>
            <div class="card-actions">
                <button type="submit" :disabled="!note" class="btn btn-secondary w-full">Create
                    Note</button>
            </div>
        </form>
    </section>

</template>

<style scoped></style>