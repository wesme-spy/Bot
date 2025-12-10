import Card from '@/components/Card';
import Link from 'next/link';

// Dummy data for featured agents
const featuredAgents = [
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
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Complex Intelligence Agents, Simplified
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Deploy powerful AI agents to automate tasks, analyze data, and drive business growth with unparalleled efficiency.
        </p>
        <Link
          href="/agents"
          className="bg-blue-500 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-blue-600 transition-colors duration-300"
        >
          Explore Agents
        </Link>
      </section>

      {/* Featured Agents Section */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Featured Agents
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredAgents.map((agent) => (
            <Card
              key={agent.name}
              name={agent.name}
              description={agent.description}
              imageUrl={agent.imageUrl}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white rounded-lg shadow-sm">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="feature">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white mx-auto mb-4">
                {/* Placeholder for icon */}
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Powerful Automation</h3>
              <p className="text-gray-600">Automate complex workflows and save hundreds of hours.</p>
            </div>
            <div className="feature">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white mx-auto mb-4">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Deep Analytics</h3>
              <p className="text-gray-600">Gain actionable insights with our advanced data analysis agents.</p>
            </div>
            <div className="feature">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white mx-auto mb-4">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure & Reliable</h3>
              <p className="text-gray-600">Enterprise-grade security to protect your data and operations.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
