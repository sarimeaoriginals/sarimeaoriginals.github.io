/* qrcode-generator 1.4.4 — (c) Kazuhiko Arase, MIT license — draws the hard-copy UPI QR with the amount */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
/* ======================================================
   Sarimea Originals — ordering flow
   Settings
====================================================== */
const WHATSAPP_NUMBER = "918402849739";
const SHEET_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbznM6wF-h_tEw1KEJgqDeKa4XRrdpu-n0asYLr0JvLI1zflLhDScGRj6nl6w_6qFsLo/exec";
const UPI_ID = "";
const PDF_QR_IMAGE = "phonepe-qr.jpg";
const PDF_UPI_ID = "8402849739@ibl";
const PDF_UPI_NAME = "Sarimea Originals";
const PDF_WA_NUMBER = "918402849739";

const BOOK_PRICE = 150;
const DELIVERY_CHARGE = 50;
const DELIVERY_PER_COPY = true;
const PDF_PRICE = 100;
const ISLAMER_RELEASE = "17 January 2027";
const BARAK_VALLEY_DISTRICTS = ["Hailakandi", "Cachar", "Sribhumi (Karimganj)"];

const BOOKS = [
  { id: "torikay", status: "available", titleEn: "Torikay Noksbondi Mujaddedi", page: "book-torikay-noksbondi-mujaddedi.html" },
  { id: "islamer", status: "prebook", titleEn: "Islamer Taale Bigyan", page: "book-islamer-taale-bigyan.html" },
  { id: "voiceup", status: "pdf", pdfPrice: PDF_PRICE, titleEn: "VOICE UP", page: "book-voice-up.html" }
];

/* ======================================================
   Helpers
====================================================== */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rupee = n => "\u20B9" + n;
const waLink = text => "https://api.whatsapp.com/send?phone=" + WHATSAPP_NUMBER + "&text=" + encodeURIComponent(text);
function genOrderId(prefix) {
  const d = new Date(), p = n => String(n).padStart(2, "0");
  return prefix + "-" + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes()) + Math.random().toString(36).slice(2, 4).toUpperCase();
}
function nowText() { return new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }); }
function logToSheet(payload) {
  if (!SHEET_WEBAPP_URL) return Promise.resolve();
  try {
    return fetch(SHEET_WEBAPP_URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }).catch(() => {});
  } catch (e) { return Promise.resolve(); }
}
function openWhatsApp(link, saving) {
  const wait = new Promise(r => setTimeout(r, 1500));
  Promise.race([Promise.resolve(saving), wait]).then(() => { location.href = link; });
}
const deliveryFor = q => DELIVERY_PER_COPY ? DELIVERY_CHARGE * q : DELIVERY_CHARGE;
const ICON = id => `<svg class="ico"><use href="#${id}"/></svg>`;
const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.userAgentData && navigator.userAgentData.mobile);
const pdfBar = n => `<div class="pay-steps" aria-hidden="true">${[1, 2, 3].map(i => `<span class="${i <= n ? "on" : ""}"></span>`).join("")}</div>`;
const modalTop = () => [modal, $(".modal-box"), $("#orderBody")].forEach(el => { if (el) el.scrollTop = 0; });

document.querySelectorAll(".js-wa-general").forEach(a => {
  a.href = waLink("Assalamu alaikum, Sarimea Originals. I have a question about your books.");
  a.target = "_blank"; a.rel = "noopener";
});

/* ======================================================
   Modal shell
====================================================== */
const modal = $("#orderModal");
let lastFocus = null;
function openModal(title, sub, body) {
  lastFocus = document.activeElement;
  $("#orderTitle").textContent = title;
  $("#orderSub").textContent = sub || "";
  $("#orderBody").innerHTML = body;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => { const f = modal.querySelector("input"); if (f && window.innerWidth > 640) f.focus(); }, 60);
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
if (modal) {
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
}
function showError(msg) {
  const box = $("#formAlert");
  if (!box) return;
  box.innerHTML = `<div class="alert alert-error" role="alert">${msg}</div>`;
  box.scrollIntoView({ block: "nearest" });
}

