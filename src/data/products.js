import floridaGreens from '../assets/florida_greens.JPG';
import latinGreens from '../assets/latin_greens.jpg';
import westernGreens from '../assets/western_greens.JPG';
import garlands from '../assets/garlands.jpg';
import christmasGreens from '../assets/christmas_greens.JPG';
import wreaths from '../assets/wreaths.jpg';

export const products = [
  {
    id: 1,
    name: 'Florida Greens',
    category: 'Foliage',
    availability: 'Year-Round',
    packSize: 'Grower bunches',
    description: 'Premium Florida-grown foliage including leatherleaf fern, tree fern, and other native greens. Popular for floral arrangements due to durability and long-lasting freshness.',
    detailedDescription: 'Our flagship Florida Greens collection features the finest quality foliage grown in the "Fern Capital of the World" - Pierson, Florida. Each bunch is hand-selected and treated with our proprietary Hydroseal™ process for maximum hydration and extended vase life. Ideal for wholesale florists, event designers, and floral arrangements.',
    useCases: ['Floral arrangements', 'Wedding bouquets', 'Event décor', 'Wholesale distribution'],
    includes: ['Leatherleaf Fern', 'Tree Fern', 'Asparagus Fern', 'Plumosus'],
    image: floridaGreens,
    featured: true
  },
  {
    id: 2,
    name: 'Latin Greens',
    category: 'Foliage',
    availability: 'Year-Round',
    packSize: 'Grower bunches',
    description: 'Exotic tropical foliage sourced from Latin America. Elegant stems perfect for classic and contemporary floral designs.',
    detailedDescription: 'Add sophistication to any arrangement with our premium Latin Greens collection. Sourced directly from trusted growers in Latin America, these elegant stems bring unique textures and vibrant colors to floral designs. Perfect for upscale events, weddings, and high-end floral shops.',
    useCases: ['Classic arrangements', 'Upscale events', 'Wedding centerpieces', 'Boutique florists'],
    includes: ['Ruscus', 'Pittosporum', 'Leather Leaf variants', 'Specialty ferns'],
    image: latinGreens,
    featured: true
  },
  {
    id: 3,
    name: 'Western Greens',
    category: 'Foliage',
    availability: 'Seasonal',
    packSize: 'Grower bunches',
    description: 'Rugged, premium western-style greens ideal for rustic weddings, natural arrangements, and large-scale installations.',
    detailedDescription: 'Our Western Greens collection brings the natural beauty of the American West to your designs. These hardy, textural greens are perfect for creating organic, rustic aesthetics in weddings, events, and large installations. Seasonal availability ensures peak freshness.',
    useCases: ['Rustic weddings', 'Natural installations', 'Outdoor events', 'Large-scale décor'],
    includes: ['Cedar', 'Pine', 'Eucalyptus', 'Mixed mountain greens'],
    image: westernGreens,
    featured: false
  },
  {
    id: 4,
    name: 'Garlands',
    category: 'Decorative',
    availability: 'Year-Round',
    packSize: 'Custom lengths',
    description: 'Handcrafted garlands made from premium foliage. Available in salal, ruscus, and mixed greens for events and decorative applications.',
    detailedDescription: 'Our custom garlands are handcrafted to order using the finest fresh foliage. Available in various styles and custom lengths, they are perfect for weddings, corporate events, holiday décor, and special occasions. We can create garlands to match your specific design vision.',
    useCases: ['Wedding décor', 'Corporate events', 'Holiday decorations', 'Venue installations'],
    includes: ['Salal Garland', 'Ruscus Garland', 'Mixed Green Garland', 'Custom blends'],
    image: garlands,
    featured: true
  },
  {
    id: 5,
    name: 'Christmas Greens',
    category: 'Seasonal',
    availability: 'Seasonal',
    packSize: 'Grower bunches',
    description: 'Traditional Christmas greens including pine, cedar, and holly. Fresh-cut and Hydroseal-treated for the holiday season.',
    detailedDescription: 'Bring the magic of the holidays to life with our premium Christmas Greens. Each bunch is fresh-cut and treated with our Hydroseal™ process to ensure maximum freshness throughout the season. Perfect for wreaths, garlands, centerpieces, and holiday decorating.',
    useCases: ['Holiday wreaths', 'Christmas centerpieces', 'Seasonal décor', 'Church decorations'],
    includes: ['Noble Fir', 'Cedar', 'Pine', 'Holly', 'Mixed holiday greens'],
    image: christmasGreens,
    featured: false
  },
  {
    id: 6,
    name: 'Wreaths',
    category: 'Decorative',
    availability: 'Seasonal',
    packSize: 'Various sizes',
    description: 'Beautifully crafted wreaths made with fresh, high-quality foliage. Available in multiple sizes and styles for any occasion.',
    detailedDescription: 'Our handcrafted wreaths are made with the same quality foliage we supply to professional florists. Available in various sizes from 12" to 36" diameter, each wreath is carefully constructed and can be customized for holidays, events, or year-round display.',
    useCases: ['Holiday décor', 'Door decorations', 'Event installations', 'Memorial services'],
    includes: ['Christmas wreaths', 'Seasonal wreaths', 'Custom wreaths', 'Event wreaths'],
    image: wreaths,
    featured: false
  }
];

export const categories = ['Foliage', 'Decorative', 'Seasonal'];
export const availabilityOptions = ['Year-Round', 'Seasonal'];
