import { IEscapeSequenceEncoder } from '../../../../interfaces/utils/IEscapeSequenceEncoder';
import { IRandomGenerator } from '../../../../interfaces/utils/IRandomGenerator';

/**
 * @param {IRandomGenerator} randomGenerator
 * @param {IEscapeSequenceEncoder} escapeSequenceEncoder
 * @returns {string}
 * @constructor
 */
export function SelfDefendingTemplate (
    randomGenerator: IRandomGenerator,
    escapeSequenceEncoder: IEscapeSequenceEncoder
): string {
    const identifierLength: number = 6;
    const rc4BytesIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const statesIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const newStateIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const firstStateIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const secondStateIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const checkStateIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const runStateIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const getStateIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const stateResultIdentifier: string = randomGenerator.getRandomString(identifierLength);
    const symA = randomGenerator.getRandomString(identifierLength);
    const symB = randomGenerator.getRandomString(identifierLength);
    
    return `
        (function(){
            const _sA = Symbol('${symA}');
            const _sB = Symbol('${symB}');
            const _factoryParts = [
                'return function(' + '${rc4BytesIdentifier}' + '){',
                'this.' + '${rc4BytesIdentifier}' + ' = ' + '${rc4BytesIdentifier}' + ';',
                'this.' + '${statesIdentifier}' + ' = [1,0,0];',
                'this.' + '${newStateIdentifier}' + ' = function(){return \"newState\"};',
                'this.' + '${firstStateIdentifier}' + ' = \"' + ${JSON.stringify(escapeSequenceEncoder.encode('\\w+ *\\(\\) *{\\w+ *', true))} + '\";',
                'this.' + '${secondStateIdentifier}' + ' = \"' + ${JSON.stringify(escapeSequenceEncoder.encode('[\'|"].+[\'|"];? *}', true))} + '\";',
                '};'
            ].join('');
            const _StatesFactory = new Function(_factoryParts);
            const StatesClass = _StatesFactory();
            StatesClass.prototype['${checkStateIdentifier}'] = function(){
                const r = new RegExp(this['${firstStateIdentifier}'] + this['${secondStateIdentifier}']);
                const e = r.test(this['${newStateIdentifier}'].toString()) ? --this['${statesIdentifier}'][1] : --this['${statesIdentifier}'][0];
                return this['${runStateIdentifier}'](e);
            };
            StatesClass.prototype['${runStateIdentifier}'] = function(${stateResultIdentifier}){
                if (!Boolean(~${stateResultIdentifier})) return ${stateResultIdentifier};
                return this['${getStateIdentifier}'](this['${rc4BytesIdentifier}']);
            };
            StatesClass.prototype['${getStateIdentifier}'] = function(${rc4BytesIdentifier}){
                const _lenGuard = 3;
                for (let i = 0; i < _lenGuard; i++){
                    this['${statesIdentifier}'].push((Math.random() * 2) | 0);
                }
                const _fn = this['${rc4BytesIdentifier}'];
                try {
                    return _fn(this['${statesIdentifier}'][0]);
                } catch (e) {
                    return _fn.call(null, this['${statesIdentifier}'][0]);
                }
            };
            const _holder = {};
            const _wm = new WeakMap();
            _wm.set(_holder, true);
            Object.defineProperty(window, _sA, {value: _wm, configurable: true});
            Object.defineProperty(window, _sB, {value: StatesClass, configurable: true});
            try {
                new StatesClass({stringArrayCallsWrapperName})['${checkStateIdentifier}']();
            } catch (err) {
                try {
                    new (Function('s','return function(){return new s(arguments[0])}')(StatesClass))({stringArrayCallsWrapperName})['${checkStateIdentifier}']();
                } catch (e) {}
            }
        })();
    `;
}
