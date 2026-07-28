import SnippetCard from './SnippetCard';

// Displays the full list of snippets or an empty-state message
function SnippetList({ snippets, onDelete }) {
  if (snippets.length === 0) {
    return <p className="empty-message">No snippets yet. Add your first one!</p>;
  }

  return (
    <div className="snippet-list">
      {snippets.map((snippet) => (
        <SnippetCard key={snippet._id} snippet={snippet} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default SnippetList;