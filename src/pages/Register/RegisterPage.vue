<script setup lang="ts">
import H1 from '@/components/H1.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';




</script>

<template>
    <AuthLayout>
        <H1>Register</H1>

        <form class="space-y-4">
            <div class="form-control w-full">
                <label class="label">
                    <span class="label-text">Email</span>
                </label>
                <input type="email" placeholder="mail@example.com" class="input input-bordered w-full" />
            </div>

            <div class="form-control w-full">
                <label class="label">
                    <span class="label-text">Password</span>
                </label>
                <input type="password" placeholder="********" class="input input-bordered w-full" />
            </div>

            <div class="card-actions mt-4">
                <button class="btn btn-primary w-full">Login</button>
            </div>

            <p class="text-center">Already have an account? <RouterLink to="/login" class="text-primary">Login
                </RouterLink>
            </p>
        </form>
    </AuthLayout>

</template>

<style scoped></style>