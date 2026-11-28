// ساخت QR برندشده پارسه:  npm i qrcode@1.5.4 && node tools/make-qr.js <URL> qr.svg
const QR=require('qrcode'),fs=require('fs');
const url=process.argv[2], out=process.argv[3];
const q=QR.create(url,{errorCorrectionLevel:'H'}); const n=q.modules.size, d=q.modules.data;
const m=4, S=n+2*m, logo=Math.round(n*0.22), lo=Math.floor((n-logo)/2)+m;
const inLogo=(x,y)=>x>=lo-1&&x<lo+logo+1&&y>=lo-1&&y<lo+logo+1;
const isEye=(x,y)=>(x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7);
let dots='';
for(let y=0;y<n;y++)for(let x=0;x<n;x++){ if(!d[y*n+x]||isEye(x,y)||inLogo(x+m,y+m))continue;
 dots+=`<rect x="${x+m}" y="${y+m}" width="1.02" height="1.02" rx=".18"/>`;}
const eye=(x,y)=>`<rect x="${x+m+.5}" y="${y+m+.5}" width="6" height="6" rx="1.8" fill="none" stroke="#f05a25" stroke-width="1"/><rect x="${x+m+2}" y="${y+m+2}" width="3" height="3" rx=".9" fill="#f05a25"/>`;
const img='data:image/png;base64,'+fs.readFileSync(require('path').join(__dirname,'../images/logo-circle.png')).toString('base64');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="1000" height="1000" shape-rendering="geometricPrecision"><rect width="${S}" height="${S}" fill="#fff"/><g fill="#2b1d16">${dots}</g>${eye(0,0)}${eye(n-7,0)}${eye(0,n-7)}<image href="${img}" x="${lo}" y="${lo}" width="${logo}" height="${logo}"/></svg>`;
fs.writeFileSync(out,svg);console.log('modules',n);
