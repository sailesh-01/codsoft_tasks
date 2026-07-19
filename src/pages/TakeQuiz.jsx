import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const TakeQuiz = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const foundQuiz = quizzes.find(q => q.id === quizId);
    if (foundQuiz) {
      setQuiz(foundQuiz);
      setSelectedAnswers(new Array(foundQuiz.questions.length).fill(null));
    }
  }, [quizId]);

  if (!quiz) {
    return <div>Loading quiz or quiz not found...</div>;
  }

  const handleSelectOption = (index) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = index;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateScore();
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let newScore = 0;
    quiz.questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.correctIndex) {
        newScore += 1;
      }
    });
    setScore(newScore);
  };

  if (showResults) {
    return (
      <div className="card text-center">
        <h2>Quiz Results: {quiz.title}</h2>
        <div style={{ fontSize: '2rem', margin: '2rem 0', fontWeight: 'bold' }}>
          You scored {score} out of {quiz.questions.length}!
        </div>
        
        <div style={{ textAlign: 'left', marginTop: '2rem' }}>
          <h3>Review Answers:</h3>
          {quiz.questions.map((q, i) => (
            <div key={i} className="card" style={{ marginTop: '1rem' }}>
              <p><strong>Q: {q.text}</strong></p>
              <p>Your Answer: {selectedAnswers[i] !== null ? q.options[selectedAnswers[i]] : 'None'}</p>
              <p>Correct Answer: {q.options[q.correctIndex]}</p>
              {selectedAnswers[i] === q.correctIndex ? (
                <p className="success">Correct!</p>
              ) : (
                <p className="error">Incorrect.</p>
              )}
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: '2rem' }}>
          <button onClick={() => navigate('/quizzes')}>Back to Quizzes</button>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];

  return (
    <div className="card">
      <h2>{quiz.title}</h2>
      <p style={{ marginBottom: '2rem' }}>Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
      
      <div className="form-group mb-1">
        <h3>{currentQuestion.text}</h3>
        <div className="mt-2">
          {currentQuestion.options.map((opt, i) => (
            <label key={i} className="option-label">
              <input 
                type="radio" 
                name="quiz-option" 
                checked={selectedAnswers[currentQuestionIndex] === i}
                onChange={() => handleSelectOption(i)}
              />
              {opt}
            </label>
          ))}
        </div>
      </div>

      <div className="flex-between mt-2">
        <button 
          onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
          disabled={currentQuestionIndex === 0}
        >
          Previous
        </button>
        <button 
          onClick={handleNext}
          disabled={selectedAnswers[currentQuestionIndex] === null}
          style={{ backgroundColor: '#000', color: '#fff' }}
        >
          {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default TakeQuiz;