/* ======================================================
   Order buttons (any page element with data-hard / data-pdf)
====================================================== */
document.addEventListener("click", e => {
  const h = e.target.closest("[data-hard]");
  const p = e.target.closest("[data-pdf]");
  const n = e.target.closest("[data-notify]");
  if (h) { e.preventDefault(); openHardModal(h.dataset.hard); }
  if (p) { e.preventDefault(); openPdfModal(p.dataset.pdf); }
  if (n) { e.preventDefault(); openNotifyModal(); }
});

/* ======================================================
   Hard copy: address -> UPI QR (total) -> screenshot on WhatsApp
====================================================== */
let hardBook = null, hardQty = 1, hardOrder = null;
const hardTotal = () => BOOK_PRICE * hardQty + deliveryFor(hardQty);
function hardUpiLink(amount) {
  return "upi://pay?pa=" + PDF_UPI_ID + "&pn=" + encodeURIComponent(PDF_UPI_NAME) + "&am=" + amount + "&cu=INR";
}
function hardQrDataUrl(amount) {
  try {
    const qr = qrcode(0, "M"); qr.addData(hardUpiLink(amount)); qr.make();
    const n = qr.getModuleCount(), quiet = 4, cell = Math.max(4, Math.floor(840 / (n + quiet * 2)));
    const size = (n + quiet * 2) * cell, c = document.createElement("canvas"); c.width = c.height = size;
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, size, size); g.fillStyle = "#111";
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (qr.isDark(r, k)) g.fillRect((k + quiet) * cell, (r + quiet) * cell, cell, cell);
    return c.toDataURL("image/png");
  } catch (e) { return PDF_QR_IMAGE; }
}
function priceBox() {
  const d = deliveryFor(hardQty), total = BOOK_PRICE * hardQty + d;
  return `<div class="price-row"><span>Book price (${rupee(BOOK_PRICE)} x ${hardQty})</span><span>${rupee(BOOK_PRICE * hardQty)}</span></div>
    <div class="price-row"><span>Delivery${DELIVERY_PER_COPY ? ` (${rupee(DELIVERY_CHARGE)} x ${hardQty})` : ""}</span><span>${rupee(d)}</span></div>
    <div class="price-row total"><span>Total to pay</span><span>${rupee(total)}</span></div>`;
}
function openHardModal(id) {
  hardBook = BOOKS.find(b => b.id === id);
  if (!hardBook) return;
  hardQty = 1;
  const pre = hardBook.status === "prebook";
  if (!(hardOrder && hardOrder.book === hardBook.id)) hardOrder = null;
  if (hardOrder) hardQty = hardOrder.qty;
  openModal((pre ? "Pre-book hard copy" : "Order hard copy"), hardBook.titleEn, "");
  hardStep1();
}
function hardStep1() {
  const pre = hardBook.status === "prebook", o = hardOrder || {}, val = k => o[k] ? esc(o[k]) : "";
  $("#orderBody").innerHTML = `${pdfBar(1)}
    <div class="step-label">Step 1 of 3</div>
    <h4 class="step-title">Your name and delivery address</h4>
    <form id="hardForm" novalidate style="margin-top:14px">
      <div id="formAlert" aria-live="polite"></div>
      <div class="field"><label for="hName">Full name *</label><input id="hName" required autocomplete="name" placeholder="Your full name" value="${val("name")}"></div>
      <div class="field"><label for="hPhone">WhatsApp number *</label><input id="hPhone" type="tel" inputmode="numeric" maxlength="10" required autocomplete="tel-national" placeholder="10-digit number" value="${val("phone")}"></div>
      <div class="field"><label for="hAddress">Full address *</label><textarea id="hAddress" required autocomplete="street-address" placeholder="House, village or town, post office">${val("address")}</textarea></div>
      <div class="field"><label for="hLandmark">Landmark</label><input id="hLandmark" placeholder="Near mosque, school (optional)" value="${val("landmark")}"></div>
      <div class="form-grid">
        <div class="field"><label for="hDistrict">District *</label><select id="hDistrict" required><option value="">Select district</option>${BARAK_VALLEY_DISTRICTS.map(d => `<option${o.district === d ? " selected" : ""}>${d}</option>`).join("")}</select></div>
        <div class="field"><label for="hPin">PIN code *</label><input id="hPin" inputmode="numeric" maxlength="6" required autocomplete="postal-code" placeholder="6-digit PIN" value="${val("pin")}"></div>
      </div>
      <div class="field"><label>Quantity</label><div class="qty-row"><button type="button" class="qty-btn" data-q="-1" aria-label="One less">-</button><span class="qty-val" id="qtyVal">${hardQty}</span><button type="button" class="qty-btn" data-q="1" aria-label="One more">+</button></div></div>
      <div class="price-box" id="priceBox">${priceBox()}</div>
      ${pre ? `<div class="note">Pre-booking: this book releases on <b>${ISLAMER_RELEASE}</b>. Your copy is delivered after release.</div>` : ""}
      <div class="note">Delivery is available in Hailakandi, Cachar and Sribhumi (Karimganj) only. Next: pay <b id="hNoteTotal">${rupee(hardTotal())}</b> by UPI QR.</div>
      <button type="submit" class="btn btn-primary btn-block" style="margin-top:16px">Next: pay <span id="hBtnTotal">${rupee(hardTotal())}</span></button>
    </form>`;
  $("#hardForm").addEventListener("click", e => {
    const q = e.target.closest("[data-q]"); if (!q) return;
    hardQty = Math.min(20, Math.max(1, hardQty + +q.dataset.q));
    $("#qtyVal").textContent = hardQty;
    $("#priceBox").innerHTML = priceBox();
    const t = hardTotal();
    $("#hNoteTotal").textContent = $("#hBtnTotal").textContent = rupee(t);
  });
  $("#hardForm").addEventListener("submit", submitHard);
  modalTop();
}
function submitHard(e) {
  e.preventDefault();
  const v = id => $("#" + id).value.trim();
  const name = v("hName"), phone = v("hPhone").replace(/\D/g, ""), address = v("hAddress"), landmark = v("hLandmark"), district = v("hDistrict"), pin = v("hPin");
  if (!name) return showError("Please enter your name.");
  if (!/^[6-9][0-9]{9}$/.test(phone)) return showError("Enter a valid 10-digit WhatsApp number.");
  if (!address) return showError("Please enter your full address.");
  if (!district) return showError("Please select your district.");
  if (!/^[0-9]{6}$/.test(pin)) return showError("Enter a valid 6-digit PIN code.");
  const pre = hardBook.status === "prebook";
  const delivery = deliveryFor(hardQty), total = BOOK_PRICE * hardQty + delivery;
  const keep = hardOrder && hardOrder.orderId && hardOrder.book === hardBook.id;
  hardOrder = { book: hardBook.id, name, phone, address, landmark, district, pin, qty: hardQty, bookTotal: BOOK_PRICE * hardQty, delivery, total, pre,
    orderId: keep ? hardOrder.orderId : genOrderId(pre ? "SM-PRE" : "SM") };
  hardStep2();
}
function hardStep2() {
  const t = hardOrder.total, qrSrc = hardQrDataUrl(t);
  $("#orderBody").innerHTML = `${pdfBar(2)}
    <div class="step-label">Step 2 of 3</div>
    <h4 class="step-title">Scan the QR and pay ${rupee(t)}</h4>
    <div class="qr-card">
      <img src="${qrSrc}" alt="UPI QR code to pay ${rupee(t)}" width="880" height="880" id="hardQrImg">
      <div class="payee">UPI ID: <b>${esc(PDF_UPI_ID)}</b></div>
    </div>
    <div style="text-align:center"><span class="amount-pill">${rupee(t)} <small>only</small></span></div>
    <div class="apps-line">Book ${rupee(hardOrder.bookTotal)} + delivery ${rupee(hardOrder.delivery)} - ${hardOrder.qty} ${hardOrder.qty > 1 ? "copies" : "copy"}</div>
    <div class="apps-line">PhonePe, Google Pay, Paytm or any UPI app</div>
    <div class="pay-actions">
      ${isMobile() ? `<a class="btn btn-primary btn-block" id="upiBtn" href="${hardUpiLink(t)}">Pay with UPI app - ${rupee(t)}</a>` : ""}
      <div class="pay-row2">
        <a class="link-btn" href="${qrSrc}" download="Sarimea-UPI-QR-${t}.png">Save QR</a>
        <button type="button" class="link-btn" id="copyUpi">Copy UPI ID</button>
      </div>
    </div>
    <div class="note">${isMobile() ? "On this phone: tap <b>Pay with UPI app</b>, or save the QR and scan it from your gallery. " : ""}Pay exactly <b>${rupee(t)}</b> and take a <b>screenshot</b> of the payment.</div>
    <button type="button" class="btn btn-primary btn-block" id="paidNext" style="margin-top:16px">I have paid - next</button>
    <div style="text-align:center;margin-top:6px"><button type="button" class="link-btn" id="hardBack1">Back</button></div>`;
  modalTop();
  $("#paidNext").addEventListener("click", hardStep3);
  $("#hardBack1").addEventListener("click", () => { hardQty = hardOrder.qty; hardStep1(); });
  $("#copyUpi").addEventListener("click", e => {
    const b = e.currentTarget, done = () => { const was = b.innerHTML; b.textContent = "Copied"; setTimeout(() => b.innerHTML = was, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(PDF_UPI_ID).then(done, () => prompt("UPI ID", PDF_UPI_ID));
    else prompt("UPI ID", PDF_UPI_ID);
  });
}
function hardWaText() {
  const o = hardOrder;
  return `*${o.pre ? "Pre-booking" : "New order"} - Hard copy*\n*SARIMEA ORIGINALS*\n\n` +
    `Book: ${hardBook.titleEn}\n` + (o.pre ? `Release: ${ISLAMER_RELEASE}\n` : "") +
    `Qty: ${o.qty}\nName: ${o.name}\nPhone: ${o.phone}\nAddress: ${o.address}` + (o.landmark ? `\nLandmark: ${o.landmark}` : "") +
    `\nDistrict: ${o.district}\nPIN: ${o.pin}\n\nBook: ${rupee(o.bookTotal)} + Delivery: ${rupee(o.delivery)} = *${rupee(o.total)}*\nOrder ID: ${o.orderId}\nDate: ${nowText()}\n\n` +
    `I have paid ${rupee(o.total)} by UPI. Sending the payment screenshot now. Please confirm my order.`;
}
function hardStep3() {
  const o = hardOrder;
  $("#orderBody").innerHTML = `${pdfBar(3)}
    <div class="step-label">Step 3 of 3</div>
    <h4 class="step-title">Send the payment screenshot on WhatsApp</h4>
    <div class="summary-box">
      <div><span>Name</span><b>${esc(o.name)}</b></div>
      <div><span>WhatsApp</span><b>${esc(o.phone)}</b></div>
      <div><span>Book</span><b>${esc(hardBook.titleEn)} x ${o.qty}</b></div>
      <div><span>Deliver to</span><b>${esc(o.district)} - ${esc(o.pin)}</b></div>
      <div><span>Paid</span><b>${rupee(o.total)}</b></div>
    </div>
    <ol class="next-steps">
      <li><span>Tap the green button. WhatsApp opens with your order written out.</span></li>
      <li><span>Attach your <b>payment screenshot</b> and press <b>Send</b>.</span></li>
      <li><span>${o.pre ? `Your copy is reserved and delivered after release (${ISLAMER_RELEASE}).` : `We check the payment and deliver the book to your address.`}</span></li>
    </ol>
    <a class="btn btn-wa btn-block" id="paidWa" href="${waLink(hardWaText())}" target="_blank" rel="noopener" style="margin-top:16px">${ICON("i-wa")}I have paid - send screenshot</a>
    <div style="text-align:center;margin-top:6px"><button type="button" class="link-btn" id="hardBack2">Back to QR</button></div>`;
  modalTop();
  $("#hardBack2").addEventListener("click", hardStep2);
  $("#paidWa").addEventListener("click", () => {
    logToSheet({ type: "hard_copy_order", orderId: o.orderId, preBooking: o.pre ? "yes" : "no", bookName: hardBook.titleEn, name: o.name, phone: o.phone, address: o.address, landmark: o.landmark, district: o.district, pin: o.pin, qty: o.qty, bookTotal: o.bookTotal, deliveryTotal: o.delivery, total: o.total, date: nowText() });
  });
}

/* ======================================================
   PDF: name + WhatsApp -> UPI QR (Rs 100) -> screenshot on WhatsApp
====================================================== */
let pdfBook = null, pdfBuyer = null;
function upiLink() {
  return "upi://pay?pa=" + PDF_UPI_ID + "&pn=" + encodeURIComponent(PDF_UPI_NAME) + "&am=" + PDF_PRICE + "&cu=INR";
}
function pdfWaText() {
  const pre = pdfBook.status === "prebook";
  return `Assalamu Alaikum.\nI have paid ${rupee(PDF_PRICE)} for the PDF.\n\n` +
    `Name: ${pdfBuyer.name}\nWhatsApp: ${pdfBuyer.phone}\nBook: ${pdfBook.titleEn} PDF` +
    (pre ? `\nPre-booking (release ${ISLAMER_RELEASE})` : "") +
    `\nOrder ID: ${pdfBuyer.orderId}\n\nSending the payment screenshot now. Please send the PDF.`;
}
function pdfWaLink() { return "https://wa.me/" + PDF_WA_NUMBER + "?text=" + encodeURIComponent(pdfWaText()); }

function openPdfModal(id) {
  pdfBook = BOOKS.find(b => b.id === id);
  if (!pdfBook) return;
  if (pdfBook.status === "pdf" && !pdfBook.pdfPrice) return openPdfWaModal(pdfBook);
  const pre = pdfBook.status === "prebook";
  openModal(pre ? "Pre-book PDF" : "Get the PDF", pdfBook.titleEn, "");
  pdfStep1();
}
function pdfStep1() {
  const pre = pdfBook.status === "prebook";
  $("#orderBody").innerHTML = `${pdfBar(1)}
    <div class="step-label">Step 1 of 3</div>
    <h4 class="step-title">Your name and WhatsApp number</h4>
    <form id="pdfForm" novalidate style="margin-top:14px">
      <div id="formAlert" aria-live="polite"></div>
      <div class="field"><label for="dName">Full name *</label><input id="dName" required autocomplete="name" placeholder="Your full name" value="${pdfBuyer ? esc(pdfBuyer.name) : ""}"></div>
      <div class="field"><label for="dPhone">WhatsApp number *</label><input id="dPhone" type="tel" inputmode="numeric" maxlength="10" required autocomplete="tel-national" placeholder="10-digit number" value="${pdfBuyer ? esc(pdfBuyer.phone) : ""}"></div>
      <div class="price-box"><div class="price-row total" style="border:0;margin:0;padding:0"><span>PDF price</span><span>${rupee(PDF_PRICE)}</span></div></div>
      <div class="note">${pre ? `Releases on <b>${ISLAMER_RELEASE}</b>. The PDF comes on WhatsApp on release day.` : "The PDF comes on WhatsApp after we check your payment."} Next: pay ${rupee(PDF_PRICE)} by UPI QR.</div>
      <button type="submit" class="btn btn-primary btn-block" style="margin-top:16px">Next: pay ${rupee(PDF_PRICE)}</button>
    </form>`;
  $("#pdfForm").addEventListener("submit", submitPdf);
}
function submitPdf(e) {
  e.preventDefault();
  const name = $("#dName").value.trim(), phone = $("#dPhone").value.trim().replace(/\D/g, "");
  if (!name) return showError("Please enter your name.");
  if (!/^[6-9][0-9]{9}$/.test(phone)) return showError("Enter a valid 10-digit WhatsApp number.");
  const pre = pdfBook.status === "prebook";
  const keep = pdfBuyer && pdfBuyer.orderId && pdfBuyer.book === pdfBook.id;
  pdfBuyer = { name, phone, book: pdfBook.id, orderId: keep ? pdfBuyer.orderId : genOrderId(pre ? "SM-PDFPRE" : "SM-PDF") };
  pdfStep2();
}
function pdfStep2() {
  $("#orderBody").innerHTML = `${pdfBar(2)}
    <div class="step-label">Step 2 of 3</div>
    <h4 class="step-title">Scan the QR and pay ${rupee(PDF_PRICE)}</h4>
    <div class="qr-card">
      <img src="${PDF_QR_IMAGE}" alt="PhonePe UPI QR code to pay ${rupee(PDF_PRICE)}" width="880" height="876">
      <div class="payee">UPI ID: <b>${esc(PDF_UPI_ID)}</b></div>
    </div>
    <div style="text-align:center"><span class="amount-pill">${rupee(PDF_PRICE)} <small>only</small></span></div>
    <div class="apps-line">PhonePe, Google Pay, Paytm or any UPI app</div>
    <div class="pay-actions">
      ${isMobile() ? `<a class="btn btn-primary btn-block" id="upiBtn" href="${upiLink()}">Pay with UPI app - ${rupee(PDF_PRICE)}</a>` : ""}
      <div class="pay-row2">
        <a class="link-btn" href="${PDF_QR_IMAGE}" download="Sarimea-UPI-QR.jpg">Save QR</a>
        <button type="button" class="link-btn" id="copyUpi">Copy UPI ID</button>
      </div>
    </div>
    <div class="note">${isMobile() ? "On this phone: tap <b>Pay with UPI app</b>, or save the QR and scan it from your gallery. " : ""}Pay exactly <b>${rupee(PDF_PRICE)}</b> and take a <b>screenshot</b> of the payment.</div>
    <button type="button" class="btn btn-primary btn-block" id="paidNext" style="margin-top:16px">I have paid - next</button>
    <div style="text-align:center;margin-top:6px"><button type="button" class="link-btn" id="pdfBack1">Back</button></div>`;
  $("#paidNext").addEventListener("click", pdfStep3);
  $("#pdfBack1").addEventListener("click", pdfStep1);
  $("#copyUpi").addEventListener("click", e => {
    const b = e.currentTarget, done = () => { const was = b.innerHTML; b.textContent = "Copied"; setTimeout(() => b.innerHTML = was, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(PDF_UPI_ID).then(done, () => prompt("UPI ID", PDF_UPI_ID));
    else prompt("UPI ID", PDF_UPI_ID);
  });
}
function pdfStep3() {
  const pre = pdfBook.status === "prebook";
  $("#orderBody").innerHTML = `${pdfBar(3)}
    <div class="step-label">Step 3 of 3</div>
    <h4 class="step-title">Send the payment screenshot on WhatsApp</h4>
    <div class="summary-box">
      <div><span>Name</span><b>${esc(pdfBuyer.name)}</b></div>
      <div><span>WhatsApp</span><b>${esc(pdfBuyer.phone)}</b></div>
      <div><span>Book</span><b>${esc(pdfBook.titleEn)} PDF</b></div>
      <div><span>Paid</span><b>${rupee(PDF_PRICE)}</b></div>
    </div>
    <ol class="next-steps">
      <li><span>Tap the green button. WhatsApp opens with your message ready.</span></li>
      <li><span>Attach your <b>payment screenshot</b> and press <b>Send</b>.</span></li>
      <li><span>${pre ? `The PDF comes on WhatsApp on release day (${ISLAMER_RELEASE}).` : `We check the payment and send the PDF on WhatsApp.`}</span></li>
    </ol>
    <a class="btn btn-wa btn-block" id="paidWa" href="${pdfWaLink()}" target="_blank" rel="noopener" style="margin-top:16px">${ICON("i-wa")}I have paid - send screenshot</a>
    <div style="text-align:center;margin-top:6px"><button type="button" class="link-btn" id="pdfBack2">Back to QR</button></div>`;
  $("#pdfBack2").addEventListener("click", pdfStep2);
  $("#paidWa").addEventListener("click", () => {
    logToSheet({ type: "pdf_order", orderId: pdfBuyer.orderId, preBooking: pre ? "yes" : "no", bookName: pdfBook.titleEn, name: pdfBuyer.name, phone: pdfBuyer.phone, total: PDF_PRICE, date: nowText() });
  });
}

/* ---------- PDF ordered on WhatsApp (book with no PDF price on the site) ---------- */
function openPdfWaModal(b) {
  openModal("Get the PDF", b.titleEn + " - PDF", `
    <form id="pdfWaForm" novalidate>
      <div id="formAlert" aria-live="polite"></div>
      <div class="field"><label for="wName">Full name *</label><input id="wName" required autocomplete="name" placeholder="Your full name"></div>
      <div class="field"><label for="wPhone">WhatsApp number *</label><input id="wPhone" type="tel" inputmode="numeric" maxlength="10" required autocomplete="tel-national" placeholder="10-digit number"></div>
      <div class="note">Order the PDF on WhatsApp. We reply there with the payment details and send the PDF.</div>
      <button type="submit" class="btn btn-primary btn-block" style="margin-top:16px">Order PDF on WhatsApp</button>
    </form>`);
  $("#pdfWaForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#wName").value.trim(), phone = $("#wPhone").value.trim().replace(/\D/g, "");
    if (!name) return showError("Please enter your name.");
    if (!/^[6-9][0-9]{9}$/.test(phone)) return showError("Enter a valid 10-digit WhatsApp number.");
    const orderId = genOrderId("SM-PDF");
    const saving = logToSheet({ type: "pdf_order", orderId, preBooking: "no", bookName: b.titleEn, name, phone, total: "", date: nowText() });
    const link = waLink(`Assalamu alaikum, I want the ${b.titleEn} PDF.\n\nName: ${name}\nWhatsApp: ${phone}\nOrder ID: ${orderId}`);
    $("#orderBody").innerHTML = successView({ heading: "Almost done", orderId, link,
      steps: ["Press <b>Send</b> in WhatsApp (it opened with your order).", "We reply with the payment details and send the PDF."] });
    openWhatsApp(link, saving);
  });
}
function successView({ heading, orderId, link, steps }) {
  return `<div class="success">
    <div class="success-icon"><svg width="30" height="30"><use href="#i-wa"/></svg></div>
    <h4>${heading}</h4>
    ${orderId ? `<div class="order-id">Order ID: ${orderId}</div>` : ""}
    <ol class="next-steps">${steps.map(s => `<li><span>${s}</span></li>`).join("")}</ol>
    <div class="btn-row">
      <a class="btn btn-wa" href="${link}" target="_blank" rel="noopener">${ICON("i-wa")}Open WhatsApp again</a>
      <button class="btn btn-outline" data-close>Close</button>
    </div>
  </div>`;
}

/* ---------- Notify me ---------- */
function openNotifyModal() {
  openModal("Notify me", "VOICE UP - printed copy", `
    <form id="notifyForm" novalidate>
      <div id="formAlert" aria-live="polite"></div>
      <div class="field"><label for="nName">Your name *</label><input id="nName" required autocomplete="name" placeholder="Your name"></div>
      <div class="field"><label for="nPhone">WhatsApp number *</label><input id="nPhone" type="tel" inputmode="numeric" maxlength="10" required autocomplete="tel-national" placeholder="10-digit number"></div>
      <div class="note">No payment. We just message you when the printed copy is available.</div>
      <button type="submit" class="btn btn-primary btn-block" style="margin-top:16px">${ICON("i-bell")}Notify me on WhatsApp</button>
    </form>`);
  $("#notifyForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#nName").value.trim(), phone = $("#nPhone").value.trim().replace(/\D/g, "");
    if (!name) return showError("Please enter your name.");
    if (!/^[6-9][0-9]{9}$/.test(phone)) return showError("Enter a valid 10-digit WhatsApp number.");
    const date = nowText();
    const saving = logToSheet({ type: "notify_voice_up", name, phone, book: "VOICE UP", date });
    const link = waLink(`*Notify me - VOICE UP*\n*SARIMEA ORIGINALS*\n\nName: ${name}\nPhone: ${phone}\n\nPlease tell me when the printed copy of VOICE UP is available.`);
    $("#orderBody").innerHTML = successView({ heading: "You are on the list", orderId: "", link,
      steps: ["Press <b>Send</b> in WhatsApp (it opened with your request).", "We message you when the printed copy is available."] });
    openWhatsApp(link, saving);
  });
}

