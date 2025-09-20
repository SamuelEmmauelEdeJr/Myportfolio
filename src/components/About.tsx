import React from 'react';
import { Target, Users, BarChart3, Lightbulb, MessageSquare, Crown } from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    { name: 'Project Management', level: 90, icon: <Target size={20} /> },
    { name: 'Data Analysis (SPSS, STATA, Excel)', level: 85, icon: <BarChart3 size={20} /> },
    { name: 'Web Development (Frontend)', level: 75, icon: <Lightbulb size={20} /> },
    { name: 'Problem Solving & Coordination', level: 95, icon: <Users size={20} /> },
    { name: 'Communication & Leadership', level: 90, icon: <MessageSquare size={20} /> },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="text-purple-600 dark:text-purple-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-purple-600 dark:bg-purple-400 mx-auto rounded"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-xl">
              <Crown className="text-purple-600 dark:text-purple-400 mb-4" size={32} />
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I am a <strong className="text-purple-600 dark:text-purple-400">passionate, trustworthy, and dedicated professional</strong>, 
                always aiming to make clients happy. Skilled in project coordination, management, and data analysis, 
                I bring strong technical and interpersonal skills.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I aspire to excel in <strong className="text-purple-600 dark:text-purple-400">leadership roles</strong> and 
                create <strong className="text-purple-600 dark:text-purple-400">meaningful impact</strong> through strategic thinking, 
                data-driven decision making, and effective team coordination.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Core <span className="text-purple-600 dark:text-purple-400">Skills</span>
            </h3>
            {skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-purple-600 dark:text-purple-400">{skill.icon}</span>
                    <span className="font-medium text-gray-900 dark:text-white">{skill.name}</span>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;