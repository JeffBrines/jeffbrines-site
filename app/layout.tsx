import type {Metadata} from 'next';
import './globals.css';
import './portfolio.css';
import './refinement.css';
import {SocialLinks} from '../components/portfolio/social-links';
import {Header} from './ui';
import {getPosts,summarize} from '../lib/content';
export const dynamic='force-static';
export const metadata:Metadata={title:{default:'Jeff Brines — Custom Software & Applied AI',template:'%s — Jeff Brines'},description:'I build custom software and AI systems that improve how companies operate. Finance, operations, product leadership, and engineering.',icons:{icon:'/favicon.svg'},metadataBase:new URL('https://jeffbrines.com'),openGraph:{siteName:'Jeff Brines',type:'website'}};
export default async function RootLayout({children}:{children:React.ReactNode}){const posts=await getPosts();return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header posts={posts.map(summarize)}/><SocialLinks/>{children}<footer className="site-footer"><div className="footer-top"><a className="wordmark" href="/">jeff brines<span className="logo-dot" aria-hidden="true">✳</span></a><p>Teton Valley,<br/>Idaho.</p><SocialLinks variant="footer"/></div><div className="footer-bottom mono"><span>© {new Date().getFullYear()} JEFF BRINES</span><span>TETON VALLEY, IDAHO · 43.60° N / 111.11° W</span><a href="/feed.xml">RSS ↗</a></div></footer></body></html>;}
