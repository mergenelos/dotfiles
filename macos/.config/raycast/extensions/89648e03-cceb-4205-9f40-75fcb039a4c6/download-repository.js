"use strict";var At=Object.create;var J=Object.defineProperty;var Et=Object.getOwnPropertyDescriptor;var Pt=Object.getOwnPropertyNames;var Ct=Object.getPrototypeOf,ft=Object.prototype.hasOwnProperty;var X=(t,a)=>()=>{try{return a||t((a={exports:{}}).exports,a),a.exports}catch(e){throw a=0,e}},Dt=(t,a)=>{for(var e in a)J(t,e,{get:a[e],enumerable:!0})},xe=(t,a,e,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let n of Pt(a))!ft.call(t,n)&&n!==e&&J(t,n,{get:()=>a[n],enumerable:!(r=Et(a,n))||r.enumerable});return t};var T=(t,a,e)=>(e=t!=null?At(Ct(t)):{},xe(a||!t||!t.__esModule?J(e,"default",{value:t,enumerable:!0}):e,t)),_t=t=>xe(J({},"__esModule",{value:!0}),t);var He=X((ur,Ge)=>{Ge.exports=ee;function ee(){this.pending=0,this.max=1/0,this.listeners=[],this.waiting=[],this.error=null}ee.prototype.go=function(t){this.pending<this.max?ze(this,t):this.waiting.push(t)};ee.prototype.wait=function(t){this.pending===0?t(this.error):this.listeners.push(t)};ee.prototype.hold=function(){return ke(this)};function ke(t){t.pending+=1;var a=!1;return e;function e(n){if(a)throw new Error("callback called twice");if(a=!0,t.error=t.error||n,t.pending-=1,t.waiting.length>0&&t.pending<t.max)ze(t,t.waiting.shift());else if(t.pending===0){var o=t.listeners;t.listeners=[],o.forEach(r)}}function r(n){n(t.error)}}function ze(t,a){a(ke(t))}});var We=X(Ie=>{var Se=require("fs"),be=require("util"),Qe=require("stream"),$e=Qe.Readable,ja=Qe.PassThrough,ka=He(),te=require("events").EventEmitter;Ie.BufferSlicer=N;Ie.FdSlicer=V;be.inherits(V,te);function V(t){te.call(this),this.fd=t,this.pend=new ka,this.pend.max=1,this.refCount=0}V.prototype.read=function(t,a,e,r,n){var o=this;o.pend.go(function(i){Se.read(o.fd,t,a,e,r,function(p,l,y){i(),n(p,l,y)})})};V.prototype.createReadStream=function(t){return new W(this,t)};V.prototype.ref=function(){this.refCount+=1};V.prototype.unref=function(){var t=this;if(t.refCount-=1,t.refCount<0)throw new Error("invalid unref");if(t.refCount>0)return;Se.close(t.fd,a);function a(e){e?t.emit("error",e):t.emit("close")}};be.inherits(W,$e);function W(t,a){a=a||{},$e.call(this,a),this.context=t,this.context.ref(),this.start=a.start||0,this.endOffset=a.end,this.pos=this.start}W.prototype._read=function(t){var a=this,e=Math.min(a._readableState.highWaterMark,t);if(a.endOffset!=null&&(e=Math.min(e,a.endOffset-a.pos)),e<=0){a.push(null),this._cleanup();return}a.context.pend.go(function(r){var n=Buffer.allocUnsafe(e);Se.read(a.context.fd,n,0,e,a.pos,function(o,i){o?a.destroy(o):i===0?(a.push(null),a._cleanup()):(a.pos+=i,a.push(n.slice(0,i))),r()})})};W.prototype._destroy=function(t,a){this._cleanup(),a(t)};W.prototype._cleanup=function(){this.context!=null&&(this.context.unref(),this.context=null)};be.inherits(N,te);function N(t){te.call(this),this.refCount=0,this.buffer=t}N.prototype.read=function(t,a,e,r,n){if(!(0<=a&&a<=t.length))throw new RangeError("offset outside buffer: 0 <= "+a+" <= "+t.length);if(r<0)throw new RangeError("position is negative: "+r);if(a+e>t.length&&(e=t.length-a),r+e>this.buffer.length&&(e=this.buffer.length-r),e<=0){setImmediate(function(){n(null,0)});return}this.buffer.copy(t,a,r,r+e),setImmediate(function(){n(null,e)})};N.prototype.createReadStream=function(t){t=t||{};var a=new ja(t);a.start=t.start||0,a.endOffset=t.end,a.pos=a.endOffset||this.buffer.length;for(var e=this.buffer.slice(a.start,a.pos),r=65536,n=0;;){var o=n+r;if(o>=e.length){n<e.length&&a.write(e.slice(n,e.length));break}a.write(e.slice(n,o)),n=o}return a.end(),a};N.prototype.ref=function(){this.refCount+=1};N.prototype.unref=function(){if(this.refCount-=1,this.refCount<0)throw new Error("invalid unref")}});var Ye=X((pr,Ke)=>{var za=new Int32Array([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117]);function Ga(t){let a=-1;for(let e of t)a=za[(a^e)&255]^a>>>8;return(a^-1)>>>0}Ke.exports=Ga});var ut=X(m=>{var Me=require("fs"),ge=require("zlib"),Ze=We(),ne=require("util"),oe=require("events").EventEmitter,Je=require("stream").Transform,Re=require("stream").PassThrough,Ha=require("stream").Writable,Qa=typeof ge.crc32=="function"?ge.crc32:Ye();m.open=Xe;m.fromFd=Ae;m.fromBuffer=et;m.fromRandomAccessReader=ie;m.openPromise=$a;m.fromFdPromise=Wa;m.fromBufferPromise=Ka;m.fromRandomAccessReaderPromise=Ya;m.dosDateTimeToDate=rt;m.getFileNameLowLevel=nt;m.validateFileName=ot;m.parseExtraFields=it;m.ZipFile=E;m.Entry=k;m.LocalFileHeader=at;m.RandomAccessReader=w;function $a(t,a){return new Promise((e,r)=>{Xe(t,{...a,lazyEntries:!0},function(n,o){if(n)return r(n);e(o)})})}function Wa(t,a){return new Promise((e,r)=>{Ae(t,{...a,lazyEntries:!0},function(n,o){if(n)return r(n);e(o)})})}function Ka(t,a){return new Promise((e,r)=>{et(t,{...a,lazyEntries:!0},function(n,o){if(n)return r(n);e(o)})})}function Ya(t,a,e){return new Promise((r,n)=>{ie(t,a,{...e,lazyEntries:!0},function(o,i){if(o)return n(o);r(i)})})}function Xe(t,a,e){typeof a=="function"&&(e=a,a=null),a==null&&(a={}),a.autoClose==null&&(a.autoClose=!0),a.lazyEntries==null&&(a.lazyEntries=!1),a.decodeStrings==null&&(a.decodeStrings=!0),a.validateEntrySizes==null&&(a.validateEntrySizes=!0),a.strictFileNames==null&&(a.strictFileNames=!1),e==null&&(e=re),Me.open(t,"r",function(r,n){if(r)return e(r);Ae(n,a,function(o,i){o&&Me.close(n,re),e(o,i)})})}function Ae(t,a,e){typeof a=="function"&&(e=a,a=null),a==null&&(a={}),a.autoClose==null&&(a.autoClose=!1),a.lazyEntries==null&&(a.lazyEntries=!1),a.decodeStrings==null&&(a.decodeStrings=!0),a.validateEntrySizes==null&&(a.validateEntrySizes=!0),a.strictFileNames==null&&(a.strictFileNames=!1),e==null&&(e=re),Me.fstat(t,function(r,n){if(r)return e(r);var o=new Ze.FdSlicer(t);ie(o,n.size,a,e)})}function et(t,a,e){typeof a=="function"&&(e=a,a=null),a==null&&(a={}),a.autoClose=!1,a.lazyEntries==null&&(a.lazyEntries=!1),a.decodeStrings==null&&(a.decodeStrings=!0),a.validateEntrySizes==null&&(a.validateEntrySizes=!0),a.strictFileNames==null&&(a.strictFileNames=!1);var r=new Ze.BufferSlicer(t);ie(r,t.length,a,e)}function ie(t,a,e,r){typeof e=="function"&&(r=e,e=null),e==null&&(e={}),e.autoClose==null&&(e.autoClose=!0),e.lazyEntries==null&&(e.lazyEntries=!1),e.decodeStrings==null&&(e.decodeStrings=!0);var n=!!e.decodeStrings;if(e.validateEntrySizes==null&&(e.validateEntrySizes=!0),e.strictFileNames==null&&(e.strictFileNames=!1),r==null&&(r=re),typeof a!="number")throw new Error("expected totalSize parameter to be a number");if(a>Number.MAX_SAFE_INTEGER)throw new Error("zip file too large. only file sizes up to 2^52 are supported due to JavaScript's Number type being an IEEE 754 double.");t.ref();var o=22,i=20,p=65535,l=Math.min(i+o+p,a),y=x(l),s=a-y.length;j(t,y,0,l,s,function(b){if(b)return r(b);for(var c=l-o;c>=0;c-=1)if(y.readUInt32LE(c)===101010256){var d=y.subarray(c),M=d.readUInt16LE(4),I=d.readUInt16LE(10),R=d.readUInt32LE(16),g=d.readUInt16LE(20),A=d.length-o;if(g!==A)return r(new Error("Invalid comment length. Expected: "+A+". Found: "+g+". Are there extra bytes at the end of the file? Or is the end of central dir signature `PK\u263A\u263B` in the comment?"));var P=n?ae(d.subarray(22),!1):d.subarray(22);if(c-i>=0&&y.readUInt32LE(c-i)===117853008){var h=y.subarray(c-i,c-i+i),O=F(h,8),C=x(56);return j(t,C,0,C.length,O,function(q){return q?r(q):C.readUInt32LE(0)!==101075792?r(new Error("invalid zip64 end of central directory record signature")):(M=C.readUInt32LE(16),M!==0?r(new Error("multi-disk zip files are not supported: found disk number: "+M)):(I=F(C,32),R=F(C,48),r(null,new E(t,R,a,I,P,e.autoClose,e.lazyEntries,n,e.validateEntrySizes,e.strictFileNames))))})}return M!==0?r(new Error("multi-disk zip files are not supported: found disk number: "+M)):r(null,new E(t,R,a,I,P,e.autoClose,e.lazyEntries,n,e.validateEntrySizes,e.strictFileNames))}r(new Error("End of central directory record signature not found. Either not a zip file, or file is truncated."))})}ne.inherits(E,oe);function E(t,a,e,r,n,o,i,p,l,y){var s=this;oe.call(s),s.reader=t,s.reader.on("error",function(b){tt(s,b)}),s.reader.once("close",function(){s.emit("close")}),s.readEntryCursor=a,s.fileSize=e,s.entryCount=r,s.comment=n,s.entriesRead=0,s.autoClose=!!o,s.lazyEntries=!!i,s.decodeStrings=!!p,s.validateEntrySizes=!!l,s.strictFileNames=!!y,s.isOpen=!0,s.emittedError=!1,s.hasEachEntryBeenCalled=!1,s.lazyEntries||s._readEntry()}E.prototype.close=function(){this.isOpen&&(this.isOpen=!1,this.reader.unref())};function _(t,a){t.autoClose&&t.close(),tt(t,a)}function tt(t,a){t.emittedError||(t.emittedError=!0,t.emit("error",a))}E.prototype.readEntry=function(){if(!this.lazyEntries)throw new Error("readEntry() called without lazyEntries:true");this._readEntry()};E.prototype._readEntry=function(){var t=this;if(t.entryCount===t.entriesRead){setImmediate(function(){t.autoClose&&t.close(),!t.emittedError&&t.emit("end")});return}if(!t.emittedError){var a=x(46);j(t.reader,a,0,a.length,t.readEntryCursor,function(e){if(e)return _(t,e);if(!t.emittedError){var r=new k,n=a.readUInt32LE(0);if(n!==33639248)return _(t,new Error("invalid central directory file header signature: 0x"+n.toString(16)));if(r.versionMadeBy=a.readUInt16LE(4),r.versionNeededToExtract=a.readUInt16LE(6),r.generalPurposeBitFlag=a.readUInt16LE(8),r.compressionMethod=a.readUInt16LE(10),r.lastModFileTime=a.readUInt16LE(12),r.lastModFileDate=a.readUInt16LE(14),r.crc32=a.readUInt32LE(16),r.compressedSize=a.readUInt32LE(20),r.uncompressedSize=a.readUInt32LE(24),r.fileNameLength=a.readUInt16LE(28),r.extraFieldLength=a.readUInt16LE(30),r.fileCommentLength=a.readUInt16LE(32),r.internalFileAttributes=a.readUInt16LE(36),r.externalFileAttributes=a.readUInt32LE(38),r.relativeOffsetOfLocalHeader=a.readUInt32LE(42),r.generalPurposeBitFlag&64)return _(t,new Error("strong encryption is not supported"));t.readEntryCursor+=46,a=x(r.fileNameLength+r.extraFieldLength+r.fileCommentLength),j(t.reader,a,0,a.length,t.readEntryCursor,function(o){if(o)return _(t,o);if(!t.emittedError){r.fileNameRaw=a.subarray(0,r.fileNameLength);var i=r.fileNameLength+r.extraFieldLength;r.extraFieldRaw=a.subarray(r.fileNameLength,i),r.fileCommentRaw=a.subarray(i,i+r.fileCommentLength);try{r.extraFields=it(r.extraFieldRaw)}catch(I){return _(t,I)}if(t.decodeStrings){var p=(r.generalPurposeBitFlag&2048)!==0;r.fileComment=ae(r.fileCommentRaw,p),r.fileName=nt(r.generalPurposeBitFlag,r.fileNameRaw,r.extraFields,t.strictFileNames);var l=ot(r.fileName);if(l!=null)return _(t,new Error(l))}else r.fileComment=r.fileCommentRaw,r.fileName=r.fileNameRaw;r.comment=r.fileComment,t.readEntryCursor+=a.length,t.entriesRead+=1;for(var y=0;y<r.extraFields.length;y++){var s=r.extraFields[y];if(s.id===1){var b=s.data,c=0;if(r.uncompressedSize===4294967295){if(c+8>b.length)return _(t,new Error("zip64 extended information extra field does not include uncompressed size"));r.uncompressedSize=F(b,c),c+=8}if(r.compressedSize===4294967295){if(c+8>b.length)return _(t,new Error("zip64 extended information extra field does not include compressed size"));r.compressedSize=F(b,c),c+=8}if(r.relativeOffsetOfLocalHeader===4294967295){if(c+8>b.length)return _(t,new Error("zip64 extended information extra field does not include relative header offset"));r.relativeOffsetOfLocalHeader=F(b,c),c+=8}break}}if(t.validateEntrySizes&&r.compressionMethod===0){var d=r.uncompressedSize;if(r.isEncrypted()&&(d+=12),r.compressedSize!==d){var M="compressed/uncompressed size mismatch for stored file: "+r.compressedSize+" != "+r.uncompressedSize;return _(t,new Error(M))}}t.emit("entry",r),t.lazyEntries||t._readEntry()}})}})}};E.prototype.eachEntry=function(){let t=this;if(!t.lazyEntries)throw new Error("eachEntry() requires lazyEntries: true");if(t.hasEachEntryBeenCalled)throw new Error("eachEntry() must only be called once per ZipFile");t.hasEachEntryBeenCalled=!0;let a=null;t.on("entry",r),t.on("end",n),t.on("error",o);function e(){t.removeListener("entry",r),t.removeListener("end",n),t.removeListener("error",o),t.autoClose&&t.close()}function r(i){let{resolve:p}=a;a=null,p({value:i})}function n(){let{resolve:i}=a;a=null,e(),i({done:!0})}function o(i){let{reject:p}=a;a=null,e(),p(i)}return{[Symbol.asyncIterator](){return this},next(){let i=new Promise((p,l)=>{if(a!=null)throw new Error("next() called before previous Promise was resolved.");a={resolve:p,reject:l}});return t.readEntry(),i},return(i){return e(),Promise.resolve({done:!0,value:i})},throw(i){return e(),Promise.reject(i)}}};E.prototype.openReadStream=function(t,a,e){var r=this,n=0,o=t.compressedSize;if(e==null&&(e=a,a=null),a==null)a={};else{if(a.decodeFileData===!1){if(a.decrypt!=null)throw new Error("cannot use options.decrypt when options.decodeFileData === false");if(a.decompress!=null)throw new Error("cannot use options.decompress when options.decodeFileData === false")}else{if(a.decrypt!=null){if(!t.isEncrypted())throw new Error("options.decrypt can only be specified for encrypted entries. See also option decodeFileData.");if(a.decrypt!==!1)throw new Error("invalid options.decrypt value: "+a.decrypt);if(t.isCompressed()&&a.decompress!==!1)throw new Error("entry is encrypted and compressed, and options.decompress !== false. See also option decodeFileData.")}if(a.decompress!=null){if(!t.isCompressed())throw new Error("options.decompress can only be specified for compressed entries. See also option decodeFileData.");if(!(a.decompress===!1||a.decompress===!0))throw new Error("invalid options.decompress value: "+a.decompress);p=a.decompress}}if(a.start!=null){if(n=a.start,n<0)throw new Error("options.start < 0");if(n>t.compressedSize)throw new Error("options.start > entry.compressedSize")}if(a.end!=null){if(o=a.end,o<0)throw new Error("options.end < 0");if(o>t.compressedSize)throw new Error("options.end > entry.compressedSize");if(o<n)throw new Error("options.end < options.start")}}var i=a.decodeFileData===!1||(t.compressionMethod===0||t.compressionMethod===8&&a.decompress===!1)&&(!t.isEncrypted()||a.decrypt===!1);if((a.start!=null||a.end!=null)&&!i)throw new Error("start/end range require options.decodeFileData === false for non-trivial encoded entries.");if(!r.isOpen)return e(new Error("closed"));if(t.isEncrypted()&&!i&&a.decrypt!==!1)return e(new Error("entry is encrypted, and options.decodeFileData !== false"));var p;if(i)p=!1;else if(t.compressionMethod===8)p=a.decodeFileData!==!0;else return e(new Error("unsupported compression method: "+t.compressionMethod));r.readLocalFileHeader(t,{minimal:!0},function(l,y){if(l)return e(l);r.openReadStreamLowLevel(y.fileDataStart,t.compressedSize,n,o,p,t.uncompressedSize,e)})};E.prototype.openReadStreamLowLevel=function(t,a,e,r,n,o,i){var p=this,l=t+a,y=p.reader.createReadStream({start:t+e,end:t+r}),s=y;if(n){var b=!1,c=ge.createInflateRaw();y.on("error",function(d){setImmediate(function(){b||c.emit("error",d)})}),y.pipe(c),p.validateEntrySizes?(s=new K(o),c.on("error",function(d){setImmediate(function(){b||s.emit("error",d)})}),c.pipe(s)):s=c,me(s,function(){b=!0,c!==s&&c.unpipe(s),y.unpipe(c),y.destroy()})}i(null,s)};E.prototype.readLocalFileHeader=function(t,a,e){var r=this;e==null&&(e=a,a=null),a==null&&(a={}),r.reader.ref();var n=x(30);j(r.reader,n,0,n.length,t.relativeOffsetOfLocalHeader,function(o){try{if(o)return e(o);var i=n.readUInt32LE(0);if(i!==67324752)return e(new Error("invalid local file header signature: 0x"+i.toString(16)));var p=n.readUInt16LE(26),l=n.readUInt16LE(28),y=t.relativeOffsetOfLocalHeader+30+p+l;if(y+t.compressedSize>r.fileSize)return e(new Error("file data overflows file bounds: "+y+" + "+t.compressedSize+" > "+r.fileSize));if(a.minimal)return e(null,{fileDataStart:y});var s=new at;s.fileDataStart=y,s.versionNeededToExtract=n.readUInt16LE(4),s.generalPurposeBitFlag=n.readUInt16LE(6),s.compressionMethod=n.readUInt16LE(8),s.lastModFileTime=n.readUInt16LE(10),s.lastModFileDate=n.readUInt16LE(12),s.crc32=n.readUInt32LE(14),s.compressedSize=n.readUInt32LE(18),s.uncompressedSize=n.readUInt32LE(22),s.fileNameLength=p,s.extraFieldLength=l,n=x(p+l),r.reader.ref(),j(r.reader,n,0,n.length,t.relativeOffsetOfLocalHeader+30,function(b){try{return b?e(b):(s.fileName=n.subarray(0,p),s.extraField=n.subarray(p),e(null,s))}finally{r.reader.unref()}})}finally{r.reader.unref()}})};E.prototype.openReadStreamPromise=function(t,a){return new Promise((e,r)=>{this.openReadStream(t,a,function(n,o){if(n)return r(n);e(o)})})};E.prototype.openReadStreamLowLevelPromise=function(t,a,e,r,n,o){return new Promise((i,p)=>{this.openReadStream(t,a,e,r,n,o,function(l,y){if(l)return p(l);i(y)})})};E.prototype.readLocalFileHeaderPromise=function(t,a){return new Promise((e,r)=>{this.readLocalFileHeader(t,a,function(n,o){if(n)return r(n);e(o)})})};function k(){}k.prototype.getLastModDate=function(t){if(t==null&&(t={}),!t.forceDosFormat)for(var a=0;a<this.extraFields.length;a++){var e=this.extraFields[a];if(e.id===21589){var r=e.data;if(r.length<5)continue;var n=r[0],o=1;if(!(n&o))continue;var i=r.readInt32LE(1);return new Date(i*1e3)}else if(e.id===10){var r=e.data;if(r.length!==32||r.readUInt16LE(4)!==1||r.readUInt16LE(6)!==24)continue;var p=r.readUInt32LE(8)+4294967296*r.readInt32LE(12),l=p/1e4-116444736e5;return new Date(l)}}return rt(this.lastModFileDate,this.lastModFileTime,t.timezone)};k.prototype.canDecodeFileData=function(){return!this.isEncrypted()&&(this.compressionMethod===0||this.compressionMethod===8)};k.prototype.isEncrypted=function(){return(this.generalPurposeBitFlag&1)!==0};k.prototype.isCompressed=function(){return this.compressionMethod===8};function at(){}function rt(t,a,e){var r=t&31,n=(t>>5&15)-1,o=(t>>9&127)+1980,i=0,p=(a&31)*2,l=a>>5&63,y=a>>11&31;if(e==null||e==="local")return new Date(o,n,r,y,l,p,i);if(e==="UTC")return new Date(Date.UTC(o,n,r,y,l,p,i));throw new Error("unrecognized options.timezone: "+options.timezone)}function nt(t,a,e,r){for(var n=null,o=0;o<e.length;o++){var i=e[o];if(i.id===28789){if(i.data.length<6||i.data.readUInt8(0)!==1)continue;var p=i.data.readUInt32LE(1);if(Qa(a)!==p)continue;n=ae(i.data.subarray(5),!0);break}}if(n==null){var l=(t&2048)!==0;n=ae(a,l)}return r||(n=n.replace(/\\/g,"/")),n}function ot(t){return t.indexOf("\\")!==-1?"invalid characters in fileName: "+t:/^[a-zA-Z]:/.test(t)||/^\//.test(t)?"absolute path: "+t:t.split("/").indexOf("..")!==-1?"invalid relative path: "+t:null}function it(t){for(var a=[],e=0;e<t.length-3;){var r=t.readUInt16LE(e+0),n=t.readUInt16LE(e+2),o=e+4,i=o+n;if(i>t.length)throw new Error("extra field length exceeds extra field buffer size");var p=t.subarray(o,i);a.push({id:r,data:p}),e=i}return a}function j(t,a,e,r,n,o){if(r===0)return setImmediate(function(){o(null,x(0))});t.read(a,e,r,n,function(i,p){if(i)return o(i);if(p<r)return o(new Error("unexpected EOF"));o()})}ne.inherits(K,Je);function K(t){Je.call(this),this.actualByteCount=0,this.expectedByteCount=t}K.prototype._transform=function(t,a,e){if(this.actualByteCount+=t.length,this.actualByteCount>this.expectedByteCount){var r="too many bytes in the stream. expected "+this.expectedByteCount+". got at least "+this.actualByteCount;return e(new Error(r))}e(null,t)};K.prototype._flush=function(t){if(this.actualByteCount<this.expectedByteCount){var a="not enough bytes in the stream. expected "+this.expectedByteCount+". got only "+this.actualByteCount;return t(new Error(a))}t()};ne.inherits(w,oe);function w(){oe.call(this),this.refCount=0}w.prototype.ref=function(){this.refCount+=1};w.prototype.unref=function(){var t=this;if(t.refCount-=1,t.refCount>0)return;if(t.refCount<0)throw new Error("invalid unref");t.close(a);function a(e){if(e)return t.emit("error",e);t.emit("close")}};w.prototype.createReadStream=function(t){t==null&&(t={});var a=t.start,e=t.end;if(a===e){var r=new Re;return setImmediate(function(){r.end()}),r}var n=this._readStreamForRange(a,e),o=!1,i=new ue(this);n.on("error",function(l){setImmediate(function(){o||i.emit("error",l)})}),me(i,function(){n.unpipe(i),i.unref(),n.destroy()});var p=new K(e-a);return i.on("error",function(l){setImmediate(function(){o||p.emit("error",l)})}),me(p,function(){o=!0,i.unpipe(p),i.destroy()}),n.pipe(i).pipe(p)};w.prototype._readStreamForRange=function(t,a){throw new Error("not implemented")};w.prototype.read=function(t,a,e,r,n){var o=this.createReadStream({start:r,end:r+e}),i=new Ha,p=0;i._write=function(l,y,s){l.copy(t,a+p,0,l.length),p+=l.length,s()},i.on("finish",n),o.on("error",function(l){n(l)}),o.pipe(i)};w.prototype.close=function(t){setImmediate(t)};ne.inherits(ue,Re);function ue(t){Re.call(this),this.context=t,this.context.ref(),this.unreffedYet=!1}ue.prototype._flush=function(t){this.unref(),t()};ue.prototype.unref=function(t){this.unreffedYet||(this.unreffedYet=!0,this.context.unref())};var Za="\0\u263A\u263B\u2665\u2666\u2663\u2660\u2022\u25D8\u25CB\u25D9\u2642\u2640\u266A\u266B\u263C\u25BA\u25C4\u2195\u203C\xB6\xA7\u25AC\u21A8\u2191\u2193\u2192\u2190\u221F\u2194\u25B2\u25BC !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~\u2302\xC7\xFC\xE9\xE2\xE4\xE0\xE5\xE7\xEA\xEB\xE8\xEF\xEE\xEC\xC4\xC5\xC9\xE6\xC6\xF4\xF6\xF2\xFB\xF9\xFF\xD6\xDC\xA2\xA3\xA5\u20A7\u0192\xE1\xED\xF3\xFA\xF1\xD1\xAA\xBA\xBF\u2310\xAC\xBD\xBC\xA1\xAB\xBB\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255D\u255C\u255B\u2510\u2514\u2534\u252C\u251C\u2500\u253C\u255E\u255F\u255A\u2554\u2569\u2566\u2560\u2550\u256C\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256B\u256A\u2518\u250C\u2588\u2584\u258C\u2590\u2580\u03B1\xDF\u0393\u03C0\u03A3\u03C3\xB5\u03C4\u03A6\u0398\u03A9\u03B4\u221E\u03C6\u03B5\u2229\u2261\xB1\u2265\u2264\u2320\u2321\xF7\u2248\xB0\u2219\xB7\u221A\u207F\xB2\u25A0\xA0";function ae(t,a){if(a)return t.toString("utf8");for(var e="",r=0;r<t.length;r++)e+=Za[t[r]];return e}function F(t,a){var e=t.readUInt32LE(a),r=t.readUInt32LE(a+4);return r*4294967296+e}var x;typeof Buffer.allocUnsafe=="function"?x=function(t){return Buffer.allocUnsafe(t)}:x=function(t){return new Buffer(t)};function me(t,a){typeof t.destroy=="function"?t._destroy=function(e,r){a(),r?.(e)}:t.destroy=a}function re(t){if(t)throw t}});var er={};Dt(er,{default:()=>Xa});module.exports=_t(er);var Pe=T(require("fs")),It=T(require("os")),Ce=T(require("path")),S=require("@raycast/api"),B=require("react");var Oe=require("@octokit/rest"),qe=require("@raycast/api"),Le=require("@raycast/utils"),Ve=require("graphql-request");var u=T(require("graphql-tag")),H=u.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,xt=u.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${H}
`,D=u.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Q=u.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${D}
`,$=u.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${Q}
  ${H}
  ${D}
`,Ut=u.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${Q}
  ${H}
  ${D}
`,Ue=u.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,ve=u.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,he=u.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,vt=u.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Te=u.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${Q}
  ${vt}
`,le=u.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 0) {
      totalCount
    }
    latestOpinionatedReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    latestReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${H}
  ${Q}
  ${D}
`,ht=u.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    latestOpinionatedReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    latestReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${H}
  ${Q}
  ${D}
`,Tt=u.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,we=u.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,ye=u.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,wt=u.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Bt=u.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,Ot=u.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,qt=u.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Lt=u.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${xt}
`,Vt=u.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,Nt=u.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${D}
`,Ft=u.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,jt=u.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ut}
`,kt=u.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${$}
`,zt=u.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${$}
`,Gt=u.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Ht=u.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Qt=u.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,$t=u.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Wt=u.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Kt=u.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${$}
`,Yt=u.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Ue}
`,Zt=u.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${ve}
`,Jt=u.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Ue}
  ${ve}
`,Xt=u.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${he}
`,ea=u.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${he}
`,ta=u.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,aa=u.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Te}
`,ra=u.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${le}
`,na=u.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${ht}
`,oa=u.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${D}
`,ia=u.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,ua=u.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Tt}
`,sa=u.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,pa=u.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,la=u.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ya=u.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,ca=u.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,da=u.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Sa=u.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,ba=u.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Ia=u.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Ma=u.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ga=u.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,ma=u.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Ra=u.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Aa=u.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Ea=u.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${le}
`,Pa=u.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${ye}
`,Ca=u.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${ye}
`,fa=u.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,Da=u.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,_a=u.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${we}
  ${D}
`,xa=u.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${we}
`,Ua=u.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${$}
`,va=u.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${wt}
`,ha=u.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ta=u.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,wa=u.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${ye}
`,Ba=u.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${D}
  ${Te}
`,Oa=u.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${D}
`,qa=u.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,La=u.default`
  query widgetItem($nodeId: ID!) {
    node(id: $nodeId) {
      __typename
      ... on PullRequest {
        ...PullRequestFields
      }
      ... on Issue {
        ...IssueFields
      }
    }
  }
  ${le}
  ${$}
`,Va=(t,a,e,r)=>t();function Be(t,a=Va){return{createLinkedBranch(e,r,n){return a(o=>t.request({document:Bt,variables:e,requestHeaders:{...r,...o},signal:n}),"createLinkedBranch","mutation",e)},createRef(e,r,n){return a(o=>t.request({document:Ot,variables:e,requestHeaders:{...r,...o},signal:n}),"createRef","mutation",e)},deleteLinkedBranch(e,r,n){return a(o=>t.request({document:qt,variables:e,requestHeaders:{...r,...o},signal:n}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,n){return a(o=>t.request({document:Lt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,n){return a(o=>t.request({document:Vt,variables:e,requestHeaders:{...r,...o},signal:n}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,n){return a(o=>t.request({document:Nt,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,n){return a(o=>t.request({document:Ft,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,n){return a(o=>t.request({document:jt,variables:e,requestHeaders:{...r,...o},signal:n}),"issueDetails","query",e)},searchIssues(e,r,n){return a(o=>t.request({document:kt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchIssues","query",e)},issueByNumber(e,r,n){return a(o=>t.request({document:zt,variables:e,requestHeaders:{...r,...o},signal:n}),"issueByNumber","query",e)},closeIssue(e,r,n){return a(o=>t.request({document:Gt,variables:e,requestHeaders:{...r,...o},signal:n}),"closeIssue","mutation",e)},reopenIssue(e,r,n){return a(o=>t.request({document:Ht,variables:e,requestHeaders:{...r,...o},signal:n}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,n){return a(o=>t.request({document:Qt,variables:e,requestHeaders:{...r,...o},signal:n}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,n){return a(o=>t.request({document:$t,variables:e,requestHeaders:{...r,...o},signal:n}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,n){return a(o=>t.request({document:Wt,variables:e,requestHeaders:{...r,...o},signal:n}),"addIssueToProject","mutation",e)},createIssue(e,r,n){return a(o=>t.request({document:Kt,variables:e,requestHeaders:{...r,...o},signal:n}),"createIssue","mutation",e)},searchIssueMentions(e,r,n){return a(o=>t.request({document:Yt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,n){return a(o=>t.request({document:Zt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,n){return a(o=>t.request({document:Jt,variables:e,requestHeaders:{...r,...o},signal:n}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,n){return a(o=>t.request({document:Xt,variables:e,requestHeaders:{...r,...o},signal:n}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,n){return a(o=>t.request({document:ea,variables:e,requestHeaders:{...r,...o},signal:n}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,n){return a(o=>t.request({document:ta,variables:e,requestHeaders:{...r,...o},signal:n}),"changeProjectStatus","mutation",e)},projectDetails(e,r,n){return a(o=>t.request({document:aa,variables:e,requestHeaders:{...r,...o},signal:n}),"projectDetails","query",e)},searchPullRequests(e,r,n){return a(o=>t.request({document:ra,variables:e,requestHeaders:{...r,...o},signal:n}),"searchPullRequests","query",e)},pullRequestDetails(e,r,n){return a(o=>t.request({document:na,variables:e,requestHeaders:{...r,...o},signal:n}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,n){return a(o=>t.request({document:oa,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,n){return a(o=>t.request({document:ia,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,n){return a(o=>t.request({document:ua,variables:e,requestHeaders:{...r,...o},signal:n}),"pullRequestCommits","query",e)},closePullRequest(e,r,n){return a(o=>t.request({document:sa,variables:e,requestHeaders:{...r,...o},signal:n}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,n){return a(o=>t.request({document:pa,variables:e,requestHeaders:{...r,...o},signal:n}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,n){return a(o=>t.request({document:la,variables:e,requestHeaders:{...r,...o},signal:n}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,n){return a(o=>t.request({document:ya,variables:e,requestHeaders:{...r,...o},signal:n}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,n){return a(o=>t.request({document:ca,variables:e,requestHeaders:{...r,...o},signal:n}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,n){return a(o=>t.request({document:da,variables:e,requestHeaders:{...r,...o},signal:n}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,n){return a(o=>t.request({document:Sa,variables:e,requestHeaders:{...r,...o},signal:n}),"addPullRequestToProject","mutation",e)},requestReview(e,r,n){return a(o=>t.request({document:ba,variables:e,requestHeaders:{...r,...o},signal:n}),"requestReview","mutation",e)},mergePullRequest(e,r,n){return a(o=>t.request({document:Ia,variables:e,requestHeaders:{...r,...o},signal:n}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,n){return a(o=>t.request({document:Ma,variables:e,requestHeaders:{...r,...o},signal:n}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,n){return a(o=>t.request({document:ga,variables:e,requestHeaders:{...r,...o},signal:n}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,n){return a(o=>t.request({document:ma,variables:e,requestHeaders:{...r,...o},signal:n}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,n){return a(o=>t.request({document:Ra,variables:e,requestHeaders:{...r,...o},signal:n}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,n){return a(o=>t.request({document:Aa,variables:e,requestHeaders:{...r,...o},signal:n}),"createPullRequest","mutation",e)},initPullRequest(e,r,n){return a(o=>t.request({document:Ea,variables:e,requestHeaders:{...r,...o},signal:n}),"initPullRequest","mutation",e)},searchRepositories(e,r,n){return a(o=>t.request({document:Pa,variables:e,requestHeaders:{...r,...o},signal:n}),"searchRepositories","query",e)},myLatestRepositories(e,r,n){return a(o=>t.request({document:Ca,variables:e,requestHeaders:{...r,...o},signal:n}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,n){return a(o=>t.request({document:fa,variables:e,requestHeaders:{...r,...o},signal:n}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,n){return a(o=>t.request({document:Da,variables:e,requestHeaders:{...r,...o},signal:n}),"commentsForPullRequest","query",e)},dataForRepository(e,r,n){return a(o=>t.request({document:_a,variables:e,requestHeaders:{...r,...o},signal:n}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,n){return a(o=>t.request({document:xa,variables:e,requestHeaders:{...r,...o},signal:n}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,n){return a(o=>t.request({document:Ua,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryIssues","query",e)},repositoryReleases(e,r,n){return a(o=>t.request({document:va,variables:e,requestHeaders:{...r,...o},signal:n}),"repositoryReleases","query",e)},addStar(e,r,n){return a(o=>t.request({document:ha,variables:e,requestHeaders:{...r,...o},signal:n}),"addStar","mutation",e)},removeStar(e,r,n){return a(o=>t.request({document:Ta,variables:e,requestHeaders:{...r,...o},signal:n}),"removeStar","mutation",e)},myStarredRepositories(e,r,n){return a(o=>t.request({document:wa,variables:e,requestHeaders:{...r,...o},signal:n}),"myStarredRepositories","query",e)},getViewer(e,r,n){return a(o=>t.request({document:Ba,variables:e,requestHeaders:{...r,...o},signal:n}),"getViewer","query",e)},getViewerStats(e,r,n){return a(o=>t.request({document:Oa,variables:e,requestHeaders:{...r,...o},signal:n}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,n){return a(o=>t.request({document:qa,variables:e,requestHeaders:{...r,...o},signal:n}),"getViewerStatsDetails","query",e)},widgetItem(e,r,n){return a(o=>t.request({document:La,variables:e,requestHeaders:{...r,...o},signal:n}),"widgetItem","query",e)}}}var ce=null,de=null,Ne=null,Na=(0,qe.getPreferenceValues)();function Fa({token:t,type:a}){let e=a==="personal"?`token ${t}`:`bearer ${t}`;Ne=t,ce=Be(new Ve.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),de=new Oe.Octokit({auth:t})}var Fe=Le.OAuthService.github({personalAccessToken:Na.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Fa});function je(){if(!ce||!de)throw new Error("GitHub clients not initialized");return{github:ce,octokit:de,token:Ne}}var Y=T(require("fs")),Ee=require("fs/promises"),lt=T(require("os")),U=T(require("path")),yt=require("stream/promises"),ct=T(ut());function st(t,a=[]){let[e,r,n,o,...i]=new URL(t).pathname.split("/").filter(Boolean);if(n!=="tree"&&n!=="blob")return{owner:e,repo:r,type:"root"};if(!o)throw new Error("Missing branch or commit in GitHub URL");let p=[o,...i].map(decodeURIComponent).join("/"),l=a.find(s=>p===s||p.startsWith(`${s}/`))??decodeURIComponent(o),y=p.slice(l.length+1);if(n==="blob"&&!y)throw new Error("Missing file path in GitHub URL");if(y&&y.split("/").some(s=>s===""||s==="."||s===".."))throw new Error("Invalid path in GitHub URL");return{owner:e,repo:r,type:n,ref:l,path:y||void 0}}async function pt(t,a,e){await new Promise((r,n)=>{let o=Y.default.createWriteStream(a);o.on("finish",r),o.on("error",n);let i=t.getReader();(async()=>{try{let p=!1;for(;!p;){let{done:l,value:y}=await i.read();p=l,y&&(e?.(y),o.write(Buffer.from(y))||await new Promise(s=>o.once("drain",s)))}o.end()}catch(p){o.destroy(),n(p)}})()})}async function dt(t,a,e,r){let n=st(t),{owner:o,repo:i,type:p}=n,l={Accept:"application/vnd.github.v3+json"};e&&(l.Authorization=`token ${e}`),r("Checking repository access...");let y=await fetch(`https://api.github.com/repos/${o}/${i}`,{headers:l});if(!y.ok)throw y.status===404?new Error("Repository not found. Ensure you have the correct permissions."):y.status===403?new Error("Access denied. Please check your GitHub token permissions."):new Error(`GitHub API Error: ${y.statusText}`);let s=await y.json();if(n.ref&&n.path&&n.ref!==s.default_branch&&!/^[a-f\d]{40}$/i.test(n.ref)){let g=encodeURIComponent(n.ref),A=await fetch(`https://api.github.com/repos/${o}/${i}/git/matching-refs/heads/${g}/`,{headers:l});if(!A.ok)throw new Error(`Failed to resolve branch: ${A.statusText}`);let P=await A.json();n=st(t,P.map(({ref:h})=>h.slice(11)))}let b=encodeURIComponent(n.ref??s.default_branch??"main"),c=n.path;if(p==="blob"&&c){let g=U.default.basename(c),A=U.default.join(a,g);r(`Downloading file: ${g}...`);let P=c.split("/").map(encodeURIComponent).join("/"),h=`https://api.github.com/repos/${o}/${i}/contents/${P}?ref=${b}`,O={...l,Accept:"application/vnd.github.v3.raw"},C=await fetch(h,{headers:O});if(!C.ok)throw new Error(`Failed to download file: ${C.statusText}`);if(!C.body)throw new Error("Empty response body");return await pt(C.body,A),A}r("Downloading archive...");let d=`https://api.github.com/repos/${o}/${i}/zipball/${b}`,M=lt.default.tmpdir(),I=i.replace(/[^a-zA-Z0-9._-]/g,"_"),R=U.default.join(M,`${I}-${Date.now()}.zip`);try{let g=await fetch(d,{headers:l});if(!g.ok)throw new Error(`Failed to download archive: ${g.statusText}`);if(!g.body)throw new Error("Empty response body");let A=g.body,P=Number(g.headers.get("content-length"))||void 0,h=P?(P/(1024*1024)).toFixed(1):void 0,O=0;await pt(A,R,se=>{O+=se.length;let z=`Downloading... ${(O/(1024*1024)).toFixed(1)} MB`;if(P&&h){let f=Math.min(Math.round(O/P*100),100);z+=` / ${h} MB (${f}%)`}r(z)}),r("Extracting files...");let C=c?U.default.basename(c):i,q=U.default.join(a,C);return await(0,Ee.mkdir)(q,{recursive:!0}),await new Promise((se,L)=>{ct.default.open(R,{lazyEntries:!0},(z,f)=>{if(z)return L(z);let fe=0,Z="";f.readEntry(),f.on("entry",G=>{Z||(Z=G.fileName.split("/")[0]+"/");let De=c?`${Z}${c}/`:Z;if(G.fileName.endsWith("/"))f.readEntry();else if(G.fileName.startsWith(De)){let Mt=G.fileName.substring(De.length),pe=U.default.join(q,Mt);if(!pe.startsWith(q+U.default.sep)){f.readEntry();return}let gt=U.default.dirname(pe);(0,Ee.mkdir)(gt,{recursive:!0}).then(()=>{f.openReadStream(G,(_e,mt)=>{if(_e)return L(_e);let Rt=Y.default.createWriteStream(pe);(0,yt.pipeline)(mt,Rt).then(()=>{fe++,f.readEntry()}).catch(L)})}).catch(L)}else f.readEntry()}),f.on("end",()=>{fe===0?L(new Error(`No files found in '${c||"repository"}'`)):se()}),f.on("error",L)})}),q}finally{Y.default.existsSync(R)&&Y.default.unlinkSync(R)}}var St=require("@raycast/utils");var bt=(0,St.withAccessToken)(Fe);var v=require("react/jsx-runtime");function Ja(){let[t,a]=(0,B.useState)([]),[e,r]=(0,B.useState)(""),[n,o]=(0,B.useState)(!1),[i,p]=(0,B.useState)(),[l,y]=(0,B.useState)(!1);(0,B.useEffect)(()=>{async function d(){let M=await S.LocalStorage.getItem("lastDownloadPath");if(M&&Pe.default.existsSync(M))a([M]);else{let R=It.default.homedir(),g=Ce.default.join(R,"Downloads");Pe.default.existsSync(g)&&a([g])}let I=(await S.Clipboard.readText())?.trim();I&&s(I)&&r(I),y(!0)}d()},[]);function s(d){try{return new URL(d).hostname==="github.com"}catch{return!1}}function b(d){if(!d)return"GitHub URL is required";try{let M=new URL(d);if(M.hostname!=="github.com")return"Must be a valid GitHub URL (github.com)";if(M.pathname.split("/").filter(Boolean).length<2)return"Invalid repository URL (needs owner/repo)"}catch{return"Invalid URL format"}}async function c(d){let M=b(d.url);if(M){p(M);return}if(!d.downloadPath||d.downloadPath.length===0){await(0,S.showToast)({style:S.Toast.Style.Failure,title:"Please select a download location"});return}o(!0);let I=await(0,S.showToast)({style:S.Toast.Style.Animated,title:"Starting Download..."});try{let{token:R}=je(),g=d.downloadPath[0];await S.LocalStorage.setItem("lastDownloadPath",g);let A=await dt(d.url,g,R,P=>{I.message=P});I.style=S.Toast.Style.Success,I.title="Download Complete",I.message=`Saved to ${Ce.default.basename(A)}`,I.primaryAction={title:"Open in Finder",onAction:()=>(0,S.open)(A)}}catch(R){I.style=S.Toast.Style.Failure,I.title="Download Failed",I.message=R instanceof Error?R.message:"Unknown error"}finally{o(!1)}}return l?(0,v.jsxs)(S.Form,{navigationTitle:"Download Repository as ZIP",isLoading:n,actions:(0,v.jsx)(S.ActionPanel,{children:(0,v.jsx)(S.Action.SubmitForm,{title:"Download ZIP",onSubmit:c})}),children:[(0,v.jsx)(S.Form.Description,{title:"ZIP Download",text:"Downloads GitHub content as an archive. This does not create a Git repository or use the Default Clone Path."}),(0,v.jsx)(S.Form.TextField,{id:"url",title:"GitHub URL",placeholder:"https://github.com/owner/repo/tree/main/folder",value:e,error:i,onChange:d=>{r(d.trim()),i&&p(void 0)}}),(0,v.jsx)(S.Form.FilePicker,{id:"downloadPath",title:"Download Location",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,value:t,onChange:a})]}):(0,v.jsx)(S.Form,{isLoading:!0})}var Xa=bt(Ja);
