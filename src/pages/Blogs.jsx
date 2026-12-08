
import "./Blogs.css";

const blogs = [
  {
    number: "01",
    title: "A Little About Me: The Person Behind the Code",
    category: "PERSONAL STORY",
    description:
      "A little about my school-day memories, creativity, music, and the interests that shaped who I am today.",
    date: "DEC 2026",
    symbol: (
      <img
        src="/src/assets/about.jpg"
        alt="About"
        className="blog-symbol-image"
      />
    ),
    readTime: "4 MIN READ",
    url: "https://hemamaliniabout.blogspot.com/2026/12/a-little-about-me-person-behind-code.html",
  },
  {
    number: "02",
    title: "My Journey into Frontend Development",
    category: "MY JOURNEY",
    description:
      "How my interest in computers and design led me to frontend development and exploring UI/UX.",
    date: "DEC 2026",
    symbol: (
      <img
        src="/src/assets/journey.jpeg"
        alt="Journey"
        className="blog-symbol-image"
      />
    ),
    readTime: "4 MIN READ",
    url: "https://hemamaliniabout.blogspot.com/2026/12/my-journey-into-frontend-development.html",
  },
];

function Blogs() {
  return (
    <section className="blogs-section" id="blogs">
      <div className="blogs-heading">
        <span className="section-label">
          THOUGHTS & IDEAS
        </span>

        <h2>
          Words & <span>Perspectives.</span>
        </h2>

        <p>
          Sharing what I learn, explore and discover along my journey.
        </p>
      </div>

      <div className="blogs-list">
        {blogs.map((blog) => (
          <a
            className="blog-card"
            key={blog.number}
            href={blog.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read ${blog.title}`}
          >
            <div className="blog-number">
              {blog.number}
            </div>

            <div className="blog-preview">
              <span>{blog.symbol}</span>
              <div className="blog-preview-line"></div>
            </div>

            <div className="blog-details">
              <span className="blog-category">
                {blog.category}
              </span>

              <h3>{blog.title}</h3>

              <p>{blog.description}</p>

              <div className="blog-meta">
                <span className="blog-date">
                  {blog.date}
                </span>

                <span className="blog-read-time">
                  {blog.readTime}
                </span>
              </div>

              <span className="blog-read-link">
                Read Article <span aria-hidden="true">↗</span>
              </span>
            </div>

            <span className="blog-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
