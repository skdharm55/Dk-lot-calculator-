import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface NotesProps {
  onBack: () => void;
}

const Notes: React.FC<NotesProps> = ({ onBack }) => {
  const [savedNotes, setSavedNotes] = useLocalStorage<string>('userNotes', '');
  const [currentNote, setCurrentNote] = useState<string>(savedNotes);
  const [saveStatus, setSaveStatus] = useState<string>('');

  const handleSave = () => {
    setSavedNotes(currentNote);
    setSaveStatus('Saved successfully!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleClear = () => {
    setCurrentNote('');
    setSavedNotes('');
    setSaveStatus('Notes cleared.');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 w-full">
      <div className="w-full max-w-2xl h-[70vh] flex flex-col bg-gray-900/50 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 md:p-8 box-glow relative">
        <button onClick={onBack} className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors text-sm">
          <i className="fas fa-arrow-left mr-2"></i>Back
        </button>
        <h2 className="text-2xl font-bold text-center text-yellow-400 text-glow mb-6">Notes</h2>
        
        <textarea
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Type your notes here..."
          className="flex-grow w-full bg-gray-800/50 border border-yellow-500/50 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 input-glow resize-none"
        />
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-green-400 h-5">{saveStatus}</span>
          <div className="flex items-center gap-4">
            <button onClick={handleClear} className="px-4 py-2 bg-red-700/80 rounded-md hover:bg-red-600/80 transition-colors">Clear All</button>
            <button onClick={handleSave} className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-md hover:opacity-90 transition-opacity btn-glow">Save Notes</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notes;