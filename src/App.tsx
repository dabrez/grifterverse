import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import Feed from './components/Feed';
import TopGrifters from './components/TopGrifters';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="col-span-3">
            <ProfileCard />
          </div>

          {/* Main Feed */}
          <div className="col-span-6">
            <Feed />
          </div>

          {/* Right Sidebar */}
          <div className="col-span-3">
            <TopGrifters />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
