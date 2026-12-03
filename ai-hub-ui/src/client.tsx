import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// HashRouter (URLs look like .../#/models/xxx) so deep links and page refreshes work on GitHub
// Pages, which cannot rewrite unknown paths to index.html like a normal SPA host.
import { HashRouter } from 'react-router-dom';
import App from './App';
import { ModelsContextProvider } from './context/modelContext';

const queryClient = new QueryClient();

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <QueryClientProvider client={queryClient}>
      <ModelsContextProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </ModelsContextProvider>
    </QueryClientProvider>,
  );
}
