import {proxy} from './proxy.js';

// Static files are served from dist/ first; only unmatched paths reach this Worker.
const ROUTES=new Map([
  ['/spawn/api/events',['/api/events']],
  ['/spawn/api/status',['/api/status']],
  ['/spawn/api/stream',['/api/stream',{stream:true}]],
]);

export default {
  fetch(request,env){
    const route=ROUTES.get(new URL(request.url).pathname);
    if(!route)return new Response('Not found',{status:404});
    if(request.method!=='GET')return new Response('Method not allowed',{status:405,headers:{Allow:'GET'}});
    return proxy({request,env},...route);
  },
};
