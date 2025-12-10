'use client';

import { useState } from 'react';
import Card from '@/components/Card';

// Expanded dummy data for the agents list
const allAgents = [
  {
    name: 'Market Analyst Bot',
    description: 'Provides in-depth market analysis and trend prediction.',
    imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=872&q=80',
  },
  {
    name: 'Customer Support AI',
    description: 'Automated customer service agent available 24/7.',
    imageUrl: 'https://images.unsplash.com/photo-1558021211-651401591011?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
  },
  {
    name: 'Logistics Coordinator',
    description: 'Optimizes supply chain and logistics operations seamlessly.',
    imageUrl: 'https://images.unsplash.com/photo-1509024924912-9a8c1b4313f8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
  },
  {
    name: 'HR Automation Bot',
    description: 'Streamlines HR processes from onboarding to payroll.',
    imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
  },
  {
    name: 'Code Review Assistant',
    description: 'Automatically reviews code for style and errors.',
    imageUrl: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=906&q=80',
  },
  {
    name: 'Social Media Manager',
    description: 'Schedules posts and analyzes engagement metrics.',
    imageUrl: 'https://images.unsplash.com/photo-1518475148555-374712128b32?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
  },
];

const AgentsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAgents = allAgents.filter((agent) =>
    agent.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
        Our Agents
      </h1>
      <p className="text-lg text-center text-gray-600 mb-10">
        Browse our extensive list of AI agents to find the perfect one for your business needs.
      </p>

      {/* Search Bar */}
      <div className="mb-8 max-w-lg mx-auto">
        <input
          type="text"
          placeholder="Search for an agent..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAgents.map((agent) => (
          <Card
            key={agent.name}
            name={agent.name}
            description={agent.description}
            imageUrl={agent.imageUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default AgentsPage;
