import { IRandomGenerator } from '../../../../interfaces/utils/IRandomGenerator';

/**
 * @param {IRandomGenerator} randomGenerator
 * @returns {string}
 * @constructor
 */
export function StringArrayRC4DecodeTemplate (
    randomGenerator: IRandomGenerator
): string {
    const identifierLength: number = 6;
    const initializedIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const rc4Identifier: string = randomGenerator.getRandomString(identifierLength);
    const dataIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const onceIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const holderIdentifier: string = randomGenerator.getRandomString(identifierLength);

    return `
        (function () {
            const _symInit = Symbol('${initializedIdentifier}');
            const _symRc4 = Symbol('${rc4Identifier}');
            const _symData = Symbol('${dataIdentifier}');
            const _symHolder = Symbol('${holderIdentifier}');
            if ({stringArrayCallsWrapperName}[_symInit] === undefined) {
                ${'{atobPolyfill}'}
                ${'{rc4Polyfill}'}
                const _wm = new WeakMap();
                const _holder = {};
                _wm.set(_holder, {});
                {stringArrayCallsWrapperName}[_symData] = _wm;
                {stringArrayCallsWrapperName}[_symRc4] = {rc4FunctionName};
                {stringArrayCallsWrapperName}[_symInit] = _holder;
                {stringArrayCallsWrapperName}[_symHolder] = _holder;
            }
            const firstValue = stringArray[0];
            const cacheKey = index + firstValue;
            const holder = {stringArrayCallsWrapperName}[_symInit];
            const cacheObj = {stringArrayCallsWrapperName}[_symData].get(holder);
            const cachedValue = cacheObj[cacheKey];
            if (!cachedValue) {
                if ({stringArrayCallsWrapperName}.${onceIdentifier} === undefined) {
                    ${'{selfDefendingCode}'}
                    {stringArrayCallsWrapperName}.${onceIdentifier} = true;
                }
                const layeredDecode = (function () {
                    const hexToBytes = function (hex) {
                        const arr = [];
                        for (let i = 0; i < hex.length; i += 2) arr.push(parseInt(hex.substr(i, 2), 16));
                        return arr;
                    };
                    const bytesToStr = function (bytes) {
                        return String.fromCharCode.apply(null, bytes);
                    };
                    return function (encoded, salt) {
                        let bytes = hexToBytes(encoded);
                        const saltBytes = salt.split('').map(function (c) { return c.charCodeAt(0); });
                        for (let i = 0; i < bytes.length; i++) bytes[i] = bytes[i] ^ saltBytes[i % saltBytes.length];
                        const b64 = bytesToStr(bytes);
                        return b64;
                    };
                })();
                const salt = (function () { return '${randomGenerator.getRandomString(8)}'; })();
                const intermediate = layeredDecode(value, salt);
                value = {stringArrayCallsWrapperName}[_symRc4](intermediate, key);
                cacheObj[cacheKey] = value;
            } else {
                value = cachedValue;
            }
        })();
    `;
}
