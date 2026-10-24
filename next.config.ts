import type {NextConfig} from 'next';
const config:NextConfig={
 trailingSlash:true,
 async redirects(){return [
  {source:'/what-i-do-2',destination:'/about/',permanent:true},
  {source:'/projects-apps',destination:'/projects/',permanent:true},
  {source:'/blog',destination:'/writing/',permanent:true},
  {source:'/blog-2',destination:'/writing/',permanent:true},
 ];},
};
export default config;
