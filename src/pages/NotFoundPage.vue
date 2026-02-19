<script setup lang="ts">
import H1 from '@/components/H1.vue';
import MainLayout from '@/layouts/MainLayout.vue';
import { RouterLink } from 'vue-router';




</script>

<template>
    <MainLayout>
        <div class="max-w-5xl mx-auto mt-40 text-center">
            <H1>404 - Page Not Found</H1>
            <p>The page you are looking for does not exist.</p>
            <RouterLink to="/" class="btn btn-primary mt-10">Go to home</RouterLink>
        </div>
    </MainLayout>


</template>

<style scoped></style>