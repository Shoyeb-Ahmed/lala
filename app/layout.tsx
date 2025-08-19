import './globals.css';
import type { Metadata } from 'next';
import { Inter, Hind_Siliguri } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Link from 'next/link';
import { LanguageToggle } from '@/components/LanguageToggle';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
});

const hindSiliguri = Hind_Siliguri({ 
  subsets: ['bengali'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-hind-siliguri'
});

export const metadata: Metadata = {
  title: 'CSE Project Idea Generator',
  description: 'Generate unique Computer Science & Engineering project ideas with AI-ready prompts',
  keywords: ['CSE', 'project ideas', 'computer science', 'engineering', 'AI prompts'],
  authors: [{ name: 'CSE Project Generator' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${hindSiliguri.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
            {/* Grid Background */}
            <div className="fixed inset-0 bg-grid-white/[0.02] bg-grid-16 pointer-events-none" />
            
            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <Link href="/" className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-primary-foreground font-bold">C</span>
                      </div>
                      <span className="font-bold text-xl">CSE Ideas</span>
                    </Link>
                    
                    <div className="hidden md:flex items-center space-x-6">
                      <Link 
                        href="/" 
                        className="text-sm font-medium hover:text-primary transition-colors"
                      >
                        Generator
                      </Link>
                      <Link 
                        href="/saved" 
                        className="text-sm font-medium hover:text-primary transition-colors"
                      >
                        Saved Ideas
                      </Link>
                    </div>
                  </div>
                  
                  <LanguageToggle />
                </div>
              </div>
            </nav>

            {/* Main Content */}
            <main className="relative">
              {children}
            </main>

            {/* Footer */}
            <footer className="border-t bg-muted/30 mt-16">
              <div className="container mx-auto px-4 py-8">
                <div className="text-center text-sm text-muted-foreground">
                  <div className="mb-2 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                    <p className="text-amber-800 dark:text-amber-200 font-medium">
                      ⚠️ Use as a learning aid. Write your own code and understand every line.
                    </p>
                  </div>
                  <p>
                    Built with Next.js, TypeScript, and Tailwind CSS • 
                    Open source project for educational purposes
                  </p>
                </div>
              </div>
            </footer>
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}