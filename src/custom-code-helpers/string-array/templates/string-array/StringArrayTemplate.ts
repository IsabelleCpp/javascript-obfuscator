/**
 * @returns {string}
 */
export function StringArrayTemplate (): string {
    return `
        function {stringArrayFunctionName} () {
            let {stringArrayName} = null;
            {stringArrayFunctionName} = function () {
                return {stringArrayName};
            };
            {stringArrayName} = [{stringArrayStorageItems}];
            return {stringArrayFunctionName}();
        }
    `;
}
