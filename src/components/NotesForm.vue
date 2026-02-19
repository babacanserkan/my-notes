<script setup lang="ts">

const noteModel = defineModel<string>('noteModel');
const { noteLength } = defineProps<{
    noteLength: number;
}>();

</script>

<template>

    <section id="notes-form">
        <form action="" class="space-y-4">
            <div class="relative">
                <!-- <label for="note" id="note">Enter your note:</label> -->
                <textarea v-model="noteModel" placeholder="Enter your note here..."
                    class="textarea textarea-primary w-full h-40 resize-none"
                    :class="{ 'textarea-secondary': noteLength >= 200 }" maxlength="200">

                </textarea>

                <span class="absolute bottom-2 right-2 text-sm text-gray-300"
                    :class="{ 'text-red-500': noteLength >= 200 }">
                    {{ noteLength }} / 200
                </span>

            </div>
            <div class="card-actions">
                <button type="submit" :disabled="!noteModel" class="btn btn-secondary w-full">Create Note</button>
            </div>
        </form>
    </section>

</template>

<style scoped></style>