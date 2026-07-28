import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function AddSnippetForm({ onSnippetAdded }) {
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [tags, setTags] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newSnippet = {
      title,
      code,
      language,
      tags: tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag),
      description
    };

    try {
      const response = await fetch(`${API_URL}/api/snippets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newSnippet)
      });

      if (response.ok) {
        // Clear the form
        setTitle('');
        setCode('');
        setLanguage('javascript');
        setTags('');
        setDescription('');

        // Refresh snippets list
        if (onSnippetAdded) {
          onSnippetAdded();
        }

        alert('Snippet added successfully!');
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to add snippet.');
      }
    } catch (error) {
      console.error('Error adding snippet:', error);
      alert('Server error. Please try again.');
    }
  };

  return (
    <form className="add-snippet-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Snippet title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="javascript">JavaScript</option>
        <option value="python">Python</option>
        <option value="html">HTML</option>
        <option value="css">CSS</option>
        <option value="java">Java</option>
        <option value="cpp">C++</option>
        <option value="typescript">TypeScript</option>
      </select>

      <textarea
        placeholder="Paste your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={8}
        required
      />

      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="Tags (comma-separated, e.g. react, hooks, state)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <button type="submit">
        Save Snippet
      </button>
    </form>
  );
}

export default AddSnippetForm;