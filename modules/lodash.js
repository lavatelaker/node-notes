const _ = require('lodash');
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

const chunkedArray = _.chunk(array, 4);
console.log(chunkedArray); // Chunk the array into sub-arrays of size 4
// output: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]]

const flattenedArray = _.flattenDeep(chunkedArray);
console.log(flattenedArray);    // Flatten the chunked array 
// //output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

const reversedArray = _.reverse(flattenedArray);
console.log(reversedArray); // Reverse the flattened array
// // output: [20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

const uniqueArray = _.uniq(reversedArray);
console.log(uniqueArray); // Get unique values from the reversed array 
// // output: [20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

const sortedArray = _.sortBy(uniqueArray);
console.log(sortedArray); // Sort the unique array // output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

const sum = _.sum(sortedArray);
console.log(`Sum of unique sorted array: ${sum}`); // Calculate the sum of the unique sorted array 
// // output: Sum of unique sorted array: 210

const max = _.max(sortedArray);
console.log(`Max of unique sorted array: ${max}`); // Find the maximum value in the unique sorted array  
// // output: Max of unique sorted array: 20   

const min = _.min(sortedArray);
console.log(`Min of unique sorted array: ${min}`); // Find the minimum value in the unique sorted array
// // output: Min of unique sorted array: 1

const randomValue = _.random(1, 100);
console.log(`Random value between 1 and 100: ${randomValue}`);  // Generate a random value between 1 and 100
// // output: Random value between 1 and 100: <random number>

const shuffledArray = _.shuffle(sortedArray);
console.log(`Shuffled unique sorted array: ${shuffledArray}`); // Shuffle the unique sorted array     
// // output: Shuffled unique sorted array: [<shuffled values>]

const sampleArray = _.sampleSize(sortedArray, 5);
console.log(`Sample of unique sorted array: ${sampleArray}`); // Get a random sample of size 5 from the unique sorted array  
// // output: Sample of unique sorted array: [<5 random values>]   

const isEmpty = _.isEmpty([]);
console.log(`Is the array empty? ${isEmpty}`); // Check if an array is empty
// // output: Is the array empty? false

const isEqual = _.isEqual([1, 2, 3], [1, 2, 3]);
console.log(`Are the arrays equal? ${isEqual}`); // Check if two arrays are equal    
// // output: Are the arrays equal? true

const isSorted = _.isSorted([1, 2, 3, 4, 5]);
console.log(`Is the array sorted? ${isSorted}`); // Check if an array is sorted     
// // output: Is the array sorted? true

const isSortedDescending = _.isSorted([5, 4, 3, 2, 1], (a, b) => b - a);
console.log(`Is the array sorted in descending order? ${isSortedDescending}`); // Check if an array is sorted in descending order    
// // output: Is the array sorted in descending order? true

const isSortedAscending = _.isSorted([1, 2, 3, 4, 5]);
console.log(`Is the array sorted in ascending order? ${isSortedAscending}`);        // Check if an array is sorted in ascending order       
// // output: Is the array sorted in ascending order? true

const countBy = _.countBy(array, (num) => (num % 2 === 0 ? 'even' : 'odd'));
console.log(`Count by even/odd: ${JSON.stringify(countBy)}`); // Count occurrences of even and odd numbers in the array
// output: Count by even/odd: {"even":10,"odd":10}

const groupBy = _.groupBy(array, (num) => (num % 2 === 0 ? 'even' : 'odd'));
console.log(`Group by even/odd: ${JSON.stringify(groupBy)}`); // Group the array by even and odd numbers
// output: Group by even/odd: {"even":[2,4,6,8,10,12,14,16,18,20],"odd":[1,3,5,7,9,11,13,15,17,19]}

const partitionedArray = _.partition(array, (num) => num % 2 === 0);
console.log(`Partitioned array by even/odd: ${JSON.stringify(partitionedArray)}`); // Partition the array into even and odd numbers
// output: Partitioned array by even/odd: [[2,4,6,8,10,12,14,16,18,20],[1,3,5,7,9,11,13,15,17,19]]

