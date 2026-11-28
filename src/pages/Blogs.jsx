
import "./Blogs.css";

const blogs = [
  {
    number: "01",
    title: "My Journey into Frontend Development",
    category: "MY JOURNEY",
    description:
      "How I started learning web development and building my skills from scratch.",
    date: "COMING SOON",
    symbol: "</>",
    readTime: "4 MIN READ",
  },
  {
    number: "02",
    title: "Understanding the World of React",
    category: "TECHNOLOGY",
    description:
      "Exploring components, props, state and the power of building user interfaces.",
    date: "COMING SOON",
    symbol: "{ }",
    readTime: "6 MIN READ",
  },
  {
    number: "03",
    title: "Designing Better Web Experiences",
    category: "CREATIVE DESIGN",
    description:
      "My thoughts on creating simple, attractive and user-friendly websites.",
    date: "COMING SOON",
    symbol: "✳",
    readTime: "5 MIN READ",
  },
];

function Blogs() {
  return (
    <section className="blogs-section" id="blogs">
      <div className="blogs-heading">
        <span className="section-label">THOUGHTS & IDEAS</span>
        <h2>Words & <span>Perspectives.</span></h2>
        <p>
          Sharing what I learn, explore and discover along my journey.
        </p>
      </div>

      <div className="blogs-list">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.number}>
            <div className="blog-number">{blog.number}</div>

            <div className="blog-preview">
              <span>{blog.symbol}</span>
              <div className="blog-preview-line"></div>
            </div>

            <div className="blog-details">
              <span className="blog-category">{blog.category}</span>
              <h3>{blog.title}</h3>
              <p>{blog.description}</p>

              <div className="blog-meta">
                <span className="blog-date">{blog.date}</span>
                <span className="blog-read-time">{blog.readTime}</span>
              </div>
            </div>

            <span className="blog-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
