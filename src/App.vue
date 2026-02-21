<script setup lang="ts">
import { onMounted } from 'vue';
import { storeNotes } from './stores/storeNotes';
import { useAuthStore } from './stores/storeAuth';

const useStoreNotes = storeNotes();

onMounted(() => {
  useStoreNotes.loadNotes()
})

</script>

<template>
  <RouterView />
</template>



<style>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>