const findIndex = _.findIndex(array, (num) => num > 10);
console.log(`Index of first number greater than 10: ${findIndex}`); // Find the index of the first number greater than 10
// output: Index of first number greater than 10: 10

const findLastIndex = _.findLastIndex(array, (num) => num < 10);
console.log(`Index of last number less than 10: ${findLastIndex}`); // Find the index of the last number less than 10
// output: Index of last number less than 10: 8

const firstElement = _.first(array);    
console.log(`First element of the array: ${firstElement}`); // Get the first element of the array
// output: First element of the array: 1

const lastElement = _.last(array);    
console.log(`Last element of the array: ${lastElement}`); // Get the last element of the array    
// output: Last element of the array: 20

const nthElement = _.nth(array, 2);    
console.log(`Nth element of the array: ${nthElement}`); // Get the nth element of the array    
// output: Nth element of the array: 3

const sortedIndex = _.sortedIndex(array, 5);    
console.log(`Sorted index of 5 in the array: ${sortedIndex}`); // Get the sorted index of 5 in the array    
// output: Sorted index of 5 in the array: 4

const sortedLastIndex = _.sortedLastIndex(array, 5);    
console.log(`Sorted last index of 5 in the array: ${sortedLastIndex}`); // Get the sorted last index of 5 in the array    
// output: Sorted last index of 5 in the array: 4

const zipObject = _.zipObject(['a', 'b', 'c'], [1, 2, 3]);    
console.log(`Zip object of arrays: ${JSON.stringify(zipObject)}`); // Zip two arrays into an object    
// output: Zip object of arrays: {"a":1,"b":2,"c":3}

const zipObjectDeep = _.zipObjectDeep(['a', ['b', 'c']], [1, [2, 3]]);    
console.log(`Zip object deep of arrays: ${JSON.stringify(zipObjectDeep)}`); // Zip two arrays into an object with nested arrays
// output: Zip object deep of arrays: {"a":1,"b":{"c":2}}

const zipWith = _.zipWith([1, 2, 3], [4, 5, 6], (a, b) => a + b);
console.log(`Zip with function: ${JSON.stringify(zipWith)}`); // Zip two arrays with a function
// output: Zip with function: [5,7,9]

const unzip = _.unzip(zipWith);
console.log(`Unzip array: ${JSON.stringify(unzip)}`); // Unzip an array
// output: Unzip array: [[1,2,3],[4,5,6]]

const unzipWith = _.unzipWith(zipWith, (a, b) => a - b);
console.log(`Unzip with function: ${JSON.stringify(unzipWith)}`); // Unzip an array with a function
// output: Unzip with function: [[-3,-3,-3],[4,5,6]]

const difference = _.difference([1, 2, 3], [2, 3, 4]);
console.log(`Difference between arrays: ${JSON.stringify(difference)}`); // Get the difference between two arrays
// output: Difference between arrays: [1]

const intersection = _.intersection([1, 2, 3], [2, 3, 4]);
console.log(`Intersection of arrays: ${JSON.stringify(intersection)}`); // Get the intersection between two arrays
// output: Intersection of arrays: [2,3]

const union = _.union([1, 2, 3], [2, 3, 4]);
console.log(`Union of arrays: ${JSON.stringify(union)}`); // Get the union between two arrays
// output: Union of arrays: [1,2,3,4]

const xor = _.xor([1, 2, 3], [2, 3, 4]);
console.log(`XOR of arrays: ${JSON.stringify(xor)}`); // Get the XOR between two arrays
// output: XOR of arrays: [1,4]

const pull = _.pull([1, 2, 3, 4, 5], 2, 3);
console.log(`Pull elements from array: ${JSON.stringify(pull)}`); // Pull elements from an array
// output: Pull elements from array: [1,4,5] // Note: The original array is modified
const pullAll = _.pullAll([1, 2, 3, 4, 5], [2, 3]);
console.log(`Pull all elements from array: ${JSON.stringify(pullAll)}`); // Pull all elements from an array
// output: Pull all elements from array: [1,4,5] // Note: The original array is modified

