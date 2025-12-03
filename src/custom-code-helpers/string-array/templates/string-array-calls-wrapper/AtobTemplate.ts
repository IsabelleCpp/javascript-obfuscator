import { base64alphabetSwapped } from '../../../../constants/Base64AlphabetSwapped';

/**
 * This atob logic completely ignores padding characters
 *
 * @returns {string}
 */
export function AtobTemplate (selfDefending: boolean): string {
    return `
        (function () {
            const _chars = '${base64alphabetSwapped}';
            const _parts = [
                'return function(i){',
                'var o=\"\",t=\"\";',
                ${selfDefending ? 'var f=i.length;var z=0;' : ''},
                'for(var bc=0,bs,buf,idx=0;buf=i.charAt(idx++);){',
                'buf=_chars.indexOf(buf);',
                'if(~buf){',
                'bs = bc % 4 ? bs * 64 + buf : buf;',
                'if(bc++ % 4) o += String.fromCharCode(255 & bs >> (-2 * bc & 6));',
                '}',
                '}',
                'for(var k=0;k<o.length;k++){t += \"%\" + (\"00\" + o.charCodeAt(k).toString(16)).slice(-2);}',
                'return decodeURIComponent(t);',
                '};'
            ].filter(Boolean).join('');
            const _factory = new Function('_chars', _parts);
            const {atobFunctionName} = _factory(_chars);
            window['{atobFunctionName}'] = {atobFunctionName};
        })();
    `;
}
