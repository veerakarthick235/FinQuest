import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Quest = ({ quest, onBack }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(quest.questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    // This function is now defined inside the effect
    const calculateScore = () => {
      return answers.filter(a => a && a.isCorrect).length;
    };

    const submitScore = async () => {
      if (showResult) {
        try {
          const finalScore = calculateScore();
          const userId = 'player1'; 
          await axios.post('/api/users/progress', { userId, score: finalScore });
          console.log('Score submitted successfully!');
        } catch (error) {
          console.error('Failed to submit score', error);
        }
      }
    };
    submitScore();
  }, [showResult, answers]); // The dependency array is now correct

  const handleBackToDashboard = () => {
    window.location.href = '/';
  };

  const handleAnswerClick = (answer) => {
    if (answers[currentQuestionIndex] !== null) return;

    const isCorrect = answer === currentQuestion.correctAnswer;
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = { answer, isCorrect };
    setAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quest.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const currentQuestion = quest.questions[currentQuestionIndex];
  const answeredQuestions = answers.filter(a => a !== null).length;
  const progressPercentage = (answeredQuestions / quest.questions.length) * 100;

  const getButtonClass = (answer) => {
    const currentAnswer = answers[currentQuestionIndex];
    if (!currentAnswer) return 'answer-btn';
    if (answer === currentQuestion.correctAnswer) return 'answer-btn correct';
    if (answer === currentAnswer.answer) return 'answer-btn incorrect';
    return 'answer-btn disabled';
  };

  const getSidebarItemClass = (index) => {
    if (answers[index] === null) {
        return index === currentQuestionIndex ? 'sidebar-item current' : 'sidebar-item';
    }
    return answers[index].isCorrect ? 'sidebar-item correct' : 'sidebar-item incorrect';
  };
  
  const getResultMessage = () => {
      const finalScore = answers.filter(a => a && a.isCorrect).length;
      const percentage = (finalScore / quest.questions.length) * 100;
      if (percentage === 100) return "Perfect score! You're a financial whiz! 🏆";
      if (percentage >= 70) return "Great job! You're well on your way. 👍";
      return "Good start! Keep learning and you'll be an expert. 🧠";
  }

  if (showResult) {
    const finalScore = answers.filter(a => a && a.isCorrect).length;
    return (
      <div className="quest-modal result-screen">
        <h2>Quest Complete!</h2>
        <p className="result-score">Your Score: {finalScore} / {quest.questions.length}</p>
        <p className="result-message">{getResultMessage()}</p>
        <button onClick={handleBackToDashboard} className="primary-button">Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="quest-container">
      <div className="quest-sidebar">
        <h3>Questions</h3>
        <div className="sidebar-grid">
            {quest.questions.map((_, index) => (
                <div key={index} className={getSidebarItemClass(index)} onClick={() => setCurrentQuestionIndex(index)}>
                    {index + 1}
                </div>
            ))}
        </div>
      </div>
      <div className="quest-main">
        <div className="progress-bar">
          <div className="progress-bar-inner" style={{ width: `${progressPercentage}%` }}></div>
        </div>
        <h2>{quest.title}</h2>
        <p className="question-counter">Question {currentQuestionIndex + 1} of {quest.questions.length}</p>
        <div className="question-block">
          <h4>{currentQuestion.questionText}</h4>
          <div className="answer-options">
            {currentQuestion.answerOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerClick(option)}
                className={getButtonClass(option)}
                disabled={answers[currentQuestionIndex] !== null}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {answers[currentQuestionIndex] && (
          <div className="feedback-section">
            <button onClick={handleNextQuestion} className="primary-button">
              {currentQuestionIndex < quest.questions.length - 1 ? 'Next Question →' : 'Finish Quest'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quest;