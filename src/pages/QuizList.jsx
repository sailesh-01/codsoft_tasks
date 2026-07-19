import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    const savedQuizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    setQuizzes(savedQuizzes);
  }, []);

  return (
    <div>
      <h2>Available Quizzes</h2>
      {quizzes.length === 0 ? (
        <p>No quizzes available right now. Be the first to create one!</p>
      ) : (
        quizzes.map((quiz) => (
          <div key={quiz.id} className="card flex-between">
            <div>
              <h3>{quiz.title}</h3>
              <p>{quiz.questions.length} questions</p>
            </div>
            <Link to={`/take-quiz/${quiz.id}`}>
              <button>Take Quiz</button>
            </Link>
          </div>
        ))
      )}
    </div>
  );
};

export default QuizList;
