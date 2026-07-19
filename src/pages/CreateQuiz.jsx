import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const CreateQuiz = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([
    { text: '', options: ['', ''], correctIndex: 0 }
  ]);
  const [error, setError] = useState('');

  if (!user) {
    return <div className="error">You must be logged in to create a quiz.</div>;
  }

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...questions];
    newQuestions[index][field] = value;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = value;
    setQuestions(newQuestions);
  };

  const addOption = (qIndex) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options.push('');
    setQuestions(newQuestions);
  };

  const addQuestion = () => {
    setQuestions([...questions, { text: '', options: ['', ''], correctIndex: 0 }]);
  };

  const removeQuestion = (index) => {
    if (questions.length > 1) {
      const newQuestions = [...questions];
      newQuestions.splice(index, 1);
      setQuestions(newQuestions);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) {
      setError('Quiz title is required');
      return;
    }

    // Validation
    for (let q of questions) {
      if (!q.text) {
        setError('All questions must have text');
        return;
      }
      for (let o of q.options) {
        if (!o) {
          setError('All options must have text');
          return;
        }
      }
    }

    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const newQuiz = {
      id: Date.now().toString(),
      creatorId: user.username,
      title,
      questions
    };
    quizzes.push(newQuiz);
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    
    navigate('/quizzes');
  };

  return (
    <div>
      <h2>Create a New Quiz</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-1">
          <label>Quiz Title</label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="e.g. JavaScript Basics"
          />
        </div>

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="card">
            <div className="flex-between">
              <h3>Question {qIndex + 1}</h3>
              {questions.length > 1 && (
                <button type="button" onClick={() => removeQuestion(qIndex)}>Remove</button>
              )}
            </div>
            
            <div className="form-group">
              <label>Question Text</label>
              <input 
                type="text" 
                value={q.text} 
                onChange={(e) => handleQuestionChange(qIndex, 'text', e.target.value)} 
              />
            </div>

            <div className="mt-2">
              <label>Options (Select the correct one via the radio button)</label>
              {q.options.map((opt, oIndex) => (
                <div key={oIndex} className="form-group" style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <input 
                    type="radio" 
                    name={`correct-${qIndex}`} 
                    checked={q.correctIndex === oIndex}
                    onChange={() => handleQuestionChange(qIndex, 'correctIndex', oIndex)}
                  />
                  <input 
                    type="text" 
                    value={opt} 
                    onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)} 
                    style={{ flex: 1 }}
                  />
                </div>
              ))}
              <button type="button" onClick={() => addOption(qIndex)} style={{ marginTop: '0.5rem' }}>+ Add Option</button>
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="button" onClick={addQuestion}>+ Add Question</button>
          <button type="submit" style={{ backgroundColor: '#000', color: '#fff' }}>Save Quiz</button>
        </div>
      </form>
    </div>
  );
};

export default CreateQuiz;
