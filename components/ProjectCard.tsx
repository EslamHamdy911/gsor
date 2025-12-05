import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onDonate: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onDonate }) => {
  const progress = Math.min((project.currentFunding / project.fundingGoal) * 100, 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-700 shadow-sm">
          {project.category}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <img src={project.author.avatar} alt={project.author.name} className="w-10 h-10 rounded-full border border-gray-200" />
          <div>
            <h4 className="text-sm font-bold text-gray-900">{project.author.name}</h4>
            <span className="text-xs text-gray-500">مبتكر طموح</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{project.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">{project.shortDescription}</p>

        <div className="mb-4 bg-yellow-50 p-3 rounded-lg border border-yellow-100">
          <p className="text-xs text-yellow-800 font-medium flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            الأثر: {project.socialImpact}
          </p>
        </div>

        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-primary-700">${project.currentFunding.toLocaleString()} تم جمعها</span>
            <span className="text-gray-500">الهدف: ${project.fundingGoal.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5">
            <div 
              className="bg-primary-500 h-2.5 rounded-full transition-all duration-500" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex gap-3 border-t border-gray-50 pt-4">
          <button 
            onClick={() => onDonate(project.id)}
            className="flex-1 bg-gray-900 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors"
          >
            ادعم المشروع
          </button>
          <button className="px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};