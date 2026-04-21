import _ from 'lodash';

function reverseAndCapitalize(str) {
    if (!str || typeof str !== 'string') return '';

    const reversed = str.split('').reverse().join('');
    return _.capitalize(reversed);
}

function uniqueElements(arr) {
    if (!Array.isArray(arr)) return [];

    return _.uniq(arr);
}

export {
    reverseAndCapitalize,
    uniqueElements
};