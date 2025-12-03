/**
 * @returns {string}
 */
export function StringArrayTemplate (): string {
    return `
        function {stringArrayFunctionName} () {
            return [{stringArrayStorageItems}];
        }
    `;
}
