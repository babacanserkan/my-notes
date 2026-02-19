import { defineStore } from 'pinia';
import { ref } from 'vue';
import notesData from '@/lib/data';
import type { Note } from '@/models/notes';



export const storeNotes = defineStore('notes', () => {
    const notes = ref<Note[]>(notesData);

    function addNote(content: string) {
        notes.value.push({
            id: crypto.randomUUID(),
            content,
            createdAt: new Date(),
        });
    }

    function deleteNote(id: string) {
        const index = notes.value.findIndex(note => note.id === id)

        if (index !== -1) {
            notes.value.splice(index, 1);
        }
    }

    function updatedNote(id: string, content: string) {
        notes.value = notes.value.map(note => {
            if (note.id === id) {
                return { ...note, content };
            }
            return note;
        });
    }

    return {
        notes,
        addNote,
        deleteNote,
        updatedNote,
    }
})