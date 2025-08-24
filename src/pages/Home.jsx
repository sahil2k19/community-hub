import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { communities } from '../data/dummyData';
import CommunityCard from '../components/community/CommunityCard';
import { Search, Filter, TrendingUp, Plus } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Technology', 'Design', 'Business'];

  const filteredCommunities = communities.filter(community => {
    const matchesSearch = community.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         community.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || community.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCommunityClick = (community) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/community/${community.id}`);
  };

  return (
    <div className="w-full">
      <div className={`
        max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8
        ${user ? 'pt-6' : ''}
      `}>
        {/* Hero Section - Different for logged in users */}
        {!user ? (
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Discover Amazing <span className="text-primary-500">Communities</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with like-minded people, share your passion, and build meaningful relationships
            </p>
          </div>
        ) : (
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user.name}! 👋</h1>
                <p className="text-gray-600 mt-1">Discover new communities and connect with your interests</p>
              </div>
              <button className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Create Community</span>
              </button>
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search communities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats - Only show for non-logged in users */}
        {!user && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-6 text-white">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8" />
                <div>
                  <h3 className="text-2xl font-bold">{communities.length}</h3>
                  <p className="text-primary-100">Active Communities</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8" />
                <div>
                  <h3 className="text-2xl font-bold">
                    {communities.reduce((acc, c) => acc + c.memberCount, 0).toLocaleString()}
                  </h3>
                  <p className="text-green-100">Total Members</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8" />
                <div>
                  <h3 className="text-2xl font-bold">24/7</h3>
                  <p className="text-purple-100">Community Support</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Communities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommunities.map(community => (
            <CommunityCard
              key={community.id}
              community={community}
              onClick={handleCommunityClick}
            />
          ))}
        </div>

        {filteredCommunities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No communities found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
