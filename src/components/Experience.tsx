import React from 'react';
import { Briefcase, Settings, BarChart2, Users, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      role: 'Maintenance Planner',
      company: 'Industrial Operations',
      location: 'Liberia',
      period: '2023 - Present',
      type: 'Full-time',
      responsibilities: [
        'Conveyor system inspections and maintenance scheduling',
        'Crusher equipment maintenance planning and execution',
        'Gearbox inspection protocols and preventive maintenance',
        'Equipment reliability analysis and optimization',
        'Maintenance cost tracking and budget management'
      ],
      icon: <Settings size={24} />,
      color: 'blue'
    },
    {
      role: 'Data Analyst',
      company: 'Various Projects',
      location: 'Remote/Liberia',
      period: '2022 - Present',
      type: 'Contract/Consulting',
      responsibilities: [
        'KPI tracking and performance reporting',
        'Salary analysis and compensation benchmarking',
        'Project evaluation and impact assessment',
        'Statistical analysis using SPSS and STATA',
        'Data visualization and executive reporting'
      ],
      icon: <BarChart2 size={24} />,
      color: 'green'
    },
    {
      role: 'Project Coordinator',
      company: 'Multiple Organizations',
      location: 'Liberia/Regional',
      period: '2021 - Present',
      type: 'Leadership Role',
      responsibilities: [
        'Team leadership and coordination across multiple projects',
        'Project scheduling and milestone tracking',
        'Client engagement and stakeholder management',
        'Resource allocation and budget oversight',
        'Quality assurance and deliverable management'
      ],
      icon: <Users size={24} />,
      color: 'purple'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
      purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Professional <span className="text-purple-600 dark:text-purple-400">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-purple-600 dark:bg-purple-400 mx-auto rounded"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Leveraging coordination, project management, and maintenance planning expertise to drive organizational success.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className={`p-4 rounded-lg ${getColorClasses(exp.color)} flex-shrink-0`}>
                  {exp.icon}
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-purple-600 dark:text-purple-400 font-medium mb-2">
                        {exp.company}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <MapPin size={16} className="mr-1" />
                          {exp.location}
                        </div>
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-1" />
                          {exp.period}
                        </div>
                        <span className="inline-block bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                      Key Responsibilities:
                    </h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-purple-600 dark:text-purple-400 mr-2 mt-1.5 flex-shrink-0">
                            •
                          </span>
                          <span className="text-gray-700 dark:text-gray-300">
                            {responsibility}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-8">
            <Briefcase className="text-purple-600 dark:text-purple-400 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Ready for New Challenges
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Looking to leverage my experience in management, coordination, and data analysis in a dynamic leadership role.
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;