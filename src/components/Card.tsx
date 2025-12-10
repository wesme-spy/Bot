import Image from 'next/image';

interface CardProps {
  name: string;
  description: string;
  imageUrl: string;
}

const Card: React.FC<CardProps> = ({ name, description, imageUrl }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <div className="relative h-48 w-full">
        <Image src={imageUrl} alt={name} fill className="object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <button className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Card;
