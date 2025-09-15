import React, { useState } from 'react';
import { Plus, Trash2, UserPlus } from 'lucide-react';

const AssignJury = () => {
    const [juries, setJuries] = useState([
        {
            id: 1,
            name: 'Sarah',
            department: 'Computer science engineering department',
            email: 'sarah@example.com',
            avatar: 'S'
        },
        {
            id: 2,
            name: 'Abhi',
            department: 'Computer science engineering department',
            email: 'abhi@example.com',
            avatar: 'A'
        },
        {
            id: 3,
            name: 'Farookh',
            department: 'Computer science engineering department',
            email: 'farookh@example.com',
            avatar: 'F'
        }
    ]);

    const [showAddForm, setShowAddForm] = useState(false);
    const [newJury, setNewJury] = useState({ name: '', department: '', email: '' });
    const [assignedIds, setAssignedIds] = useState([1, 2, 3]);
    const [singleSelectedId, setSingleSelectedId] = useState(null);

    const addJury = () => {
        if (newJury.name.trim() && newJury.department.trim() && newJury.email.trim()) {
            const jury = {
                id: Date.now(),
                name: newJury.name,
                department: newJury.department,
                email: newJury.email,
                avatar: newJury.name.charAt(0).toUpperCase()
            };
            setJuries([...juries, jury]);
            setNewJury({ name: '', department: '', email: '' });
            setShowAddForm(false);
        }
    };

    const removeJury = (id) => {
        setJuries(juries.filter(jury => jury.id !== id));
    };

    const toggleAssign = (id) => {
        setAssignedIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
    };

    const assignAndClose = (id) => {
        // assign the jury (if not already) and show only that jury in main list
        setAssignedIds(prev => (prev.includes(id) ? prev : [...prev, id]));
        setSingleSelectedId(id);
        setShowAddForm(false);
    };

    const clearSelection = () => setSingleSelectedId(null);

    const handleBack = () => {
        console.log('Back clicked');
    };

    const handleSkip = () => {
        console.log('Skip clicked');
    };

    const handleNotifyJury = () => {
        console.log('Notify jury clicked');
    };

    return (
        <div className="p-6">
            <div className="max-w-5xl">
                <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-6">Manage juries</h1>

                <div className="mb-4">
                    <h2 className="text-lg font-medium text-[var(--color-text-secondary)] mb-3">List of juries</h2>

                    <button
                        onClick={() => setShowAddForm(true)}
                        className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium mb-4"
                    >
                        <Plus size={16} />
                        Add juries
                    </button>
                </div>

                {/* Add jury panel (shows assigned juries when opened) */}
                {showAddForm && (
                    <div className="bg-[var(--color-secondary)] rounded-lg p-4 mb-4 shadow">
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="md:w-1/2">
                                <h3 className="text-lg font-medium mb-3 text-[var(--color-text-secondary)]">Add New Jury</h3>
                                <div className="space-y-3 mb-4">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        value={newJury.name}
                                        onChange={(e) => setNewJury({ ...newJury, name: e.target.value })}
                                        className="w-full p-2 border border-[var(--color-accent)] rounded-md bg-white/90"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Department"
                                        value={newJury.department}
                                        onChange={(e) => setNewJury({ ...newJury, department: e.target.value })}
                                        className="w-full p-2 border border-[var(--color-accent)] rounded-md bg-white/90"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={newJury.email}
                                        onChange={(e) => setNewJury({ ...newJury, email: e.target.value })}
                                        className="w-full p-2 border border-[var(--color-accent)] rounded-md bg-white/90"
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            onClick={addJury}
                                            className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-4 py-2 rounded-md text-sm"
                                        >
                                            Add
                                        </button>
                                        <button
                                            onClick={() => setShowAddForm(false)}
                                            className="bg-white border border-[var(--color-accent)] hover:bg-white/90 text-[var(--color-text-secondary)] px-4 py-2 rounded-md text-sm"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>

                                <h4 className="text-sm font-medium mb-2 text-[var(--color-text-secondary)]">Available juries</h4>
                                <div className="space-y-2 max-h-48 overflow-y-auto">
                                    {juries.map(jury => {
                                        const isAssigned = assignedIds.includes(jury.id);
                                        return (
                                            <div key={`avail-${jury.id}`} className="flex items-center justify-between bg-white/80 p-2 rounded-md border border-[var(--color-accent)]">
                                                <div className="flex items-center gap-3">
                                                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(jury.name)}&background=0A2C3C&color=fff`} alt={jury.name} className="w-8 h-8 rounded-full" />
                                                    <div>
                                                        <div className="font-medium text-[var(--color-text-secondary)]">{jury.name}</div>
                                                        <div className="text-xs text-[var(--color-text-secondary)]">{jury.department}</div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <button onClick={() => assignAndClose(jury.id)} className={`px-2 py-1 rounded-md text-sm ${isAssigned ? 'bg-green-500 text-white' : 'bg-white border border-[var(--color-accent)] text-[var(--color-text-secondary)]'}`}>
                                                        {isAssigned ? 'Assigned' : 'Assign'}
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="md:w-1/2">
                                <h3 className="text-lg font-medium mb-3 text-[var(--color-text-secondary)]">Assigned juries</h3>
                                <div className="bg-white rounded-md p-3 h-56 overflow-y-auto border border-[var(--color-accent)]">
                                    {assignedIds.length === 0 ? (
                                        <p className="text-sm text-[var(--color-text-secondary)]">No juries assigned yet.</p>
                                    ) : (
                                        <div className="space-y-3">
                                            {assignedIds.map(id => {
                                                const jury = juries.find(j => j.id === id);
                                                if (!jury) return null;
                                                return (
                                                    <div key={`assigned-${id}`} className="flex items-center justify-between bg-white/80 rounded-md p-2 border border-[var(--color-accent)]">
                                                        <div className="flex items-center gap-3">
                                                            <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(jury.name)}&background=0A2C3C&color=fff`} alt={jury.name} className="w-8 h-8 rounded-full" />
                                                            <div>
                                                                <div className="font-medium text-[var(--color-text-secondary)]">{jury.name}</div>
                                                                <div className="text-xs text-[var(--color-text-secondary)]">{jury.department}</div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <button onClick={() => toggleAssign(id)} className="p-2 rounded-md bg-white border border-[var(--color-accent)] text-[var(--color-text-secondary)] hover:bg-white/90" aria-label={`Unassign ${jury.name}`}>
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Juries list (hidden while add panel is open) */}
                {!showAddForm && (
                    <div className="ml-6 md:ml-12 lg:ml-20">
                        <div className="bg-[var(--color-secondary)] rounded-lg p-6 shadow-lg">
                            <div className="bg-white rounded-md p-3 h-56 overflow-y-auto border border-[var(--color-accent)]">
                                <div className="space-y-3">
                                    {singleSelectedId ? (
                                        (() => {
                                            const jury = juries.find(j => j.id === singleSelectedId);
                                            if (!jury) return <p className="text-sm text-[var(--color-text-secondary)]">Selected jury not found.</p>;
                                            return (
                                                <div className="bg-white/80 rounded-md p-3 flex items-center justify-between border border-[var(--color-accent)]">
                                                    <div className="flex items-center gap-3">
                                                        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(jury.name)}&background=0A2C3C&color=fff`} alt={jury.name} className="w-8 h-8 rounded-full" />
                                                        <div>
                                                            <h3 className="font-semibold text-[var(--color-text-secondary)]">{jury.name}</h3>
                                                            <p className="text-sm text-[var(--color-text-secondary)]">{jury.department}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <button onClick={() => toggleAssign(jury.id)} className="p-2 rounded-md bg-white border border-[var(--color-accent)] text-[var(--color-text-secondary)] hover:bg-white/90" aria-label={`Unassign ${jury.name}`}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })()
                                    ) : (
                                        juries.map((jury) => {
                                            const isAssigned = assignedIds.includes(jury.id);
                                            return (
                                                <div key={jury.id} className="bg-white/80 rounded-md p-3 flex items-center justify-between border border-[var(--color-accent)]">
                                                    <div className="flex items-center gap-3">
                                                        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(jury.name)}&background=0A2C3C&color=fff`} alt={jury.name} className="w-8 h-8 rounded-full" />
                                                        <div>
                                                            <h3 className="font-semibold text-[var(--color-text-secondary)]">{jury.name}</h3>
                                                            <p className="text-sm text-[var(--color-text-secondary)]">{jury.department}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <button onClick={() => toggleAssign(jury.id)} className="p-2 rounded-md bg-white border border-[var(--color-accent)] text-[var(--color-text-secondary)] hover:bg-white/90" aria-label={isAssigned ? `Unassign ${jury.name}` : `Assign ${jury.name}`}>
                                                            {isAssigned ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg> : <Plus size={16} />}
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-between items-center mt-4">
                                <div>
                                    {singleSelectedId && (
                                        <button onClick={clearSelection} className="bg-white border border-[var(--color-accent)] text-[var(--color-text-secondary)] px-3 py-1 rounded-md text-sm">Clear selection</button>
                                    )}
                                </div>
                                <div>
                                    <button className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-4 py-1.5 rounded-md text-sm font-medium">Done</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bottom navigation buttons */}
                <div className="flex justify-center gap-4 mt-8">
                    <button
                        onClick={handleBack}
                        className="bg-[var(--color-button-primary)] hover:bg-[var(--color-button-secondary)] text-white px-8 py-2 rounded-md font-medium"
                    >
                        Back
                    </button>
                    <button
                        onClick={handleSkip}
                        className="bg-[var(--color-button-primary)] hover:bg-[var(--color-button-secondary)] text-white px-8 py-2 rounded-md font-medium"
                    >
                        Skip
                    </button>
                    <button
                        onClick={handleNotifyJury}
                        className="bg-[var(--color-button-primary)] hover:bg-[var(--color-button-secondary)] text-white px-8 py-2 rounded-md font-medium"
                    >
                        Notify jury
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AssignJury;
