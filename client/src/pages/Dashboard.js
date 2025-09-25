import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Quest from '../components/Quest';
import Header from '../components/Header';

const Dashboard = () => {
  const navigate = useNavigate();

  // This effect protects the route
  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/login');
    }
  }, [navigate]);

  // State for the dashboard functionality
  const [quests, setQuests] = useState([]);
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterLevel, setFilterLevel] = useState('All');

  // Mock data for badges
  const earnedBadges = [
    { name: 'Budgeting Pro', icon: '📊', description: 'Mastered the art of budgeting.' },
    { name: 'Savings Starter', icon: '🏦', description: 'Completed your first savings quest.' }
  ];

  // This effect fetches the quest data
  useEffect(() => {
    const fetchQuests = async () => {
      try {
        const { data } = await axios.get('/api/quests');
        setQuests(data);
      } catch (error) {
        console.error('Error fetching quests:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuests();
  }, []);

  const filteredQuests = quests.filter(quest => {
    if (filterLevel === 'All') return true;
    if (filterLevel === 'Beginner') return quest.level === 1;
    if (filterLevel === 'Intermediate') return quest.level === 2;
    if (filterLevel === 'Advanced') return quest.level >= 3;
    return true;
  });

  if (selectedQuest) {
    return <Quest quest={selectedQuest} onBack={() => setSelectedQuest(null)} />;
  }

  return (
    <>
      <Header />
      <main>
        <div className="badges-section">
          <h2>My Badges</h2>
          <div className="badges-container">
            {earnedBadges.map(badge => (
              <div key={badge.name} className="badge">
                <span className="badge-icon">{badge.icon}</span>
                <div className="badge-info">
                  <strong>{badge.name}</strong>
                  <p>{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="filter-buttons">
          <button onClick={() => setFilterLevel('All')} className={filterLevel === 'All' ? 'active' : ''}>All</button>
          <button onClick={() => setFilterLevel('Beginner')} className={filterLevel === 'Beginner' ? 'active' : ''}>Beginner</button>
          <button onClick={() => setFilterLevel('Intermediate')} className={filterLevel === 'Intermediate' ? 'active' : ''}>Intermediate</button>
          <button onClick={() => setFilterLevel('Advanced')} className={filterLevel === 'Advanced' ? 'active' : ''}>Advanced</button>
        </div>

        <div className="dashboard-container">
          {loading ? (
            <p className="loading-text">Loading quests...</p>
          ) : (
            filteredQuests.map((quest, index) => (
              <div
                key={quest._id}
                className="quest-card"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedQuest(quest)}
              >
                <h3>{quest.title}</h3>
                <p>{quest.description}</p>
                <span className={`level-badge level-${quest.level}`}>Level: {quest.level}</span>
              </div>
            ))
          )}
        </div>
      </main>
    </>
  );
};

export default Dashboard;