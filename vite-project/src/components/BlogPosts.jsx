import React from 'react';
import './BlogPosts.css';

const posts = [
  {
    title: 'Mountain Escapes',
    image: '/mountain.jpg',
    description: 'Discover peace and beauty in the world\'s most scenic mountains.',
  },
  {
    title: 'Beach Paradise',
    image: '/beach.jpg',
    description: 'Relax in the crystal-clear waters and golden sands.',
  },
  {
    title: 'City Adventures',
    image: '/travel city.jpg',
    description: 'Experience the hustle, culture, and food of global cities.',
  },
];

const BlogPosts = () => {
  return (
    <section id="blog" className="blog-section">
      <h2>Latest Travel Posts</h2>
      <div className="blog-posts">
        {posts.map((post, index) => (
          <div className="post" key={index}>
            <img src={post.image} alt={post.title} />
            <h3>{post.title}</h3>
            <p>{post.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogPosts;
