import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Study Squad', description: 'Study together, stay consistent.' };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
