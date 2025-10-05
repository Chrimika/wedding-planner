import { BudgetItem } from '../types';

export const defaultBudgetItems: Omit<BudgetItem, 'id' | 'paid' | 'actualCost'>[] = [
  // Venue & Reception
  { category: 'venue', item: 'Ceremony venue rental', estimatedCost: 800000 },
  { category: 'venue', item: 'Reception venue rental', estimatedCost: 1200000 },
  { category: 'venue', item: 'Venue decoration', estimatedCost: 400000 },
  { category: 'venue', item: 'Sound system rental', estimatedCost: 150000 },
  { category: 'venue', item: 'Chairs and tables rental', estimatedCost: 200000 },
  { category: 'venue', item: 'Tent rental (if outdoor)', estimatedCost: 300000 },

  // Catering & Food
  { category: 'catering', item: 'Main course catering', estimatedCost: 1000000 },
  { category: 'catering', item: 'Appetizers and snacks', estimatedCost: 300000 },
  { category: 'catering', item: 'Wedding cake', estimatedCost: 150000 },
  { category: 'catering', item: 'Beverages (alcoholic)', estimatedCost: 400000 },
  { category: 'catering', item: 'Soft drinks and water', estimatedCost: 150000 },
  { category: 'catering', item: 'Traditional palm wine', estimatedCost: 100000 },
  { category: 'catering', item: 'Serving staff', estimatedCost: 200000 },

  // Photography & Video
  { category: 'photography', item: 'Wedding photographer', estimatedCost: 400000 },
  { category: 'photography', item: 'Videographer', estimatedCost: 300000 },
  { category: 'photography', item: 'Photo album and prints', estimatedCost: 100000 },
  { category: 'photography', item: 'Engagement photos', estimatedCost: 100000 },
  { category: 'photography', item: 'Drone photography', estimatedCost: 150000 },

  // Music & Entertainment
  { category: 'music', item: 'Wedding band/DJ', estimatedCost: 250000 },
  { category: 'music', item: 'Traditional dancers', estimatedCost: 150000 },
  { category: 'music', item: 'MC/Master of ceremonies', estimatedCost: 100000 },
  { category: 'music', item: 'Sound equipment', estimatedCost: 100000 },

  // Attire & Beauty
  { category: 'attire', item: 'Wedding dress', estimatedCost: 300000 },
  { category: 'attire', item: 'Groom\'s suit/traditional wear', estimatedCost: 200000 },
  { category: 'attire', item: 'Bride\'s traditional attire', estimatedCost: 250000 },
  { category: 'attire', item: 'Wedding shoes (bride)', estimatedCost: 50000 },
  { category: 'attire', item: 'Wedding shoes (groom)', estimatedCost: 40000 },
  { category: 'attire', item: 'Jewelry and accessories', estimatedCost: 150000 },
  { category: 'attire', item: 'Hair and makeup', estimatedCost: 80000 },
  { category: 'attire', item: 'Bridal veil', estimatedCost: 30000 },

  // Invitations & Stationery
  { category: 'invitations', item: 'Wedding invitations design', estimatedCost: 50000 },
  { category: 'invitations', item: 'Invitation printing', estimatedCost: 75000 },
  { category: 'invitations', item: 'RSVP cards', estimatedCost: 25000 },
  { category: 'invitations', item: 'Wedding programs', estimatedCost: 30000 },
  { category: 'invitations', item: 'Thank you cards', estimatedCost: 40000 },

  // Decoration & Flowers
  { category: 'decoration', item: 'Bridal bouquet', estimatedCost: 50000 },
  { category: 'decoration', item: 'Ceremony flowers', estimatedCost: 150000 },
  { category: 'decoration', item: 'Reception centerpieces', estimatedCost: 200000 },
  { category: 'decoration', item: 'Aisle decorations', estimatedCost: 100000 },
  { category: 'decoration', item: 'Lighting setup', estimatedCost: 150000 },
  { category: 'decoration', item: 'Wedding favors', estimatedCost: 75000 },

  // Transportation
  { category: 'transportation', item: 'Bridal car rental', estimatedCost: 100000 },
  { category: 'transportation', item: 'Guest transportation', estimatedCost: 200000 },
  { category: 'transportation', item: 'Car decoration', estimatedCost: 25000 },

  // Legal & Documentation
  { category: 'legal', item: 'Marriage license', estimatedCost: 25000 },
  { category: 'legal', item: 'Document preparation', estimatedCost: 15000 },
  { category: 'legal', item: 'Pre-marital counseling', estimatedCost: 100000 },
  { category: 'legal', item: 'Religious ceremony fees', estimatedCost: 50000 },

  // Honeymoon
  { category: 'honeymoon', item: 'Honeymoon destination', estimatedCost: 800000 },
  { category: 'honeymoon', item: 'Accommodation', estimatedCost: 500000 },
  { category: 'honeymoon', item: 'Flights/Transportation', estimatedCost: 400000 },
  { category: 'honeymoon', item: 'Activities and excursions', estimatedCost: 200000 },

  // Miscellaneous
  { category: 'venue', item: 'Wedding insurance', estimatedCost: 50000 },
  { category: 'venue', item: 'Emergency fund (10%)', estimatedCost: 500000 },
  { category: 'attire', item: 'Groomsmen attire', estimatedCost: 300000 },
  { category: 'attire', item: 'Bridesmaids dresses', estimatedCost: 400000 },
];