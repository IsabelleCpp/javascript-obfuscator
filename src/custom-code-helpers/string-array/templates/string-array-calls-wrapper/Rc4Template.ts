/**
 * @returns {string}
 */
export function Rc4Template (): string {
    return `
        (function () {
            const _fragments = [
                'return function(s,k){',
                's = s.split(\"\").join(\"\");',
                'var box = new Array(256); for(var i=0;i<256;i++)box[i]=i;',
                'var j=0; for(i=0;i<256;i++){ j=(j+box[i]+k.charCodeAt(i%k.length))%256; var x=box[i]; box[i]=box[j]; box[j]=x; }',
                'var out=\"\"; var i=0; j=0;',
                'for(var y=0;y<s.length;y++){ i=(i+1)%256; j=(j+box[i])%256; var x=box[i]; box[i]=box[j]; box[j]=x; out += String.fromCharCode(s.charCodeAt(y) ^ box[(box[i]+box[j])%256]); }',
                'return out;',
                '};'
            ];
            const _factory = new Function(_fragments.join(''));
            const {rc4FunctionName} = _factory();
            window['{rc4FunctionName}'] = {rc4FunctionName};
        })();
    `;
}
