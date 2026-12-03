import React from 'react';
import AppRoute from './routes/AppRouter';
import './index.css';

//react functional returns the whole app along with routes.
const App: React.FC = () => {
  return <AppRoute />;
};
export default App;
