import { useState, useEffect } from 'react';
import SnippetList from './components/SnippetList';
import AddSnippetForm from './components/AddSnippetForm';
import './App.css';

// API URL with fallback for local development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  // Hardcoded sample snippets to test the UI
   const [snippets, setSnippets] = useState([]);
     const [showForm, setShowForm] = useState(false);

  // Fetch snippets from the API
  const fetchSnippets = async () => {
    try {
      const response = await fetch(`${API_URL}/api/snippets`);
      const data = await response.json();
      setSnippets(data);
    } catch (error) {
      console.error('Error fetching snippets:', error);
    }
  };

  // Load snippets when the component first renders
  useEffect(() => {
    fetchSnippets();
  }, []);
  
    const handleSnippetAdded = () => {
    fetchSnippets();
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/api/snippets/${id}`, { method: 'DELETE' });
      fetchSnippets();
    } catch (error) {
      console.error('Error deleting snippet:', error);
    }
  };

   return (
    <div className="app">
      <header className="app-header">
        <h1>Code Snippet Vault</h1>
        <button
          className="add-button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Snippet'}
        </button>
      </header>
      {showForm && <AddSnippetForm onSnippetAdded={handleSnippetAdded} />}
      <SnippetList snippets={snippets} onDelete={handleDelete} />
    </div>
  );
}

export default App;