import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(here),head='0f02f704f163085cca4022d26415a8363c7d46b6';
const run=(args,opts={})=>execFileSync('git',args,{cwd:root,encoding:'utf8',...opts});
assert.equal(run(['rev-parse','origin/main']).trim(),head,'source changed, coordinate owner');
const dirty=run(['status','--porcelain','--untracked-files=no']);
const files=['netlify/functions/admin-session.mjs','netlify/functions/admin-progress.mjs','src/admin-progress.mjs','src/app.js','index.html','sw.js'];
const src=Object.fromEntries(files.map(f=>[f,run(['show',head+':'+f])]));
const replace=(s,a,b)=>{assert.equal(s.split(a).length-1,1,'source match '+a);return s.replace(a,()=>b)};
let session=src[files[0]];
session=replace(session,"import {configured,validKey,adminCookie,logoutCookie,authorized,sameOrigin,respond} from './_admin-session.mjs';","import {logoutCookie,sameOrigin,respond} from './_admin-session.mjs';");
session=session.slice(0,session.indexOf('// Owner auto-admin'))+
"// Existing account and membership are the authority; no separate key or admin cookie grants access.\n"+
"export async function familyAdminDecision(credential,{config=readCentralConfig(),fetchImpl,oauth2Client}={}){\n"+
" if(typeof credential!=='string'||credential.length<16||credential.length>8192)return {authorized:false,error:'FAMILY_LOGIN_REQUIRED',status:401};\n"+
" if(config.missing.length)return {authorized:false,error:'ADMIN_ACCOUNT_CONFIG_UNAVAILABLE',status:503};\n"+
" let sub;try{const client=deviceAwareOAuthClient(oauth2Client||new googleAuthLibrary.OAuth2Client(),createDeviceTokens(config.ticketSecret));sub=await subjectVerifier(client,config.clientIds)(credential)}catch{return {authorized:false,error:'ADMIN_ACCOUNT_AUTH_FAILED',status:401}}\n"+
" try{const drive=createDriveClient({...config.drive,...(fetchImpl?{fetchImpl}:{})});const rows=await createDriveMembershipProvider({drive,folderId:config.folderId})({provider:'GOOGLE_OIDC',subject:sub});return rows.some(r=>r.status==='ACTIVE'&&Array.isArray(r.permissions)&&r.permissions.includes('TAKY_ADMIN'))?{authorized:true,status:200}:{authorized:false,error:'ADMIN_PERMISSION_DENIED',status:403}}catch{return {authorized:false,error:'ADMIN_MEMBERSHIP_UNAVAILABLE',status:503}}\n"+
"}\n"+
"export async function familyAdmin(credential,options){return (await familyAdminDecision(credential,options)).authorized}\n"+
"export async function requestAdminDecision(request){const h=request.headers.get('authorization')||'';const m=h.match(/^Bearer ([^\\s]+)$/);return familyAdminDecision(m?.[1]||'')}\n"+
"export default async request=>{\n"+
" if(request.method==='GET'){const d=await requestAdminDecision(request);return respond({ok:d.authorized,authorized:d.authorized,...(d.error?{error:d.error}:{})},d.status)}\n"+
" if(request.method==='DELETE'){if(!sameOrigin(request))return respond({ok:false,error:'ORIGIN_DENIED'},403);return respond({ok:true,authorized:false},200,{'Set-Cookie':logoutCookie()})}\n"+
" return respond({ok:false,authorized:false,error:'ACCOUNT_LOGIN_REQUIRED'},405,{Allow:'GET, DELETE'});\n"+
"};\n";
let progress=replace(src[files[1]],"import {configured,authorized,adminEnv,respond} from './_admin-session.mjs';","import {adminEnv,respond} from './_admin-session.mjs';\nimport {requestAdminDecision} from './admin-session.mjs';");
progress=replace(progress," if(!configured()||!authorized(request))return respond({ok:false,error:'ADMIN_AUTH_REQUIRED'},401);"," const decision=await requestAdminDecision(request);if(!decision.authorized)return respond({ok:false,error:decision.error},decision.status);");
let client=src[files[2]];
const tail=client.slice(client.indexOf('const label='));
client="// Existing family credential, revalidated by server per request. Never fall back to an old admin cookie.\n"+
"const SESSION='/.netlify/functions/admin-session', DATA='/.netlify/functions/admin-progress';\n"+
"async function getJSON(response){try{return await response.json()}catch{return null}}\n"+
"async function accountRequest(url,runtime=globalThis.TAKY_FAMILY_RUNTIME){try{if(!runtime||runtime!==globalThis.TAKY_FAMILY_RUNTIME)return {ok:false,error:'FAMILY_LOGIN_REQUIRED'};const token=await runtime.getToken();if(!token||runtime!==globalThis.TAKY_FAMILY_RUNTIME)return {ok:false,error:'FAMILY_LOGIN_REQUIRED'};const r=await fetch(url,{credentials:'omit',cache:'no-store',headers:{Authorization:'Bearer '+token}}),p=await getJSON(r);if(runtime!==globalThis.TAKY_FAMILY_RUNTIME)return {ok:false,error:'FAMILY_SESSION_CHANGED'};return r.ok&&p?.ok===true?p:{ok:false,error:p?.error||'ADMIN_ENDPOINT_UNAVAILABLE'}}catch{return {ok:false,error:'ADMIN_ENDPOINT_UNAVAILABLE'}}}\n"+
"export async function adminSession(runtime){const p=await accountRequest(SESSION,runtime);return {authorized:p.authorized===true,error:p.error||null}}\n"+
"// Old cached clients must not send a key or mint a separate session. Retain import compatibility only.\n"+
"export async function adminLogin(){return {authorized:false,error:'ACCOUNT_LOGIN_REQUIRED'}}\n"+
"export async function adminFamilyLogin(){return adminSession()}\n"+
"export async function adminLogout(){try{await fetch(SESSION,{method:'DELETE',credentials:'same-origin',cache:'no-store'})}catch{}}\n"+
"export async function readAdminProgress(runtime){const p=await accountRequest(DATA,runtime);if(!p.ok)return p;return p.schema==='TAKY_MOBILE_ADMIN_PROGRESS_SNAPSHOT_V1'?p:{ok:false,error:'ADMIN_SCHEMA_MISMATCH'}}\n"+tail;
let app=replace(src[files[3]],"import { adminSession, adminLogin, adminFamilyLogin, adminLogout, readAdminProgress, renderAdminProgress }","import { adminSession, adminLogout, readAdminProgress, renderAdminProgress }");
app=replace(app,"let adminAuthorized=false;","let adminAuthorized=false;\nlet adminRevision=0;");
app=replace(app,"  document.getElementById('adminLoginBtn').textContent=adminAuthorized?'관리자 열기':'관리자 로그인';","  const button=document.getElementById('adminLoginBtn');button.hidden=!adminAuthorized;button.textContent='관리';\n  if(!adminAuthorized){document.getElementById('adminProgress').replaceChildren();document.getElementById('adminProgressStatus').textContent='';}");
const a=app.indexOf('async function refreshAdminProgress(){'),b=app.indexOf('function bindNavigation()',a);assert.ok(a>0&&b>a);
app=app.slice(0,a)+
"const adminErrors={ADMIN_ACCOUNT_CONFIG_UNAVAILABLE:'관리 권한 확인 서버 설정을 확인할 수 없습니다.',ADMIN_ACCOUNT_AUTH_FAILED:'계정 인증이 만료되었거나 확인되지 않았습니다.',ADMIN_MEMBERSHIP_UNAVAILABLE:'관리 권한 정보를 읽을 수 없습니다.',ADMIN_ENDPOINT_UNAVAILABLE:'관리 권한 확인 서버 연결 불가'};\n"+
"function adminNotice(error){const node=document.getElementById('adminAccessStatus');node.textContent=adminErrors[error]||'';node.hidden=!node.textContent;}\n"+
"async function refreshAdminProgress(){\n"+
"  if(!adminAuthorized)return;const rev=adminRevision,runtime=globalThis.TAKY_FAMILY_RUNTIME;\n"+
"  const status=document.getElementById('adminProgressStatus');status.textContent='관리자 관제 확인 중…';\n"+
"  const value=await readAdminProgress(runtime);if(rev!==adminRevision||runtime!==globalThis.TAKY_FAMILY_RUNTIME||!adminAuthorized)return;\n"+
"  if(!value.ok&&['FAMILY_LOGIN_REQUIRED','FAMILY_SESSION_CHANGED','ADMIN_ACCOUNT_AUTH_FAILED','ADMIN_PERMISSION_DENIED','ADMIN_MEMBERSHIP_UNAVAILABLE','ADMIN_ACCOUNT_CONFIG_UNAVAILABLE','ADMIN_ENDPOINT_UNAVAILABLE'].includes(value.error)){setAdminAccess(false);adminNotice(value.error);return}\n"+
"  status.textContent=value.ok?'워크벤치 기준 · 조회 전용':'조회 제한: '+(value.error||'연결 불가');renderAdminProgress(document.getElementById('adminProgress'),value);\n"+
"}\n"+
"function bindAdminProgress(){\n"+
"  document.getElementById('adminLoginBtn').addEventListener('click',()=>{if(adminAuthorized){activateScreen('admin');void refreshAdminProgress()}});\n"+
"  document.getElementById('adminProgressRefreshBtn').addEventListener('click',refreshAdminProgress);\n"+
"  document.getElementById('adminLogoutBtn').addEventListener('click',()=>activateScreen('taky'));\n"+
"  window.addEventListener('taky-central-auth-ready',()=>void checkAdminSession());\n"+
"  window.addEventListener('taky-central-auth-cleared',()=>{adminRevision++;setAdminAccess(false);adminNotice(null);void adminLogout()});\n"+
"}\n"+
"async function checkAdminSession(){const rev=++adminRevision,runtime=globalThis.TAKY_FAMILY_RUNTIME;setAdminAccess(false);adminNotice(null);if(!runtime)return;const value=await adminSession(runtime);if(rev!==adminRevision||runtime!==globalThis.TAKY_FAMILY_RUNTIME)return;setAdminAccess(value.authorized);if(adminAuthorized)await refreshAdminProgress();else adminNotice(value.error)}\n\n"+app.slice(b);
const oa=app.indexOf('  // Owner auto-admin:'),ob=app.indexOf('  createFamilySignin().mount();',oa);assert.ok(oa>0&&ob>oa);app=app.slice(0,oa)+app.slice(ob);
let html=replace(src[files[4]],'<button id="adminLoginBtn" class="status-chip" type="button">관리자 로그인</button>','<button id="adminLoginBtn" class="status-chip" type="button" hidden>관리</button>');
html=replace(html,'<button id="adminLogoutBtn" class="small-btn" type="button">관리자 로그아웃</button>','<button id="adminLogoutBtn" class="small-btn" type="button">관리 닫기</button>');
const ha=html.indexOf('  <div id="adminLoginSheet"'),hb=html.indexOf('  <input id="resumeFileInput"',ha);assert.ok(ha>0&&hb>ha);html=html.slice(0,ha)+html.slice(hb);
html=replace(html,'<section id="familyHub"','<p id="adminAccessStatus" role="status" hidden></p>\n        <section id="familyHub"');
let sw=replace(src[files[5]],"const CACHE='taky-mobile-mvp-v10-team-game';","const CACHE='taky-mobile-b12-account-admin-local-candidate';");
sw=replace(sw,"  './src/admin-status.mjs',","  './src/admin-status.mjs',\n  './src/admin-progress.mjs',");
const out=Object.fromEntries(files.map((f,i)=>[f,[session,progress,client,app,html,sw][i]]));
for(const f of files.filter(f=>f.endsWith('.mjs')||f.endsWith('.js')))execFileSync('node',['--input-type=module','--check'],{input:out[f],stdio:['pipe','pipe','pipe']});
const diff=execFileSync('python',['-B','-X','utf8','-c','import sys,json,difflib; d=json.load(sys.stdin); sys.stdout.buffer.write("".join("".join(difflib.unified_diff(a.splitlines(True),b.splitlines(True),fromfile="a/"+f,tofile="b/"+f)) for f,a,b in d).encode("utf-8"))'],{input:JSON.stringify(files.map(f=>[f,src[f],out[f]])),encoding:'utf8'});
const patch=path.join(here,'B12_account_admin_0f02f70.patch');
fs.writeFileSync(patch,diff,'utf8');
// Test against origin snapshot via temporary git index, not dirty worktree.
const idx=path.join(here,'B12_account_admin_check.index');
assert.ok(!fs.existsSync(idx),'existing QA index; no overwrite');
try{const env={...process.env,GIT_INDEX_FILE:idx};run(['read-tree',head],{env});run(['apply','--cached','--check',patch],{env});}finally{if(fs.existsSync(idx))fs.unlinkSync(idx)}
// Use actual transformed endpoint code with synthetic identity/provider only. No external calls.
const uri=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const mock=uri("export default {OAuth2Client:class{}};export function readCentralConfig(){return {missing:globalThis.fixtureMissing||[],ticketSecret:'synthetic',clientIds:['fixture'],drive:{},folderId:'fixture'}};export function createDriveClient(){return {}};export function createDriveMembershipProvider(){return async ({subject})=>{if(globalThis.fixtureFail)throw Error('fixture');return globalThis.fixtureRows[subject]||[]}};export function createDeviceTokens(){return {}};export function deviceAwareOAuthClient(c){return c};export function subjectVerifier(){return async t=>{if(!t.startsWith('fixture-')||t==='fixture-invalid-token')throw Error('invalid');return t}}");
const helper=uri(run(['show',head+':netlify/functions/_admin-session.mjs']));
const sessUri=uri(session.replaceAll("'google-auth-library'","'"+mock+"'").replaceAll("'./_central_host.mjs'","'"+mock+"'").replaceAll("'./_central_drive.mjs'","'"+mock+"'").replaceAll("'./_family_device.mjs'","'"+mock+"'").replaceAll("'./_admin-session.mjs'","'"+helper+"'"));
const endpoint=(await import(sessUri)).default;
const data=(await import(uri(progress.replaceAll("'./_admin-session.mjs'","'"+helper+"'").replaceAll("'./admin-session.mjs'","'"+sessUri+"'")))).default;
delete process.env.TAKY_ADMIN_ACCESS_KEY;delete process.env.TAKY_ADMIN_SESSION_SECRET;
globalThis.fixtureRows={'fixture-owner-token':[{status:'ACTIVE',permissions:['TAKY_ADMIN']}],'fixture-child-token':[{status:'ACTIVE',permissions:[]}],'fixture-inactive-token':[{status:'INACTIVE',permissions:['TAKY_ADMIN']}]};
process.env.TAKY_ADMIN_PROGRESS_JSON=JSON.stringify({schema:'TAKY_MOBILE_ADMIN_PROGRESS_SNAPSHOT_V1',projects:[],work:[],alerts:[],coverage:{},counts:{}});
let checks=0;
const req=(token,method='GET',extra={})=>new Request('https://example.invalid/.netlify/functions/admin-session',{method,headers:{...(token?{authorization:'Bearer '+token}:{}),...extra}});
for(const [token,status] of [['fixture-owner-token',200],['fixture-child-token',403],['fixture-inactive-token',403],['fixture-invalid-token',401],[null,401]]){assert.equal((await endpoint(req(token))).status,status);assert.equal((await data(req(token))).status,status);checks+=2}
assert.equal((await data(req(null,'GET',{cookie:'taky_admin_session=legacy'}))).status,401);checks++;
assert.equal((await endpoint(req(null,'POST',{origin:'https://example.invalid'}))).status,405);checks++;
globalThis.fixtureRows['fixture-owner-token'][0].permissions=[];assert.equal((await data(req('fixture-owner-token'))).status,403);checks++;
globalThis.fixtureRows['fixture-owner-token'][0].permissions=['TAKY_ADMIN'];globalThis.fixtureMissing=['config'];assert.equal((await endpoint(req('fixture-owner-token'))).status,503);checks++;globalThis.fixtureMissing=[];globalThis.fixtureFail=true;assert.equal((await data(req('fixture-owner-token'))).status,503);checks++;globalThis.fixtureFail=false;
assert.equal((await endpoint(req(null,'DELETE',{origin:'https://other.invalid'}))).status,403);checks++;
const clientApi=await import(uri(client));let fetched=0;globalThis.fetch=async(u,o)=>{fetched++;assert.equal(o.credentials,'omit');assert.equal(o.headers.Authorization,'Bearer fixture-owner-token');return u.endsWith('admin-session')?endpoint(req('fixture-owner-token')):data(req('fixture-owner-token'))};
assert.equal((await clientApi.adminSession()).authorized,false);assert.equal(fetched,0);checks++;
const runtime={getToken:async()=>'fixture-owner-token'};globalThis.TAKY_FAMILY_RUNTIME=runtime;assert.equal((await clientApi.adminSession()).authorized,true);assert.equal((await clientApi.readAdminProgress()).ok,true);checks+=2;
let resolve;globalThis.TAKY_FAMILY_RUNTIME={getToken:()=>new Promise(r=>resolve=r)};const late=clientApi.adminSession();delete globalThis.TAKY_FAMILY_RUNTIME;resolve('fixture-owner-token');assert.equal((await late).authorized,false);checks++;
assert.equal((await clientApi.adminLogin('legacy')).authorized,false);checks++;
assert.ok(!html.includes('id="adminLoginKey"')&&html.includes('id="adminLoginBtn" class="status-chip" type="button" hidden'));checks++;
assert.equal(run(['status','--porcelain','--untracked-files=no']),dirty);
console.log(JSON.stringify({head,checks,patch,sourceUnchanged:true,scope:'actual candidate endpoints + client with synthetic identity and membership, syntax and origin-index apply check; not real login or browser UX',legacyKey:'disabled in local proposal only'},null,2));
