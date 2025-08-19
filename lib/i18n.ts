import { Language } from './types';

export interface Translations {
  // Navigation
  generator: string;
  saved: string;
  // Filters
  domain: string;
  difficulty: string;
  timeframe: string;
  techStack: string;
  constraints: string;
  // Difficulties
  'Beginner': string;
  'Intermediate': string;
  'Advanced': string;
  // Timeframes
  'Weekend': string;
  'Short': string;
  'Full': string;
  // Actions
  generate: string;
  surpriseMe: string;
  save: string;
  unsave: string;
  copy: string;
  export: string;
  import: string;
  // States
  loading: string;
  noResults: string;
  saved_empty: string;
  copied: string;
  // Prompts
  buildPrompt: string;
  planPrompt: string;
  shortenPrompt: string;
  // Idea details
  userStories: string;
  dataModel: string;
  metrics: string;
  stretch: string;
  // Misc
  projectIdea: string;
  specification: string;
  disclaimer: string;
}

const en: Translations = {
  generator: 'Generator',
  saved: 'Saved Ideas',
  domain: 'Domain',
  difficulty: 'Difficulty',
  timeframe: 'Timeframe',
  techStack: 'Tech Stack',
  constraints: 'Constraints',
  'Beginner': 'Beginner',
  'Intermediate': 'Intermediate',
  'Advanced': 'Advanced',
  'Weekend': 'Weekend',
  'Short': 'Short (2-4 weeks)',
  'Full': 'Full Semester',
  generate: 'Generate Ideas',
  surpriseMe: 'Surprise Me!',
  save: 'Save',
  unsave: 'Unsave',
  copy: 'Copy',
  export: 'Export All',
  import: 'Import',
  loading: 'Generating ideas...',
  noResults: 'No ideas match your filters. Try adjusting them or use "Surprise Me"!',
  saved_empty: 'No saved ideas yet. Generate some ideas and save your favorites!',
  copied: 'Copied!',
  buildPrompt: 'Build Prompt',
  planPrompt: 'Plan Prompt',
  shortenPrompt: 'Shorten',
  userStories: 'User Stories',
  dataModel: 'Data Model',
  metrics: 'Success Metrics',
  stretch: 'Stretch Goals',
  projectIdea: 'Project Idea',
  specification: 'Specification',
  disclaimer: 'Use as a learning aid. Write your own code and understand every line.',
};

const bn: Translations = {
  generator: 'জেনারেটর',
  saved: 'সংরক্ষিত আইডিয়া',
  domain: 'ডোমেইন',
  difficulty: 'কঠিনতা',
  timeframe: 'সময়সীমা',
  techStack: 'প্রযুক্তি স্ট্যাক',
  constraints: 'সীমাবদ্ধতা',
  'Beginner': 'শুরুর স্তর',
  'Intermediate': 'মধ্যম স্তর',
  'Advanced': 'উন্নত স্তর',
  'Weekend': 'সপ্তাহান্তে',
  'Short': 'সংক্ষিপ্ত (২-৪ সপ্তাহ)',
  'Full': 'পূর্ণ সেমিস্টার',
  generate: 'আইডিয়া তৈরি করুন',
  surpriseMe: 'আমাকে অবাক করুন!',
  save: 'সংরক্ষণ',
  unsave: 'সংরক্ষণ বাতিল',
  copy: 'কপি',
  export: 'সব রপ্তানি',
  import: 'আমদানি',
  loading: 'আইডিয়া তৈরি হচ্ছে...',
  noResults: 'আপনার ফিল্টারের সাথে কোন আইডিয়া মেলেনি। ফিল্টার পরিবর্তন করুন বা "আমাকে অবাক করুন" ব্যবহার করুন!',
  saved_empty: 'এখনও কোন আইডিয়া সংরক্ষিত হয়নি। কিছু আইডিয়া তৈরি করুন এবং আপনার পছন্দের গুলো সংরক্ষণ করুন!',
  copied: 'কপি হয়েছে!',
  buildPrompt: 'বিল্ড প্রম্পট',
  planPrompt: 'পরিকল্পনা প্রম্পট',
  shortenPrompt: 'সংক্ষিপ্ত',
  userStories: 'ব্যবহারকারীর গল্প',
  dataModel: 'ডেটা মডেল',
  metrics: 'সাফল্যের মাপকাঠি',
  stretch: 'প্রসারিত লক্ষ্য',
  projectIdea: 'প্রজেক্ট আইডিয়া',
  specification: 'বিশেষত্ব',
  disclaimer: 'শেখার সহায়ক হিসেবে ব্যবহার করুন। নিজের কোড লিখুন এবং প্রতিটি লাইন বুঝুন।',
};

export const translations: Record<Language, Translations> = {
  en,
  bn,
};

export const getTranslation = (key: keyof Translations, language: Language): string => {
  return translations[language][key] || translations.en[key];
};