const pullAt = _.pullAt([1, 2, 3, 4, 5], [0, 2]);
console.log(`Pull at indices from array: ${JSON.stringify(pullAt)}`); // Pull elements at specific indices from an array
// output: Pull at indices from array: [1,3] // Note: The original array is modified

const remove = _.remove([1, 2, 3, 4, 5], (num) => num % 2 === 0);
console.log(`Remove elements from array: ${JSON.stringify(remove)}`); // Remove elements from an array based on a condition
// output: Remove elements from array: [2,4] // Note: The original array is modified

const compactedArray = _.compact([0, 1, false, 2, '', 3, null, 4, undefined, 5]);
console.log(`Compacted array: ${JSON.stringify(compactedArray)}`); // Remove falsey values from an array
// output: Compacted array: [1,2,3,4,5]

const countByArray = _.countBy([1, 2, 3, 4, 5], (num) => (num % 2 === 0 ? 'even' : 'odd'));
console.log(`Count by even/odd: ${JSON.stringify(countByArray)}`); // Count occurrences of even and odd numbers in an array
// output: Count by even/odd: {"even":2,"odd":3}

const groupByArray = _.groupBy([1, 2, 3, 4, 5], (num) => (num % 2 === 0 ? 'even' : 'odd'));
console.log(`Group by even/odd: ${JSON.stringify(groupByArray)}`); // Group the array by even and odd numbers
// output: Group by even/odd: {"even":[2,4],"odd":[1,3,5]}

const partitionedArrayByEvenOdd = _.partition([1, 2, 3, 4, 5], (num) => num % 2 === 0);
console.log(`Partitioned array by even/odd: ${JSON.stringify(partitionedArrayByEvenOdd)}`); // Partition the array into even and odd numbers
// output: Partitioned array by even/odd: [[2,4],[1,3,5]]

const findIndexArray = _.findIndex([1, 2, 3, 4, 5], (num) => num > 3);
console.log(`Index of first number greater than 3: ${findIndexArray}`); // Find the index of the first number greater than 3
// output: Index of first number greater than 3: 3

const findLastIndexArray = _.findLastIndex([1, 2, 3, 4, 5], (num) => num < 4);
console.log(`Index of last number less than 4: ${findLastIndexArray}`); // Find the index of the last number less than 4
// output: Index of last number less than 4: 2

const firstElementArray = _.first([1, 2, 3, 4, 5]);
console.log(`First element of the array: ${firstElementArray}`); // Get the first element of the array
// output: First element of the array: 1

const lastElementArray = _.last([1, 2, 3, 4, 5]);
console.log(`Last element of the array: ${lastElementArray}`); // Get the last element of the array
// output: Last element of the array: 5

const nthElementArray = _.nth([1, 2, 3, 4, 5], 2);
console.log(`Nth element of the array: ${nthElementArray}`); // Get the nth element of the array
// output: Nth element of the array: 3

const sortedIndexArray = _.sortedIndex([1, 2, 3, 4, 5], 3);
console.log(`Sorted index of 3 in the array: ${sortedIndexArray}`); // Get the sorted index of 3 in the array
// output: Sorted index of 3 in the array: 2

const sortedLastIndexArray = _.sortedLastIndex([1, 2, 3, 4, 5], 3);
console.log(`Sorted last index of 3 in the array: ${sortedLastIndexArray}`); // Get the sorted last index of 3 in the array
// output: Sorted last index of 3 in the array: 2

const zipObjectArray = _.zipObject(['a', 'b', 'c'], [1, 2, 3]);
console.log(`Zip object of arrays: ${JSON.stringify(zipObjectArray)}`); // Zip two arrays into an object
// output: Zip object of arrays: {"a":1,"b":2,"c":3}

