<script setup lang="ts">
import MainLayout from '@/layouts/MainLayout.vue';
import H1 from '../components/H1.vue';
import NotesForm from '@/components/NotesForm.vue';
import NotesCard from '@/components/NotesCard.vue';
import { onMounted } from 'vue';
import { storeNotes } from '@/stores/storeNotes';
const useStoreNotes = storeNotes();

onMounted(() => {
    useStoreNotes.loadNotes()
})

</script>

<template>
    <MainLayout>
        <H1>Home Page</H1>
        <NotesForm />
        <NotesCard />
    </MainLayout>
</template>



<style></style>