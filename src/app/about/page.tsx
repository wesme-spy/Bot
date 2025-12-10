const AboutPage = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
        About Agentify
      </h1>
      <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
        We are a team of innovators, thinkers, and builders dedicated to making artificial intelligence accessible and transformative for businesses of all sizes.
      </p>

      {/* Mission and Vision Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className="mission">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To empower businesses with intelligent, autonomous agents that drive efficiency, unlock insights, and create new opportunities for growth. We believe in the power of automation to solve complex problems and free up human potential for more creative and strategic work.
          </p>
        </div>
        <div className="vision">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            To be the leading platform for deploying and managing AI agents, creating a future where intelligent automation is seamlessly integrated into every business process. We envision a world where technology and human ingenuity work in perfect harmony.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-section text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Team Member 1 */}
          <div className="team-member">
            <div className="relative h-40 w-40 mx-auto mb-4">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
                alt="Team Member 1"
                className="rounded-full object-cover h-full w-full"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Jane Doe</h3>
            <p className="text-gray-500">CEO & Founder</p>
          </div>
          {/* Team Member 2 */}
          <div className="team-member">
            <div className="relative h-40 w-40 mx-auto mb-4">
               <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=100&h=100&fit=crop"
                alt="Team Member 2"
                className="rounded-full object-cover h-full w-full"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">John Smith</h3>
            <p className="text-gray-500">Lead AI Engineer</p>
          </div>
          {/* Team Member 3 */}
          <div className="team-member">
            <div className="relative h-40 w-40 mx-auto mb-4">
              <img
                src="https://images.unsplash.com/photo-1542744095-291d1f67b221?w=100&h=100&fit=crop"
                alt="Team Member 3"
                className="rounded-full object-cover h-full w-full"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">Emily White</h3>
            <p className="text-gray-500">Head of Product</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
