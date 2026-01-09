import { useState, useEffect } from 'react';
import 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import Editor from 'react-simple-code-editor';
import axios from 'axios';
import Markdown from 'react-markdown';
import './App.css';

function App() {
  const [code, setCode] = useState(`function sum() {
  return 1 + 1;
}`);
  const [review, setReview] = useState(``);

  useEffect(() => {
    window.Prism && window.Prism.highlightAll();
  }, [code]);

async function reviewCode() {
  const response = await axios.post('http://localhost:3000/ai/get-review', { code });
  console.log("Review response:", response.data); //
  setReview(response.data.response); // 
}


  return (
    <>
      <main>
        <div className="left">
          <div className="code">Code</div>
          <div onClick={reviewCode} className="review">Review</div>
          <Editor
            value={code}
            onValueChange={newCode => setCode(newCode)}
            highlight={(code) =>
              window.Prism?.highlight(code, window.Prism.languages?.javascript, 'javascript') || code
            }
            padding={10}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 14,
              backgroundColor: "#2d2d2d",
              color: "#f8f8f2",
              borderRadius: "8px",
              marginTop: "1rem"
            }}
          />
        </div>
        <div 
        className="right"><Markdown>{review}</Markdown>
        </div>
      </main>
    </>
  );
}

export default App;
