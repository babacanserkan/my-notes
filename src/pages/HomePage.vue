<script setup lang="ts">
import MainLayout from '@/layouts/MainLayout.vue';
import H1 from '../components/H1.vue';
import NotesForm from '@/components/NotesForm.vue';
import NotesCard from '@/components/NotesCard.vue';


</script>

<template>
    <MainLayout>
        <H1>Home Page</H1>
        <NotesForm />
        <NotesCard />
    </MainLayout>
</template>



<style></style>