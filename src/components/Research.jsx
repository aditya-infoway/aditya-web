import React, { useState } from 'react';
import { Clock, Calendar, ArrowRight } from 'lucide-react';

const researchProjects = [
  {
    id: 1,
    title: "AI in Web Design",
    desc: "Exploring how AI can assist designers in building more efficient and creative websites.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    logo: "logo.png",
    date: "Jan 15, 2024",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Responsive Grid Systems",
    desc: "Research on improving grid layouts for modern web applications across devices.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
    logo: "logo.png",
    date: "Dec 20, 2023",
    readTime: "8 min read"
  },
];

const Research = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-3 gap-8 items-start">
      
        <div className="md:sticky md:top-8">
          <h1 className="text-4xl font-semibold mb-4 text-[#013b4f]">Research</h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Insights, experiments, and findings from our ongoing research projects. 
            We explore innovative approaches to web design, user experience, and modern 
            development practices to push the boundaries of what's possible.
          </p>
          
    
          <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative overflow-hidden px-8 py-4 bg-linear-to-r from-[#013b4f] to-[#013b4f] text-white font-semibold rounded-full transition-all duration-500 hover:shadow-2xl hover:shadow-[#013b4f] hover:scale-105"
          >
        
            <div className={`absolute inset-0 bg-linear-to-r from-[#013b4f] to-[#013b4f] transition-transform duration-500 ${isHovered ? 'translate-x-0' : '-translate-x-full'}`}></div>
            
            
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute w-2 h-2 bg-white rounded-full top-1/4 left-1/4 animate-ping"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-3/4 left-2/3 animate-ping delay-75" style={{animationDelay: '0.1s'}}></div>
              <div className="absolute w-1.5 h-1.5 bg-white rounded-full top-1/2 right-1/4 animate-ping delay-150" style={{animationDelay: '0.2s'}}></div>
            </div>
            
         
            <span className="relative flex items-center gap-2 z-10">
              View All Research
              <ArrowRight className={`w-5 h-5 transition-transform duration-500 ${isHovered ? 'translate-x-1' : ''}`} />
            </span>
            
            
            <div className={`absolute inset-0 bg-linear-to-r from-[#013b4f]  to-[#013b4f] opacity-0 group-hover:opacity-30 transition-all duration-700 ${isHovered ? 'translate-x-full' : '-translate-x-full'}`}></div>
          </button>
        </div>

        {researchProjects.map((project) => (
          <div
            key={project.id}
            className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 bg-white"
          >
           
            <div className="relative bg-white p-6">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute top-8 left-8 bg-white p-2 rounded shadow-md">
                <img src={project.logo} alt="Logo" className="w-16 h-8 object-contain" />
              </div>
            </div>

           
            <div className="p-6 pt-2">
              <h3 className="text-xl font-semibold mb-2 group-hover:underline underline-offset-4">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.desc}</p>
              
              
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {project.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {project.readTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Research