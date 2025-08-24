import { Heart, MessageCircle, Calendar, MapPin, TrendingUp } from 'lucide-react';
import { users } from '../../data/dummyData';

const PostCard = ({ post }) => {
  const author = users.find(user => user.id === post.userId);
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderPostContent = () => {
    if (post.type === 'poll') {
      return (
        <div className="space-y-4">
          <div className="space-y-3">
            {post.options.map((option) => (
              <div key={option.id} className="relative">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-primary-300 cursor-pointer transition-colors">
                  <span className="text-sm font-medium">{option.text}</span>
                  <span className="text-xs text-gray-500">{option.votes} votes</span>
                </div>
                <div
                  className="absolute bottom-0 left-0 h-1 bg-primary-500 rounded-full transition-all"
                  style={{ width: `${(option.votes / post.totalVotes) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <TrendingUp className="h-4 w-4" />
            <span>{post.totalVotes} total votes</span>
          </div>
        </div>
      );
    }

    if (post.type === 'event') {
      return (
        <div className="space-y-4">
          {post.image && (
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 object-cover rounded-lg"
            />
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2 text-sm">
              <div className="bg-green-100 p-2 rounded-full">
                <span className="text-green-600 font-semibold">{post.going}</span>
              </div>
              <span className="text-gray-600">Going</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="bg-yellow-100 p-2 rounded-full">
                <span className="text-yellow-600 font-semibold">{post.maybe}</span>
              </div>
              <span className="text-gray-600">Maybe</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="bg-red-100 p-2 rounded-full">
                <span className="text-red-600 font-semibold">{post.notGoing}</span>
              </div>
              <span className="text-gray-600">Not Going</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
            </div>
            {post.location && (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{post.location}</span>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {post.images && post.images.length > 0 && (
          <div className={`grid gap-2 ${post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {post.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Post image ${index + 1}`}
                className="w-full h-64 object-cover rounded-lg"
              />
            ))}
          </div>
        )}
        {post.videoUrl && (
          <div className="aspect-video">
            <iframe
              src={post.videoUrl.replace('watch?v=', 'embed/')}
              className="w-full h-full rounded-lg"
              allowFullScreen
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="card space-y-4">
      {/* Author Info */}
      <div className="flex items-center space-x-3">
        <img
          src={author?.avatar}
          alt={author?.name}
          className="h-10 w-10 rounded-full"
        />
        <div className="flex-1">
          <h4 className="font-medium text-gray-900">{author?.name}</h4>
          <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
        </div>
      </div>

      {/* Post Content */}
      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">{post.title}</h2>
        <p className="text-gray-700">{post.content}</p>
        {renderPostContent()}
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
        <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
          <Heart className="h-5 w-5" />
          <span className="text-sm">{post.likes}</span>
        </button>
        <button className="flex items-center space-x-2 text-gray-500 hover:text-primary-500 transition-colors">
          <MessageCircle className="h-5 w-5" />
          <span className="text-sm">{post.comments}</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;
