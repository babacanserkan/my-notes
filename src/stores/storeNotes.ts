import { defineStore } from 'pinia';
import { ref } from 'vue';
import notesData from '@/lib/data';
import type { Note } from '@/models/notes';
import { useAuthStore } from './storeAuth';



export const storeNotes = defineStore('notes', () => {
    const notes = ref<Note[]>([]);
    const useStoreAuth = useAuthStore();

    function loadNotes() {
        if (!useStoreAuth.user) {
            notes.value = [];
            return;
        }

        const userNotes = localStorage.getItem(`notes_${useStoreAuth.user.id}`);
        notes.value = userNotes ? JSON.parse(userNotes) : [];
    }

    function saveNotes() {
        if (!useStoreAuth.user) {
            return;
        }

        localStorage.setItem(`notes_${useStoreAuth.user.id}`, JSON.stringify(notes.value));
    }

    function addNote(content: string) {
        notes.value.push({
            id: crypto.randomUUID(),
            content,
            createdAt: new Date(),
        });
        saveNotes();
    }

    function deleteNote(id: string) {
        const index = notes.value.findIndex(note => note.id === id)

        if (index !== -1) {
            notes.value.splice(index, 1);
            saveNotes();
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
        loadNotes,
    }
})