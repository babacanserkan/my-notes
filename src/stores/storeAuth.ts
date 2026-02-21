import type { CurrentUser, User } from '@/models/user';
import { defineStore } from 'pinia'
import { computed, ref } from 'vue';




export const useAuthStore = defineStore('auth', () => {

  const user = ref<CurrentUser | null>(null);
  const isAuthenticated = computed(() => user.value !== null);

  function loadUser() {
    const currentUser = localStorage.getItem('currentUser')
    if (currentUser) {
      user.value = JSON.parse(currentUser);
    }
  }


  async function login(email: string, password: string) {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(user => user.email === email && user.password === password);
    if (!foundUser) {
      throw new Error('Invalid email or password');
    }

    user.value = {
      id: foundUser.id,
      email: foundUser.email,
    };

    localStorage.setItem('currentUser', JSON.stringify(user.value));
  }

  async function register(email: string, password: string) {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const newUser = {
      id: crypto.randomUUID(),
      email,
      password,
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    user.value = {
      id: newUser.id,
      email: newUser.email,
    };
    localStorage.setItem('currentUser', JSON.stringify(user.value));
  }

  async function logout() {
    user.value = null;
    localStorage.removeItem('currentUser');
  }

  return {
    user,
    login,
    register,
    logout,
    isAuthenticated,
    loadUser
  }

})