/* ---------- Publish your book ---------- */
const pubForm = $("#publishForm");
if (pubForm) {
  pubForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const v = id => $("#" + id).value.trim();
    const bookName = v("pBookName"), author = v("pAuthor"), publisher = v("pPublisher"), mobile = v("pMobile").replace(/\D/g, ""), bookType = v("pType"), description = v("pDesc");
    const alertBox = $("#publishAlert");
    const err = m => { alertBox.innerHTML = `<div class="alert alert-error" role="alert">${m}</div>`; };
    if (!bookName || !author) return err("Please enter the book name and author name.");
    if (!/^[6-9][0-9]{9}$/.test(mobile)) return err("Enter a valid 10-digit WhatsApp number.");
    if (!bookType) return err("Please select the book type.");
    if (!description) return err("Please write a few lines about the book.");
    const orderId = genOrderId("SM-PUB"), date = nowText();
    const saving = logToSheet({ type: "publish_request", orderId, bookName, author, publisher, mobile, bookType, description, date });
    const link = waLink(`*Publish request*\n*SARIMEA ORIGINALS*\n\nBook: ${bookName}\nAuthor: ${author}` + (publisher ? `\nPublisher: ${publisher}` : "") +
      `\nMobile: ${mobile}\nType: ${bookType}\nAbout: ${description}\nRequest ID: ${orderId}\n\n(I will attach the cover image and book PDF in this chat.)`);
    alertBox.innerHTML = `<div class="alert alert-success">Request ready. WhatsApp is opening - press <b>Send</b>, then attach your cover and PDF there. <a href="${link}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600">Open WhatsApp again</a></div>`;
    this.reset();
    openWhatsApp(link, saving);
  });
}

