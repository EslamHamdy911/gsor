export interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'innovator' | 'investor';
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullPitch: string;
  category: string;
  fundingGoal: number;
  currentFunding: number;
  author: User;
  socialImpact: string;
  imageUrl: string;
  likes: number;
}

export interface PitchGenerationResult {
  title: string;
  shortDescription: string;
  fullPitch: string;
  socialImpact: string;
  category: string;
  suggestedFundingGoal: number;
}