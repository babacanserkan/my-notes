<script setup lang="ts">
import AuthForm from '@/components/AuthForm.vue';
import H1 from '@/components/H1.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';



</script>

<template>
    <AuthLayout>
        <H1>Register</H1>

        <AuthForm btnText="Register" />
    </AuthLayout>

</template>

<style scoped></style>