import { useState, useEffect, useRef } from 'react';
import { notesAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input, { Textarea } from '../components/UI/Input';
import { SkeletonCard } from '../components/UI/SkeletonLoader';
import {
    StickyNote,
    Plus,
    Trash2,
    Save,
    Search,
    Calendar,
    FileText
} from 'lucide-react';

export default function Notes() {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedNote, setSelectedNote] = useState(null);
    const [editData, setEditData] = useState({ title: '', content: '' });
    const titleInputRef = useRef(null);

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const response = await notesAPI.getAll();
            setNotes(response.data.notes);
        } catch (error) {
            console.error('Failed to fetch notes:', error);
        } finally {
            setLoading(false);
        }
    };

    const createNewNote = async () => {
        try {
            const response = await notesAPI.create({
                title: 'Untitled Note',
                content: ''
            });
            const newNote = response.data.note;
            setNotes([newNote, ...notes]);
            setSelectedNote(newNote.id);
            setEditData({ title: newNote.title, content: newNote.content || '' });
            setTimeout(() => titleInputRef.current?.focus(), 100);
        } catch (error) {
            console.error('Failed to create note:', error);
        }
    };

    const saveNote = async () => {
        if (!selectedNote) return;

        setSaving(true);
        try {
            await notesAPI.update(selectedNote, editData);
            setNotes(notes.map(note =>
                note.id === selectedNote ? { ...note, ...editData } : note
            ));
        } catch (error) {
            console.error('Failed to save note:', error);
        } finally {
            setSaving(false);
        }
    };

    const deleteNote = async (noteId) => {
        if (!confirm('Are you sure you want to delete this note?')) return;

        try {
            await notesAPI.delete(noteId);
            setNotes(notes.filter(note => note.id !== noteId));
            if (selectedNote === noteId) {
                setSelectedNote(null);
                setEditData({ title: '', content: '' });
            }
        } catch (error) {
            console.error('Failed to delete note:', error);
        }
    };

    const selectNote = (note) => {
        // Auto-save current note before switching
        if (selectedNote && (editData.title !== notes.find(n => n.id === selectedNote)?.title ||
            editData.content !== notes.find(n => n.id === selectedNote)?.content)) {
            saveNote();
        }

        setSelectedNote(note.id);
        setEditData({ title: note.title, content: note.content || '' });
    };

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
                    <SkeletonCard />
                    <div className="lg:col-span-2">
                        <SkeletonCard className="h-full" />
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="h-[calc(100vh-4rem)] flex flex-col animate-fade-in">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                                <StickyNote className="w-5 h-5 text-white" />
                            </div>
                            My Notes
                        </h1>
                        <p className="text-slate-600 mt-1">{notes.length} notes</p>
                    </div>
                    <Button onClick={createNewNote}>
                        <Plus className="w-4 h-4" />
                        New Note
                    </Button>
                </div>

                <div className="flex-1 grid lg:grid-cols-3 gap-6 min-h-0">
                    {/* Notes List */}
                    <Card className="flex flex-col overflow-hidden">
                        <div className="mb-4">
                            <Input
                                placeholder="Search notes..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                icon={Search}
                            />
                        </div>

                        <div className="flex-1 overflow-y-auto -mx-4 px-4 space-y-2">
                            {filteredNotes.length === 0 ? (
                                <div className="text-center py-8 text-slate-500">
                                    <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                    <p>{searchQuery ? 'No notes found' : 'No notes yet'}</p>
                                </div>
                            ) : (
                                filteredNotes.map((note) => (
                                    <div
                                        key={note.id}
                                        onClick={() => selectNote(note)}
                                        className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${selectedNote === note.id
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-transparent bg-slate-50 hover:bg-slate-100'
                                            }`}
                                    >
                                        <h4 className="font-semibold text-slate-900 truncate">
                                            {note.title || 'Untitled Note'}
                                        </h4>
                                        <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                                            {note.content || 'No content'}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                                            <Calendar className="w-3 h-3" />
                                            {formatDate(note.updated_at || note.created_at)}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>

                    {/* Note Editor */}
                    <Card className="lg:col-span-2 flex flex-col overflow-hidden">
                        {selectedNote ? (
                            <>
                                <div className="flex items-center justify-between mb-4">
                                    <input
                                        ref={titleInputRef}
                                        type="text"
                                        value={editData.title}
                                        onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                                        placeholder="Note title..."
                                        className="text-2xl font-bold text-slate-900 bg-transparent border-none outline-none flex-1"
                                    />
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => deleteNote(selectedNote)}
                                        >
                                            <Trash2 className="w-4 h-4 text-red-500" />
                                        </Button>
                                        <Button
                                            size="sm"
                                            onClick={saveNote}
                                            loading={saving}
                                        >
                                            <Save className="w-4 h-4" />
                                            Save
                                        </Button>
                                    </div>
                                </div>

                                <textarea
                                    value={editData.content}
                                    onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                                    placeholder="Start writing your note..."
                                    className="flex-1 w-full bg-transparent border-none outline-none resize-none text-slate-700 leading-relaxed"
                                    onBlur={saveNote}
                                />
                            </>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center">
                                <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                                    <StickyNote className="w-10 h-10 text-slate-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">Select a Note</h3>
                                <p className="text-slate-600 mb-4">
                                    Choose a note from the list or create a new one
                                </p>
                                <Button onClick={createNewNote}>
                                    <Plus className="w-4 h-4" />
                                    Create New Note
                                </Button>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
