
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollAnimate from "@/components/ScrollAnimate";

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
  readTime: string;
}

const blogs: Blog[] = [
  {
    id: "1",
    title: "How AI Is Revolutionizing Crypto Trading Strategies",
    excerpt: "Explore how artificial intelligence is transforming the landscape of cryptocurrency trading with advanced pattern recognition and predictive analytics.",
    date: "May 2, 2025",
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Technology",
    readTime: "7 min read",
  },
  {
    id: "2",
    title: "Understanding Risk Management in Automated Crypto Trading",
    excerpt: "Learn essential risk management strategies to protect your investments when using automated trading systems in volatile crypto markets.",
    date: "April 28, 2025",
    image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2002&q=80",
    category: "Investment",
    readTime: "5 min read",
  },
  {
    id: "3",
    title: "The Future of Decentralized Finance and AI Trading",
    excerpt: "Discover how the integration of AI trading systems with decentralized finance protocols is creating new opportunities for crypto investors.",
    date: "April 15, 2025",
    image: "https://images.unsplash.com/photo-1620266757065-5814239881fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80",
    category: "DeFi",
    readTime: "8 min read",
  },
  {
    id: "4",
    title: "Technical Analysis vs. AI: Which Trading Approach Wins?",
    excerpt: "A comprehensive comparison of traditional technical analysis methods and modern AI-driven approaches to cryptocurrency trading.",
    date: "April 5, 2025",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    category: "Trading",
    readTime: "6 min read",
  },
];

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>(blogs);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const results = blogs.filter(blog =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBlogs(results);
  }, [searchTerm]);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <ScrollAnimate>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl mb-6">Lunexa Blog</h1>
              <p className="text-lg opacity-70 max-w-3xl mx-auto">
                Insights, guides, and updates on AI-powered cryptocurrency trading and market analysis.
              </p>
            </div>
          </ScrollAnimate>

          <ScrollAnimate delay={150}>
            <div className="max-w-md mx-auto mb-16">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-5 py-3 pl-12 rounded-lg bg-secondary/30 border border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
                <svg 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground/50" 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M11 20C15.9706 20 20 15.9706 20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18.9299 20.6898C19.4599 22.2898 20.6699 22.4498 21.5999 21.0498C22.4499 19.7698 21.8899 18.7198 20.3499 18.7198C19.2099 18.7098 18.5699 19.5998 18.9299 20.6898Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </ScrollAnimate>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            {filteredBlogs.map((blog, index) => (
              <ScrollAnimate key={blog.id} delay={index * 100}>
                <Link to={`/blog/${blog.id}`} className="block group">
                  <div className="glassmorphic rounded-xl overflow-hidden h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-glow">
                    <div className="h-56 overflow-hidden">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs bg-accent/20 text-accent px-3 py-1 rounded-full">
                          {blog.category}
                        </span>
                        <span className="text-xs text-foreground/60">
                          {blog.readTime}
                        </span>
                      </div>
                      <h2 className="text-xl md:text-2xl mb-3 transition-colors group-hover:text-accent">
                        {blog.title}
                      </h2>
                      <p className="opacity-70 mb-4 line-clamp-2">
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                        <span className="text-sm text-foreground/60">{blog.date}</span>
                        <span className="text-accent text-sm flex items-center gap-1 transition-all group-hover:gap-2">
                          Read more 
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14.4301 5.93005L20.5001 12.0001L14.4301 18.0701" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M3.5 12H20.33" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollAnimate>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-10">
              <p className="text-lg opacity-70">No articles found matching your search criteria.</p>
            </div>
          )}

          <ScrollAnimate>
            <div className="glassmorphic rounded-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0 w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                    <path d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 10H18C15 10 14 9 14 6V2L22 10Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M7 13H13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M7 17H11" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                
                <div>
                  <h2 className="text-2xl mb-2">Subscribe to Our Newsletter</h2>
                  <p className="opacity-70 mb-6">
                    Get the latest insights on AI trading, crypto market analysis, and Lunexa updates delivered to your inbox.
                  </p>
                  
                  <form className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-3 rounded-lg bg-secondary/30 border border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                      required
                    />
                    <button type="submit" className="neuro-button whitespace-nowrap">
                      Subscribe Now
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
