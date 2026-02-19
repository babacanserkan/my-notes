<script setup lang="ts">
import MainLayout from '@/layouts/MainLayout.vue';
import H1 from '../components/H1.vue';
import { computed, ref, watch, watchEffect } from 'vue';
import NotesForm from '@/components/NotesForm.vue';

const note = ref('');
const noteLength = computed(() => note.value.length)

watchEffect(() => {
    if (noteLength.value >= 200) {
        console.warn('Note is too long');
        alert('You have reached the maximum length of 200 characters');
    }
})

// watch(noteLength, (newVal, oldVal) => {
//     console.log('newVal', newVal);
//     console.log('oldVal', oldVal);
// })

</script>

<template>
    <MainLayout>
        <H1>Home Page</H1>
        <NotesForm v-model:noteModel="note" :note-length="noteLength" />
    </MainLayout>
</template>



<style></style>