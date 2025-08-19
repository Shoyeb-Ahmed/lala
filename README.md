# CSE Project Idea Generator

A production-ready Next.js application that generates unique Computer Science & Engineering project ideas with AI-ready prompts. Perfect for students, researchers, and developers looking for inspiration.

## 🚀 Features

- **Intelligent Generation**: Deterministic project idea generation using seeded algorithms
- **Advanced Filtering**: Filter by domain, difficulty, timeframe, tech stack, and constraints
- **Deduplication**: Smart duplicate detection using MinHash and Jaccard similarity
- **Bilingual Support**: Switch between English and Bangla (বাংলা)
- **AI-Ready Prompts**: Generate "Build" and "Plan" prompts for AI coding assistants
- **Persistent Storage**: Save favorites with localStorage and export/import functionality
- **Accessible Design**: Full keyboard navigation, ARIA labels, and high contrast support
- **Responsive UI**: Mobile-first design with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 13+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Validation**: Zod
- **Testing**: Jest
- **Icons**: Lucide React

## 📁 Project Structure

```
/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Main generator page
│   ├── globals.css        # Global styles
│   ├── saved/
│   │   └── page.tsx       # Saved ideas page
│   └── idea/
│       └── [id]/
│           └── page.tsx   # Individual idea permalink
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── FilterBar.tsx     # Filter interface
│   ├── IdeaCard.tsx      # Project idea display
│   ├── PromptPanel.tsx   # AI prompt generation
│   ├── SaveButton.tsx    # Save/unsave functionality
│   ├── CopyButton.tsx    # Copy to clipboard
│   ├── LanguageToggle.tsx # EN/BN language switch
│   ├── EmptyState.tsx    # Empty state handling
│   └── Skeleton.tsx      # Loading states
├── lib/                  # Utility libraries
│   ├── types.ts          # TypeScript definitions
│   ├── generation.ts     # Core generation algorithms
│   ├── seed.ts           # Seeded random number generator
│   ├── minhash.ts        # MinHash implementation
│   ├── dedupe.ts         # Deduplication logic
│   ├── i18n.ts           # Internationalization
│   └── utils.ts          # Common utilities
├── store/
│   └── useAppStore.ts    # Zustand state management
└── __tests__/            # Unit tests
    ├── generation.test.ts
    └── dedupe.test.ts
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cse-project-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode

## 🎯 Usage Guide

### For Students
1. **Set Filters**: Choose your skill level and preferred technologies
2. **Generate Ideas**: Click "Generate Ideas" to get project suggestions
3. **Save Favorites**: Use the heart button to save interesting projects
4. **Copy Prompts**: Use "Build Prompt" to get AI coding assistance
5. **View Details**: Click the external link icon for full specifications

### For Developers
1. **Use Planning Prompts**: Generate detailed PRD/SRS documents
2. **Export Data**: Save your idea collection as JSON
3. **Share Links**: Send permalink URLs to team members
4. **Customize Filters**: Fine-tune generation parameters

### Sample Workflow
```
1. Visit homepage → 2. Adjust filters → 3. Generate ideas → 
4. Review options → 5. Save favorites → 6. Copy AI prompts → 
7. Build your project!
```

## 🔧 Extending the Generator

### Adding New Templates

**1. Update Generation Pools** (`lib/generation.ts`):
```typescript
const pools: GenerationPools = {
  domains: [...existing, 'New Domain'],
  stacks: [...existing, 'New Technology'],
  // ... other pools
};
```

**2. Add Filter Options** (`components/FilterBar.tsx`):
```typescript
const filterOptions = {
  domains: [...existing, 'New Domain'],
  // ... other options
};
```

**3. Update Translations** (`lib/i18n.ts`):
```typescript
const en: Translations = {
  // ... existing translations
  'newKey': 'New Translation',
};
```

### Customizing Generation Logic

**Modify Idea Templates** in `generateIdea()` function:
```typescript
const titlePatterns = [
  `${prefix} ${context} ${suffix}`,
  'Your Custom Pattern Here',
];
```

**Adjust Similarity Threshold**:
```typescript
// In deduplicateIdeas function
return deduplicateIdeas(ideas, 0.7); // Adjust threshold (0.0-1.0)
```

### Adding New Languages

1. **Add language to types** (`lib/types.ts`):
   ```typescript
   export const LanguageSchema = z.enum(['en', 'bn', 'fr']); // Add 'fr'
   ```

2. **Add translations** (`lib/i18n.ts`):
   ```typescript
   const fr: Translations = {
     generator: 'Générateur',
     // ... full translation object
   };

   export const translations: Record<Language, Translations> = {
     en, bn, fr, // Add new language
   };
   ```

3. **Update font support** (`app/layout.tsx`):
   ```typescript
   // Import appropriate font for new language
   ```

## 🔗 Permalinks

Each generated idea has a unique permalink at `/idea/[id]` where the ID contains:
- Filter parameters used for generation  
- Timestamp for uniqueness
- Counter for multiple ideas from same filters

**Example**: `/idea/filters-timestamp-counter`

This allows sharing specific ideas while maintaining reproducibility.

## 🧪 Testing

Run the test suite:
```bash
# Run all tests
npm test

# Run tests in watch mode  
npm run test:watch

# Run specific test file
npm test generation.test.ts
```

**Test Coverage**:
- ✅ Deterministic generation
- ✅ Deduplication algorithms
- ✅ Similarity detection
- ✅ Filter validation
- ✅ Edge cases and error handling

## 🎨 Design System

### Color Tokens
- **Primary**: HSL-based color system with dark mode support
- **Semantic Colors**: Success, warning, error states
- **Accessibility**: WCAG 2.1 AA compliant contrast ratios

### Typography
- **English**: Inter font family
- **Bangla**: Hind Siliguri font family  
- **Hierarchy**: 6 heading levels, optimized line heights

### Spacing
- **Base Unit**: 8px system
- **Responsive**: Mobile-first breakpoints
- **Components**: Consistent padding/margin patterns

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The app is configured for static export and can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **GitHub Pages**
- **Any static hosting service**

### Environment Variables
No environment variables are required - the app runs entirely client-side.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript strict mode
- Maintain test coverage above 80%
- Use semantic commit messages
- Ensure accessibility compliance
- Test on multiple devices/browsers

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ for the CSE community**

*Use as a learning aid. Always write your own code and understand every line.*#   C s e _ P r o j e c t _ I d e a _ g e n e r a t o r  
 