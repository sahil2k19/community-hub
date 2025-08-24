import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { communities, posts } from '../data/dummyData';
import PostCard from '../components/posts/PostCard';
import { Users, Lock, Globe, UserPlus, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

const Community = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showJoinModal, setShowJoinModal] = useState(false);
  
  const community = communities.find(c => c.id === parseInt(id));
  const communityPosts = posts.filter(p => p.communityId === parseInt(id));

  if (!community) {
    return <div>Community not found</div>;
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  const isPrivate = community.type === 'private';

  const handleJoinRequest = () => {
    if (isPrivate) {
      setShowJoinModal(true);
    } else {
      // Handle public community join
      alert('Successfully joined the community!');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Communities</span>
      </button>

      {/* Community Header */}
      <div className="card mb-8">
        <div className="relative">
          <img
            src={community.image}
            alt={community.name}
            className="w-full h-64 object-cover rounded-lg"
          />
          <div className="absolute top-4 right-4">
            {isPrivate ? (
              <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
                <Lock className="h-4 w-4" />
                <span>Private</span>
              </div>
            ) : (
              <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
                <Globe className="h-4 w-4" />
                <span>Public</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{community.name}</h1>
              <p className="text-gray-600 mt-2">{community.description}</p>
            </div>
            
            <button
              onClick={handleJoinRequest}
              className="btn-primary flex items-center space-x-2 whitespace-nowrap"
            >
              <UserPlus className="h-4 w-4" />
              <span>{isPrivate ? 'Request to Join' : 'Join Community'}</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{community.memberCount.toLocaleString()} members</span>
            </div>
            <div className="bg-gray-100 px-2 py-1 rounded">
              {community.category}
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      {isPrivate ? (
        <div className="card text-center py-12">
          <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Private Community</h3>
          <p className="text-gray-600 mb-6">
            This is a private community. You need to request access to view posts and participate.
          </p>
          <button
            onClick={handleJoinRequest}
            className="btn-primary"
          >
            Request Access
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {communityPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
          
          {communityPosts.length === 0 && (
            <div className="card text-center py-12">
              <p className="text-gray-500">No posts yet. Be the first to share something!</p>
            </div>
          )}
        </div>
      )}

      {/* Join Request Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Request to Join</h3>
            <p className="text-gray-600 mb-4">
              Send a request to join "{community.name}". The community admins will review your request.
            </p>
            <textarea
              placeholder="Tell them why you'd like to join (optional)"
              className="w-full border border-gray-300 rounded-lg p-3 mb-4 h-24 resize-none"
            />
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowJoinModal(false);
                  alert('Join request sent!');
                }}
                className="btn-primary flex-1"
              >
                Send Request
              </button>
              <button
                onClick={() => setShowJoinModal(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
