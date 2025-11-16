import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SDGPage } from './pages/SDGPage';
import { ParkPage } from './pages/ParkPage';
import { FeedbackPage } from './pages/FeedbackPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'Clean & Green - Taman Tasik Kuala Nerus',
      sdgs: 'SDG Education - Clean & Green',
      park: 'Park Information - Clean & Green',
      feedback: 'Community Feedback - Clean & Green',
    };
    document.title = titles[currentPage] || titles.home;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'sdgs':
        return <SDGPage />;
      case 'park':
        return <ParkPage />;
      case 'feedback':
        return <FeedbackPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;
