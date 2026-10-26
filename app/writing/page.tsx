import {getPosts,summarize} from '../../lib/content';
import {WritingList} from '../ui';
import {Newsletter} from '../page';
export const metadata={alternates:{canonical:'https://jeffbrines.com/writing/',types:{'text/markdown':'https://jeffbrines.com/writing/index.md'}},title:'Writing',description:'Articles on the outdoor industry, finance, and technology, alongside personal essays by Jeff Brines.'};
export default async function Writing(){const posts=(await getPosts()).map(summarize);return <main id="main"><section className="section-shell"><div className="page-intro"><span className="eyebrow">THE ARCHIVE / {posts.length} ARTICLES</span><h1>Writing<span className="blue">.</span></h1><p>Analysis of the outdoor industry, finance, and technology,<br/>alongside personal essays.</p></div><WritingList posts={posts}/></section><Newsletter/></main>;}
