import type { Note } from "@/models/notes";

const notesData: Note[] = [
    {
        id: crypto.randomUUID(),
        content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
        createdAt: new Date('2026-02-19:T10:00:00Z'),
    },
    {
        id: crypto.randomUUID(),
        content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
        createdAt: new Date('2026-02-19:T10:00:00Z'),
    },
    {
        id: crypto.randomUUID(),
        content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
        createdAt: new Date('2026-02-19:T10:00:00Z'),
    },
    {
        id: crypto.randomUUID(),
        content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
        createdAt: new Date('2026-02-19:T10:00:00Z'),
    },
]

export default notesData;