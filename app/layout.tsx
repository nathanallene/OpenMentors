import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './globals.css';
export const metadata:Metadata={title:'ForAIMentors | Learn, build and connect',description:'AI education, technical mentorship, engineering and international collaboration across the United States and Taiwan.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>;}
