import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="card text-center" style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Welcome to Online Quiz Maker</h2>
      <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>Create, share, and take quizzes easily!</p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Link to="/quizzes">
          <button>Browse Quizzes</button>
        </Link>
        {user ? (
          <Link to="/create-quiz">
            <button>Create a Quiz</button>
          </Link>
        ) : (
          <Link to="/register">
            <button>Sign Up to Create</button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Home;
