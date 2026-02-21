<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/storeAuth';

const { btnText } = defineProps<{
    btnText: 'Login' | 'Register'
}>()

const storeAuth = useAuthStore();

const router = useRouter();

const formInput = reactive({
    email: "",
    password: "",
})

const errorMessage = ref<string | null>('');

function handleSubmit() {
    if (!formInput.email && !formInput.password) return;

    try {
        if (btnText === 'Login') {
            storeAuth.login(formInput.email, formInput.password);
        } else {
            storeAuth.register(formInput.email, formInput.password);
        }
        router.push('/');
    } catch (error) {
        console.error(error);
        errorMessage.value = 'Invalid email or password';
    }
}


</script>

<template>
    <form @submit.prevent="handleSubmit" class="space-y-4">
        <div class="form-control w-full">
            <label class="label">
                <span class="label-text">Email</span>
            </label>
            <input v-model="formInput.email" type="email" required placeholder="mail@example.com"
                class="input input-bordered w-full" />
        </div>

        <div class="form-control w-full">
            <label class="label">
                <span class="label-text">Password</span>
            </label>
            <input v-model="formInput.password" type="password" required placeholder="********"
                class="input input-bordered w-full" />
        </div>

        <div class="card-actions mt-4">
            <button class="btn btn-primary w-full">{{ btnText }}</button>
        </div>

        <p class="text-center"> {{ btnText === 'Login' ? "Don't have an account?" : " Already have an account?"
        }}
            <RouterLink :to="btnText === 'Login' ? 'Register' : 'Login'" class="text-primary"> {{ btnText === 'Register'
                ? 'Login' : 'Register' }}
            </RouterLink>
        </p>
        <p v-if="errorMessage" class="text-red-500">{{ errorMessage }}</p>
    </form>

</template>

<style scoped></style>