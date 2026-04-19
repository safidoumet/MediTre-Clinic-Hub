import { blogs } from '../../data/blogs';
import { BlogContainer, BlogTitle, BlogGrid, BlogCard, BlogImage, BlogContent, BlogCategory, BlogDate, BlogAuthor, BlogFooter } from './BlogStyles';

const Blog = () => {
  return (
    <BlogContainer id="blog">
      <div className="container">
        <BlogTitle className="text-center mb-5">
          <h2>Latest Blog Posts</h2>
          <p>Stay informed with health tips and medical insights</p>
        </BlogTitle>
        <BlogGrid>
          {blogs.map((post) => (
            <BlogCard key={post.id}>
              <BlogImage>
                <img src={post.image} alt={post.title} />
              </BlogImage>
              <BlogContent>
                <BlogCategory>{post.category}</BlogCategory>
                <BlogDate>{post.date}</BlogDate>
                <h4>{post.title}</h4>
                <p>{post.excerpt}</p>
                <BlogFooter>
                  <BlogAuthor>By {post.author}</BlogAuthor>
                  <a href="#" style={{ color: '#0284c7', fontWeight: '600' }}>Read More →</a>
                </BlogFooter>
              </BlogContent>
            </BlogCard>
          ))}
        </BlogGrid>
      </div>
    </BlogContainer>
  );
};

export default Blog;