const zipObjectDeepArray = _.zipObjectDeep(['a', ['b', 'c']], [1, [2, 3]]);
console.log(`Zip object deep of arrays: ${JSON.stringify(zipObjectDeepArray)}`); // Zip two arrays into an object with nested arrays
// output: Zip object deep of arrays: {"a":1,"b":{"c":2}}

const zipWithArray = _.zipWith([1, 2, 3], [4, 5, 6], (a, b) => a + b);
console.log(`Zip with function: ${JSON.stringify(zipWithArray)}`); // Zip two arrays with a function
// output: Zip with function: [5,7,9]

const unzipArray = _.unzip(zipWithArray);    
console.log(`Unzip array: ${JSON.stringify(unzipArray)}`); // Unzip an array    
// output: Unzip array: [[1,2,3],[4,5,6]]

const unzipWithArray = _.unzipWith(zipWithArray, (a, b) => a - b);    
console.log(`Unzip with function: ${JSON.stringify(unzipWithArray)}`); // Unzip an array with a function        

// dose lodash work on objectes as well?

const object = { a: 1, b: 2, c: 3, d: 4 };

const keys = _.keys(object);
console.log(`Keys of object: ${JSON.stringify(keys)}`); // Get the keys of an object

const values = _.values(object);
console.log(`Values of object: ${JSON.stringify(values)}`); // Get the values of an object        

const entries = _.entries(object);
console.log(`Entries of object: ${JSON.stringify(entries)}`); // Get the entries of an object        

const zipObjectObject = _.zipObject(['a', 'b', 'c'], [1, 2, 3]);        
console.log(`Zip object of arrays: ${JSON.stringify(zipObjectObject)}`); // Zip two arrays into an object        

const zipObjectDeepObject = _.zipObjectDeep(['a', ['b', 'c']], [1, [2, 3]]);        
console.log(`Zip object deep of arrays: ${JSON.stringify(zipObjectDeepObject)}`); // Zip two arrays into an object with nested arrays        

const zipWithObject = _.zipWith([1, 2, 3], [4, 5, 6], (a, b) => a + b);        
console.log(`Zip with function: ${JSON.stringify(zipWithObject)}`); // Zip two arrays with a function        

const unzipObject = _.unzip(zipWithObject);        
console.log(`Unzip array: ${JSON.stringify(unzipObject)}`); // Unzip an array        

const unzipWithObject = _.unzipWith(zipWithObject, (a, b) => a - b);        
console.log(`Unzip with function: ${JSON.stringify(unzipWithObject)}`); // Unzip an array with a function`;         

const cloneDeep = _.cloneDeep(object);
console.log(`Cloned object: ${JSON.stringify(cloneDeep)}`); // Deep clone an object

const isEqualObject = _.isEqual(object, { a: 1, b: 2, c: 3, d: 4 });
console.log(`Is the object equal? ${isEqualObject}`); // Check if two objects are equal

const mergeObject = _.merge({ a: 1, b: 2 }, { b: 3, c: 4 });
console.log(`Merged object: ${JSON.stringify(mergeObject)}`); // Merge two objects        

const pickObject = _.pick({ a: 1, b: 2, c: 3, d: 4 }, 'a', 'c');
console.log(`Picked object: ${JSON.stringify(pickObject)}`); // Pick specific keys from an object        

const omitObject = _.omit({ a: 1, b: 2, c: 3, d: 4 }, 'a', 'c');
console.log(`Omitted object: ${JSON.stringify(omitObject)}`); // Omit specific keys from an object        

