import { signToken } from '../lib/token.js';
const TTL=8*60*60*1000;
const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
function returnPath(raw){
  try{
    const u=new URL(String(raw||'/jeux'),'https://purinstinctgames.com');
    if(u.origin!=='https://purinstinctgames.com'||!/^\/jeux(?:\.html|\/.*)?$/.test(u.pathname))return '/jeux';
    u.searchParams.delete('access');
    return u.pathname+u.search;
  }catch{return '/jeux';}
}
export default {
 async fetch(request){
   if(request.method!=='POST')return new Response('Method not allowed',{status:405,headers:{...headers,Allow:'POST'}});
   let form;try{form=await request.formData();}catch{return new Response('Invalid request',{status:400,headers});}
   const destination=returnPath(form.get('returnTo'));
   const code=process.env.GAMES_ACCESS_CODE, secret=process.env.GAMES_SESSION_SECRET;
   if(!code||!secret)return new Response('Access temporarily unavailable',{status:503,headers});
   if(String(form.get('code')||'')!==code){
     const u=new URL(destination,'https://purinstinctgames.com');u.searchParams.set('access','denied');
     return new Response(null,{status:303,headers:{...headers,Location:u.pathname+u.search}});
   }
   const token=await signToken({purpose:'games-library',exp:Date.now()+TTL},secret);
   return new Response(null,{status:303,headers:{...headers,Location:destination,'Set-Cookie':`pig_games=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${TTL/1000}`}});
 }
};
