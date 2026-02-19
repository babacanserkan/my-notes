
import { defineStore } from 'pinia'
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

type User = {
  id: string;
  email: string;
  password: string;
  isAuthenticated?: boolean;
}

export const useAuthStore = defineStore('auth', () => {

  const user = ref<User | null>(
    localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null
  );
  const isAuthenticated = computed(() => user.value !== null);

  async function login(email: string, password: string) {
    const userId = crypto.randomUUID();

    user.value = {
      id: userId,
      email,
      password,
    }

    localStorage.setItem('user', JSON.stringify(user.value));
  }

  async function register(email: string, password: string) {
    const userId = crypto.randomUUID();

    user.value = {
      id: userId,
      email,
      password,
    }
  }

  async function logout() {
    user.value = null;
    localStorage.removeItem('user');
  }

  return {
    user,
    login,
    register,
    logout,
    isAuthenticated,
  }

})
