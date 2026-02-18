<script setup lang="ts">
import Footer from '@/components/Footer/Footer.vue';
import Navbar from '@/components/Navbar/Navbar.vue';




</script>

<template>
    <Navbar />
    <main class="flex-grow container mx-auto px-4">
        <slot />
    </main>
    <Footer />
</template>



<style></style>