const pickByObject = _.pickBy({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Picked by object: ${JSON.stringify(pickByObject)}`); // Pick keys from an object based on a condition        

const omitByObject = _.omitBy({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Omitted by object: ${JSON.stringify(omitByObject)}`); // Omit keys from an object based on a condition        

const findObject = _.find({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Found object: ${JSON.stringify(findObject)}`); // Find the first value in an object that matches a condition        

const findLastObject = _.findLast({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Found last object: ${JSON.stringify(findLastObject)}`); // Find the last value in an object that matches a condition        

const findKeyObject = _.findKey({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Found key object: ${findKeyObject}`); // Find the key of the first value in an object that matches a condition        

const findLastKeyObject = _.findLastKey({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Found last key object: ${findLastKeyObject}`); // Find the last key of the value in an object that matches a condition        

const findIndexObject = _.findIndex({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Found index object: ${findIndexObject}`); // Find the index of the first value in an object that matches a condition        

const findLastIndexObject = _.findLastIndex({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Found last index object: ${findLastIndexObject}`); // Find the last index of the value in an object that matches a condition        

const countByObject = _.countBy({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Count by object: ${JSON.stringify(countByObject)}`); // Count the number of values in an object that match a condition        

const groupByObject = _.groupBy({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Group by object: ${JSON.stringify(groupByObject)}`); // Group values in an object based on a condition        

const partitionObject = _.partition({ a: 1, b: 2, c: 3, d: 4 }, (value) => value % 2 === 0);        
console.log(`Partition object: ${JSON.stringify(partitionObject)}`); // Partition values in an object based on a condition        

const defaultsObject = _.defaults({ a: 1, b: 2 }, { b: 3, c: 4 });
console.log(`Defaults object: ${JSON.stringify(defaultsObject)}`); // Set default values for an object  

const defaultsDeepObject = _.defaultsDeep({ a: 1, b: 2 }, { b: 3, c: { d: 4 } });
console.log(`Defaults deep object: ${JSON.stringify(defaultsDeepObject)}`); // Set default values for an object deeply

const cloneObject = _.clone({ a: 1, b: 2, c: 3 });
console.log(`Cloned object: ${JSON.stringify(cloneObject)}`); // Shallow clone an object

const cloneDeepObject = _.cloneDeep({ a: 1, b: 2, c: { d: 3 } });
console.log(`Deep cloned object: ${JSON.stringify(cloneDeepObject)}`); // Deep clone an object        

const mergeObjectDeep = _.merge({ a: 1, b: 2 }, { b: 3, c: { d: 4 } });
console.log(`Merged object deeply: ${JSON.stringify(mergeObjectDeep)}`); // Merge two objects deeply

const isEmptyObject = _.isEmpty({ a: 1, b: 2 });
console.log(`Is empty object: ${isEmptyObject}`); // Check if an object is empty    

const isEqualObjectDeep = _.isEqual({ a: 1, b: 2 }, { a: 1, b: 2 });
console.log(`Is equal object deeply: ${isEqualObjectDeep}`); // Check if two objects are equal deeply

const isMatchObject = _.isMatch({ a: 1, b: 2 }, { a: 1 });
console.log(`Is match object: ${isMatchObject}`); // Check if an object matches another object

const isMatchWithObject = _.isMatchWith({ a: 1, b: 2 }, { a: 1 }, (objValue, srcValue) => objValue === srcValue);
console.log(`Is match with object: ${isMatchWithObject}`); // Check if an object matches another object with a custom comparison function

const keysInObject = _.keysIn({ a: 1, b: 2, c: 3 });
console.log(`Keys in object: ${JSON.stringify(keysInObject)}`); // Get the keys of an object, including inherited properties

const valuesInObject = _.valuesIn({ a: 1, b: 2, c: 3 });
console.log(`Values in object: ${JSON.stringify(valuesInObject)}`); // Get the values of an object, including inherited properties

const entriesInObject = _.entriesIn({ a: 1, b: 2, c: 3 });
console.log(`Entries in object: ${JSON.stringify(entriesInObject)}`); // Get the entries of an object, including inherited properties

const toPairsObject = _.toPairs({ a: 1, b: 2, c: 3 });
console.log(`To pairs object: ${JSON.stringify(toPairsObject)}`); // Convert an object to an array of key-value pairs        

const toPairsInObject = _.toPairsIn({ a: 1, b: 2, c: 3 });
console.log(`To pairs in object: ${JSON.stringify(toPairsInObject)}`); // Convert an object to an array of key-value pairs, including inherited properties