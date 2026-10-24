export type Post = { id:string; title:string; slug:string; path:string; date:string; modified?:string; excerpt:string; html:string; categories:string[]; image:string|null; source:string; sourceUrl:string; guid?:string; rawContentHash?:string };
export type PostSummary = Omit<Post,'html'> & { minutes:number; topic:string };
