export const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612c075?w=100&h=100&fit=crop&crop=face"
  }
];

export const communities = [
  {
    id: 1,
    name: "Tech Enthusiasts",
    description: "A community for technology lovers and innovators",
    type: "public",
    memberCount: 15420,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=200&fit=crop",
    category: "Technology"
  },
  {
    id: 2,
    name: "Design Collective",
    description: "Where creativity meets functionality",
    type: "private",
    memberCount: 8932,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=200&fit=crop",
    category: "Design"
  },
  {
    id: 3,
    name: "Startup Hub",
    description: "Entrepreneurs and startup enthusiasts unite",
    type: "public",
    memberCount: 12483,
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=200&fit=crop",
    category: "Business"
  }
];

export const posts = [
  {
    id: 1,
    communityId: 1,
    userId: 1,
    type: "post",
    title: "The Future of AI in Web Development",
    content: "Artificial Intelligence is revolutionizing how we build web applications. From automated code generation to intelligent user experiences, AI is reshaping our industry.",
    images: [
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop"
    ],
    videoUrl: "https://www.youtube.com/watch?v=JMUxmLyrhSk",
    likes: 142,
    comments: 23,
    createdAt: "2025-08-24T10:30:00Z"
  },
  {
    id: 2,
    communityId: 1,
    userId: 2,
    type: "poll",
    title: "Which JavaScript framework do you prefer for 2025?",
    content: "With so many options available, what's your go-to framework?",
    options: [
      { id: 1, text: "React", votes: 245 },
      { id: 2, text: "Vue.js", votes: 132 },
      { id: 3, text: "Angular", votes: 89 },
      { id: 4, text: "Svelte", votes: 67 }
    ],
    totalVotes: 533,
    likes: 89,
    comments: 45,
    createdAt: "2025-08-24T08:15:00Z"
  },
  {
    id: 3,
    communityId: 1,
    userId: 1,
    type: "event",
    title: "Web Development Conference 2025",
    content: "Join us for the biggest web development conference of the year! Amazing speakers, networking opportunities, and the latest tech trends.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    date: "2025-09-15T09:00:00Z",
    location: "San Francisco, CA",
    going: 234,
    notGoing: 45,
    maybe: 67,
    likes: 178,
    comments: 34,
    createdAt: "2025-08-23T14:20:00Z"
  }
];

export const comments = [
  {
    id: 1,
    postId: 1,
    userId: 2,
    content: "Great insights! AI is definitely changing the game. I've been experimenting with GitHub Copilot and it's amazing.",
    likes: 12,
    createdAt: "2025-08-24T11:45:00Z"
  },
  {
    id: 2,
    postId: 1,
    userId: 1,
    content: "Thanks! Yes, GitHub Copilot is just the beginning. Wait until you see what's coming next.",
    likes: 8,
    createdAt: "2025-08-24T12:10:00Z"
  }
];
