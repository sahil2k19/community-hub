import { Users, Lock, Globe } from 'lucide-react';

const CommunityCard = ({ community, onClick }) => {
  const formatMemberCount = (count) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div
      onClick={() => onClick(community)}
      className="card hover:shadow-lg transition-all duration-200 cursor-pointer group"
    >
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={community.image}
          alt={community.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute top-3 right-3">
          {community.type === 'private' ? (
            <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
              <Lock className="h-3 w-3" />
              <span>Private</span>
            </div>
          ) : (
            <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
              <Globe className="h-3 w-3" />
              <span>Public</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
            {community.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{community.category}</p>
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-2">
          {community.description}
        </p>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center space-x-1 text-gray-500">
            <Users className="h-4 w-4" />
            <span className="text-sm">{formatMemberCount(community.memberCount)} members</span>
          </div>
          
          <button className="text-primary-500 hover:text-primary-600 text-sm font-medium transition-colors">
            View Community →
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityCard;