/* ---------- Feedback ---------- */
(function () {
  const form = $("#feedbackForm"); if (!form) return;
  const alertBox = $("#feedbackAlert"), stars = [...form.querySelectorAll("[data-star]")];
  let rating = 0;
  const paint = () => stars.forEach(s => { const on = +s.dataset.star <= rating; s.classList.toggle("on", on); s.setAttribute("aria-checked", +s.dataset.star === rating ? "true" : "false"); });
  stars.forEach(s => s.addEventListener("click", () => { rating = +s.dataset.star; paint(); }));
  const msg = $("#fbMessage");
  if (msg) msg.addEventListener("input", e => { $("#fbCount").textContent = e.target.value.length; });
  const err = m => { alertBox.innerHTML = `<div class="alert alert-error" role="alert">${m}</div>`; alertBox.scrollIntoView({ block: "nearest" }); };
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#fbName").value.trim(), phone = $("#fbPhone").value.trim().replace(/\D/g, ""), message = $("#fbMessage").value.trim().slice(0, 500);
    if (!name) return err("Please enter your name.");
    if (phone && !/^[6-9][0-9]{9}$/.test(phone)) return err("Enter a valid 10-digit phone number, or leave it empty.");
    if (!rating) return err("Please tap a star rating (1 to 5).");
    if (!message) return err("Please write your feedback.");
    const date = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
    const btn = $("#fbSubmit"); btn.disabled = true;
    logToSheet({ type: "feedback", name, phone, rating, message, date }).then(() => {
      alertBox.innerHTML = `<div class="alert alert-success" role="status">Thank you. Your feedback has reached us.</div>`;
      form.reset(); rating = 0; paint(); $("#fbCount").textContent = "0"; btn.disabled = false;
    });
  });
})();

/* ---------- Open the order window straight from a link (?book=islamer&format=hard) ---------- */
(function () {
  const params = new URLSearchParams(location.search);
  const bid = params.get("book"), fmt = (params.get("format") || "").toLowerCase();
  if (!bid) return;
  const b = BOOKS.find(x => x.id === bid);
  if (!b) return;
  if (fmt === "pdf") openPdfModal(b.id);
  else openHardModal(b.id);
})();
