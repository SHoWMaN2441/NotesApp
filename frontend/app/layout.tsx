import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";


export default function RootLayout({ children }: any) {
  return (
    
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
            <Toaster />

        </ThemeProvider>
      </body>
    </html>
  );
}