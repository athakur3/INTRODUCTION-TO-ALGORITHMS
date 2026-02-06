/**
 * Bubble Sort Algorithm Implementation
 * 
 * Time Complexity: O(n²) in worst and average case, O(n) in best case (when array is already sorted)
 * Space Complexity: O(1) - sorts in place
 * 
 * The algorithm works by repeatedly stepping through the list, comparing adjacent elements
 * and swapping them if they are in the wrong order. The pass through the list is repeated
 * until the list is sorted.
 */

/**
 * Sorts an array using the bubble sort algorithm
 * @param {number[]} arr - The array to be sorted
 * @returns {number[]} - The sorted array
 */
function bubbleSort(arr) {
    // Create a copy to avoid modifying the original array
    const sortedArray = [...arr];
    const n = sortedArray.length;
    
    // Outer loop for number of passes
    for (let i = 0; i < n - 1; i++) {
        // Flag to optimize - if no swaps occur, array is sorted
        let swapped = false;
        
        // Inner loop for comparisons in each pass
        // After each pass, the largest element "bubbles up" to its correct position
        for (let j = 0; j < n - i - 1; j++) {
            // Compare adjacent elements
            if (sortedArray[j] > sortedArray[j + 1]) {
                // Swap if they are in wrong order
                [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
                swapped = true;
            }
        }
        
        // If no swapping occurred, array is already sorted
        if (!swapped) {
            break;
        }
    }
    
    return sortedArray;
}

module.exports = bubbleSort;

// Test Cases
console.log('=== Bubble Sort Test Cases ===\n');

// Test Case 1: Empty array
console.log('Test 1 - Empty array:');
console.log('Input:', []);
console.log('Output:', bubbleSort([]));
console.log();

// Test Case 2: Single element array
console.log('Test 2 - Single element array:');
console.log('Input:', [42]);
console.log('Output:', bubbleSort([42]));
console.log();

// Test Case 3: Already sorted array
console.log('Test 3 - Already sorted array:');
console.log('Input:', [1, 2, 3, 4, 5]);
console.log('Output:', bubbleSort([1, 2, 3, 4, 5]));
console.log();
