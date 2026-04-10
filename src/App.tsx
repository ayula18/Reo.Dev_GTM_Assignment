import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GeneratorDashboard from './pages/GeneratorDashboard';
import OnePagerView from './pages/OnePagerView';
import { injectMockOnePager } from './utils/mockData';

// Inject / refresh mock data for testing (development only)
if (import.meta.env.DEV) {
  injectMockOnePager();
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GeneratorDashboard />} />
        <Route path="/onepager/:slug" element={<OnePagerView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
