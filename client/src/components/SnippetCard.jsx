import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Renders a single snippet card with syntax-highlighted code
function SnippetCard({ snippet, onDelete }) {
  return (
    <div className="snippet-card">
      <div className="snippet-header">
        <h3>{snippet.title}</h3>
        <div className="snippet-actions">
          <span className="language-badge">{snippet.language}</span>
          <button className="delete-button" onClick={() => onDelete(snippet._id)}>
            Delete
          </button>
        </div>
      </div>
            {snippet.description && <p className="snippet-description">{snippet.description}</p>}
      {/* Syntax-highlighted code display */}
      <SyntaxHighlighter language={snippet.language} style={oneDark}>
        {snippet.code}
      </SyntaxHighlighter>
      {snippet.tags && snippet.tags.length > 0 && (
        <div className="snippet-tags">
          {snippet.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default SnippetCard;