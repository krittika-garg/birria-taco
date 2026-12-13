/**
 * The backend's fixed vocabularies. No endpoint serves them, so they are
 * mirrored here; keep them in step with server/cuisines.py (CUISINES)
 * and server/taste.py (LEVELS, DIETS, ALLERGIES).
 *
 * They live apart from endpoints.ts on purpose: screen tests auto-mock
 * '../api/endpoints', which would empty these arrays.
 */

export const CUISINES = [
  'American', 'BBQ', 'Bakery', 'Burgers', 'Cafe', 'Caribbean',
  'Chinese', 'Dessert', 'Ethiopian', 'French', 'Greek', 'Indian',
  'Italian', 'Japanese', 'Korean', 'Latin American', 'Mediterranean',
  'Mexican', 'Middle Eastern', 'Pizza', 'Seafood', 'Spanish',
  'Steakhouse', 'Thai', 'Vegetarian', 'Vietnamese',
] as const;
export type Cuisine = (typeof CUISINES)[number];

/** Explicit cuisine overrides, strongest first. */
export const TASTE_LEVELS = ['love', 'like', 'meh', 'avoid'] as const;
export type TasteLevel = (typeof TASTE_LEVELS)[number];

export const DIETS = ['gluten_free', 'halal', 'kosher', 'vegan', 'vegetarian'] as const;
export type Diet = (typeof DIETS)[number];

export const ALLERGIES = [
  'dairy', 'egg', 'fish', 'gluten', 'peanut', 'sesame', 'shellfish', 'soy', 'tree_nut',
] as const;
export type Allergy = (typeof ALLERGIES)[number];

/** A diet or allergy id as words: 'tree_nut' -> 'tree nut'. */
export const vocabLabel = (id: string) => id.replace(/_/g, ' ');

export const BOROUGHS = ['Bronx', 'Brooklyn', 'Manhattan', 'Queens', 'Staten Island'] as const;
export type Borough = (typeof BOROUGHS)[number];
