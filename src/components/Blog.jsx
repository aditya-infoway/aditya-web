const blogs = [
  {
    id: 1,
    title: "How I Learned Web Design",
    desc: "My journey learning web design through mistakes, practice, and real projects.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    date: "Jan 09, 2026",
    readingTime: "6 min read",
  },
  {
    id: 2,
    title: "Why Simple UI Works Better",
    desc: "Thoughts on clean design, spacing, and why less is often more.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
    date: "Jan 02, 2026",
    readingTime: "5 min read",
  },
  {
    id: 3,
    title: "Mistakes Beginners Make in CSS",
    desc: "Common CSS mistakes I made and how you can avoid them.",
    image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
    date: "Dec 28, 2025",
    readingTime: "4 min read",
  },
  {
    id: 4,
    title: "Responsive Design Tips",
    desc: "Simple techniques to make your layouts work perfectly on any device.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    date: "Dec 20, 2025",
    readingTime: "5 min read",
  },
];

const Blog = () => {
  const featuredBlog = blogs[0];
  const otherBlogs = blogs.slice(1, 4); 

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
     
      <div className="mb-12 max-w-2xl">
        <h1 className="text-4xl font-semibold mb-4 text-[#013b4f]">Blog</h1>
        <p className="text-[#013b4f] text-lg">
          Notes, lessons, and thoughts about learning, building, and keeping things simple.
        </p>
      </div>

      
      <div className="mb-16 cursor-pointer group">
        <div className="overflow-hidden rounded-lg">
          <img
            src={featuredBlog.image}
            alt={featuredBlog.title}
            className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="mt-4">
          <p className="text-gray-500 text-sm mb-1">{featuredBlog.date} • {featuredBlog.readingTime}</p>
          <h2 className="text-3xl font-semibold group-hover:underline underline-offset-4">
            {featuredBlog.title}
          </h2>
          <p className="text-gray-600 mt-2">{featuredBlog.desc}</p>
        </div>
      </div>

      
      <div className="grid gap-10 md:grid-cols-3">
        {otherBlogs.map((blog) => (
          <div
            key={blog.id}
            className="cursor-pointer group flex flex-col overflow-hidden rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-gray-500 text-sm mb-1">{blog.date} • {blog.readingTime}</p>
              <h3 className="text-xl font-semibold mb-2 group-hover:underline underline-offset-4">
                {blog.title}
              </h3>
              <p className="text-gray-600 flex-1 mb-3">{blog.desc}</p>
              <button className="text-[#013b4f] font-medium mt-auto hover:underline">
                Continue Reading →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
