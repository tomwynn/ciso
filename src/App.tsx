import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DomainPage } from './pages/DomainPage';
import { ResourcePage } from './pages/ResourcePage';
import { useRoute } from './useRoute';

function App() {
  const route = useRoute();

  return (
    <div id="top" className="min-h-screen">
      <Nav />
      {route.kind === 'home' && <HomePage />}
      {route.kind === 'domain' && <DomainPage id={route.id} />}
      {route.kind === 'resource' && (
        <ResourcePage domainId={route.domainId} resourceId={route.resourceId} />
      )}
      <Footer />
    </div>
  );
}

export default App;
