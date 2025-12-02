import { Drink } from './types';

// [USER ACTION REQUIRED]
// Replace the URL below with your actual image URLs for the step-by-step guides.
// You can use different URLs for each step in the specific drink objects below.
const PLACEHOLDER_STEP = "https://placehold.co/600x400/1c1c1c/d4af37?text=Step+Image+Placeholder";

export const BOND_DRINKS: Drink[] = [
  {
    id: 'vesper',
    name: 'The Vesper Martini',
    film: 'Casino Royale (2006)',
    description: 'Three measures of Gordon\'s, one of vodka, half a measure of Kina Lillet. Shake it very well until it\'s ice-cold, then add a large thin slice of lemon peel.',
    ingredients: [
      { name: 'London Dry Gin', amount: 90, unit: 'ml' },
      { name: 'Vodka', amount: 30, unit: 'ml' },
      { name: 'Lillet Blanc', amount: 15, unit: 'ml' },
      { name: 'Lemon Peel', amount: 1, unit: 'slice', isGarnish: true }
    ],
    instructions: [
      'Add gin, vodka, and Lillet into a cocktail shaker.',
      'Fill with large ice cubes.',
      'Shake vigorously for 10-15 seconds until the shaker is frosted.',
      'Strain into a chilled coupe or martini glass.',
      'Express the lemon oils over the drink and drop in the peel.'
    ],
    stepImages: [
      PLACEHOLDER_STEP, // Step 1 Image
      PLACEHOLDER_STEP, // Step 2 Image
      PLACEHOLDER_STEP, // Step 3 Image
      PLACEHOLDER_STEP, // Step 4 Image
      PLACEHOLDER_STEP  // Step 5 Image
    ],
    glassware: 'Coupe or Martini',
    imageUrl: 'https://picsum.photos/id/431/400/400'
  },
  {
    id: 'vodka-martini',
    name: 'Vodka Martini',
    film: 'Dr. No (1962)',
    description: 'Medium dry vodka martini, lemon peel. Shaken, not stirred.',
    ingredients: [
      { name: 'Premium Vodka', amount: 75, unit: 'ml' },
      { name: 'Dry Vermouth', amount: 15, unit: 'ml' },
      { name: 'Lemon Peel', amount: 1, unit: 'twist', isGarnish: true }
    ],
    instructions: [
      'Chill your martini glass with ice and water while preparing.',
      'Add vodka and vermouth to a shaker with plenty of ice.',
      'Shake vigorously (Bond style) for 10 seconds.',
      'Discard ice from glass and strain the drink in.',
      'Garnish with a lemon twist.'
    ],
    stepImages: [
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP
    ],
    glassware: 'Martini',
    imageUrl: 'https://picsum.photos/id/425/400/400'
  },
  {
    id: 'mojito',
    name: 'Mojito',
    film: 'Die Another Day (2002)',
    description: 'A refreshing Cuban classic enjoyed by Pierce Brosnan\'s Bond. Perfect for a holiday break.',
    ingredients: [
      { name: 'White Rum', amount: 60, unit: 'ml' },
      { name: 'Lime Juice', amount: 25, unit: 'ml' },
      { name: 'Simple Syrup', amount: 15, unit: 'ml' },
      { name: 'Mint Leaves', amount: 8, unit: 'leaves' },
      { name: 'Club Soda', amount: 60, unit: 'ml' }
    ],
    instructions: [
      'Muddle mint lightly with syrup and lime juice in a highball glass.',
      'Add rum and fill glass with crushed ice.',
      'Top with club soda.',
      'Stir gently to lift the mint.',
      'Garnish with a mint sprig.'
    ],
    stepImages: [
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP
    ],
    glassware: 'Highball',
    imageUrl: 'https://picsum.photos/id/413/400/400'
  },
  {
    id: 'americano',
    name: 'Americano',
    film: 'Casino Royale (Novel/Film)',
    description: 'The very first drink Bond orders in the first novel. A sophisticated, lower-ABV option.',
    ingredients: [
      { name: 'Campari', amount: 45, unit: 'ml' },
      { name: 'Sweet Vermouth', amount: 45, unit: 'ml' },
      { name: 'Club Soda', amount: 60, unit: 'ml' },
      { name: 'Orange Slice', amount: 1, unit: 'slice', isGarnish: true }
    ],
    instructions: [
      'Fill a rocks glass or highball glass with ice.',
      'Pour in Campari and Sweet Vermouth.',
      'Top with soda water.',
      'Stir gently.',
      'Garnish with an orange slice.'
    ],
    stepImages: [
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP
    ],
    glassware: 'Rocks or Highball',
    imageUrl: 'https://picsum.photos/id/365/400/400'
  },
  {
    id: 'old-fashioned',
    name: 'Old Fashioned',
    film: 'Thunderball (1965)',
    description: 'Occasionally ordered by Connery\'s Bond. A timeless classic for a winter evening.',
    ingredients: [
      { name: 'Bourbon or Rye', amount: 60, unit: 'ml' },
      { name: 'Sugar Cube', amount: 1, unit: 'cube' },
      { name: 'Angostura Bitters', amount: 3, unit: 'dashes' },
      { name: 'Orange Peel', amount: 1, unit: 'strip', isGarnish: true }
    ],
    instructions: [
      'Place sugar cube in glass, saturate with bitters and a splash of water.',
      'Muddle until dissolved.',
      'Add a large ice cube and the whiskey.',
      'Stir for 20-30 seconds to dilute and chill.',
      'Express orange oil over the top and drop in the peel.'
    ],
    stepImages: [
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP
    ],
    glassware: 'Rocks',
    imageUrl: 'https://picsum.photos/id/312/400/400'
  },
  {
    id: 'stinger',
    name: 'Stinger',
    film: 'Diamonds Are Forever (1971)',
    description: 'A classic digestif enjoyed by Bond and Tiffany Case. Ideally served after a heavy Christmas meal.',
    ingredients: [
      { name: 'Cognac', amount: 60, unit: 'ml' },
      { name: 'White Crème de Menthe', amount: 25, unit: 'ml' }
    ],
    instructions: [
      'Add ingredients to a mixing glass with ice.',
      'Stir until chilled.',
      'Strain into a rocks glass filled with crushed ice.',
      'Garnish with a fresh mint sprig (optional).'
    ],
    stepImages: [
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP,
      PLACEHOLDER_STEP
    ],
    glassware: 'Rocks',
    imageUrl: 'https://picsum.photos/id/296/400/400'
  }
];