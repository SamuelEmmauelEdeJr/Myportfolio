import React, { useState } from 'react';
import { GraduationCap, Award, Lock, Calendar, MapPin } from 'lucide-react';

const Education: React.FC = () => {
  const [showConfidential, setShowConfidential] = useState(false);

  const education = {
    degree: 'Advanced Diploma in Mechanical Engineering (Plant Fitting)',
    duration: '3-year program',
    location: 'Liberia',
    description: 'Comprehensive program covering mechanical systems, plant operations, and industrial maintenance.'
  };

  const certifications = [
    {
      title: 'Monitoring & Evaluation',
      provider: 'GONET Africa, Liberia',
      year: '2024',
      confidential: false,
      description: 'Advanced training in project monitoring, evaluation methodologies, and impact assessment.'
    },
    {
      title: 'Professional Diploma in Project Management, MEAL',
      provider: 'WARD, UK',
      year: '2024',
      confidential: false,
      description: 'Comprehensive project management certification with focus on Monitoring, Evaluation, Accountability and Learning.'
    },
    {
      title: 'Project Management Software & Web Development',
      provider: 'Middle Africa School, Kenya',
      year: '2023',
      confidential: false,
      description: 'Training in project management tools and frontend web development technologies.'
    },
    {
      title: 'Data Analysis with SPSS & STATA',
      provider: 'Middle Africa School, Kenya',
      year: '2023',
      confidential: false,
      description: 'Statistical analysis and data interpretation using professional software tools.'
    },
    {
      title: 'Advanced Certifications',
      provider: 'Various Institutions',
      year: 'Ongoing',
      confidential: true,
      description: 'Additional professional certifications and specialized training programs.'
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Education & <span className="text-purple-600 dark:text-purple-400">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-purple-600 dark:bg-purple-400 mx-auto rounded"></div>
        </div>

        {/* Education */}
        <div className="mb-12">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg mr-4">
                <GraduationCap className="text-purple-600 dark:text-purple-400" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {education.degree}
                </h3>
                <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400 mt-1">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    {education.duration}
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-1" />
                    {education.location}
                  </div>
                </div>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              {education.description}
            </p>
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Professional <span className="text-purple-600 dark:text-purple-400">Certifications</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className={`bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl ${cert.confidential && !showConfidential ? 'opacity-75' : ''}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg mr-3">
                      {cert.confidential ? (
                        <Lock className="text-purple-600 dark:text-purple-400" size={24} />
                      ) : (
                        <Award className="text-purple-600 dark:text-purple-400" size={24} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        {cert.title}
                      </h4>
                      <p className="text-purple-600 dark:text-purple-400 text-sm">
                        {cert.provider}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                    {cert.year}
                  </span>
                </div>
                
                {cert.confidential && !showConfidential ? (
                  <div className="space-y-3">
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Additional professional certification details available upon request.
                    </p>
                    <button
                      onClick={() => setShowConfidential(true)}
                      className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 text-sm font-medium flex items-center"
                    >
                      <Lock size={14} className="mr-1" />
                      Request Access
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    {cert.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;