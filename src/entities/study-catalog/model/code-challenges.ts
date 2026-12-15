import { CodeXml } from 'lucide-react'
import addingNumberStarter from './challenges/adding-number.starter.ts.txt?highlight'
import addingNumberSolution from './challenges/adding-number.ts?highlight'
import anagramStarter from './challenges/anagram.starter.ts.txt?highlight'
import anagramSolution from './challenges/anagram.ts?highlight'
import arrayChallengeStarter from './challenges/array-challenge.starter.ts.txt?highlight'
import arrayChallengeSolution from './challenges/array-challenge.ts?highlight'
import balloonStarter from './challenges/balloon.starter.ts.txt?highlight'
import balloonSolution from './challenges/balloon.ts?highlight'
import binarySearchStarter from './challenges/binary-search.starter.ts.txt?highlight'
import binarySearchSolution from './challenges/binary-search.ts?highlight'
import bubbleSortStarter from './challenges/bubble-sort.starter.ts.txt?highlight'
import bubbleSortSolution from './challenges/bubble-sort.ts?highlight'
import charCountStarter from './challenges/char-count.starter.ts.txt?highlight'
import charCountSolution from './challenges/char-count.ts?highlight'
import curriedAddStarter from './challenges/curried-add.starter.ts.txt?highlight'
import curriedAddSolution from './challenges/curried-add.ts?highlight'
import debounceStarter from './challenges/debounce.starter.ts.txt?highlight'
import debounceSolution from './challenges/debounce.ts?highlight'
import deepCopyStarter from './challenges/deep-copy.starter.ts.txt?highlight'
import deepCopySolution from './challenges/deep-copy.ts?highlight'
import factorialStarter from './challenges/factorial.starter.ts.txt?highlight'
import factorialSolution from './challenges/factorial.ts?highlight'
import fibonacciStarter from './challenges/fibonacci.starter.ts.txt?highlight'
import fibonacciSolution from './challenges/fibonacci.ts?highlight'
import insertionSortStarter from './challenges/insertion-sort.starter.ts.txt?highlight'
import insertionSortSolution from './challenges/insertion-sort.ts?highlight'
import linearSearchStarter from './challenges/linear-search.starter.ts.txt?highlight'
import linearSearchSolution from './challenges/linear-search.ts?highlight'
import lowerBoundStarter from './challenges/lower-bound.starter.ts.txt?highlight'
import lowerBoundSolution from './challenges/lower-bound.ts?highlight'
import makeObjectStarter from './challenges/make-object.starter.ts.txt?highlight'
import makeObjectSolution from './challenges/make-object.ts?highlight'
import mathChallengeStarter from './challenges/math-challenge.starter.ts.txt?highlight'
import mathChallengeSolution from './challenges/math-challenge.ts?highlight'
import mergeSortStarter from './challenges/merge-sort.starter.ts.txt?highlight'
import mergeSortSolution from './challenges/merge-sort.ts?highlight'
import palindromeNumberStarter from './challenges/palindrome-number.starter.ts.txt?highlight'
import palindromeNumberSolution from './challenges/palindrome-number.ts?highlight'
import pickAndOmitStarter from './challenges/pick-and-omit.starter.ts.txt?highlight'
import pickAndOmitSolution from './challenges/pick-and-omit.ts?highlight'
import plusOneStarter from './challenges/plus-one.starter.ts.txt?highlight'
import plusOneSolution from './challenges/plus-one.ts?highlight'
import quickSortStarter from './challenges/quick-sort.starter.ts.txt?highlight'
import quickSortSolution from './challenges/quick-sort.ts?highlight'
import removeDuplicatesStarter from './challenges/remove-duplicates.starter.ts.txt?highlight'
import removeDuplicatesSolution from './challenges/remove-duplicates.ts?highlight'
import searchRotatedArrayStarter from './challenges/search-rotated-array.starter.ts.txt?highlight'
import searchRotatedArraySolution from './challenges/search-rotated-array.ts?highlight'
import selectionSortStarter from './challenges/selection-sort.starter.ts.txt?highlight'
import selectionSortSolution from './challenges/selection-sort.ts?highlight'
import throttleStarter from './challenges/throttle.starter.ts.txt?highlight'
import throttleSolution from './challenges/throttle.ts?highlight'

export const codeChallengeCategory = {
  path: '/categories/code-challenge',
  palette: '[--accent:#f4b99e] [--tint:#422e28]',
  title: 'Code Challenge',
  description: 'Practice coding interview problems and reveal a worked solution.',
  icon: CodeXml,
}

export const codeChallenges = [
  {
    slug: 'array-challenge',
    title: 'ArrayChallenge',
    language: 'typescript',
    question:
      'Use the first number as the target. Scan the rest of the array from left to right. When the current number and an earlier candidate add up to the target, record the pair with the earlier number first. Keep unmatched numbers as candidates for later values.',
    resultFormat:
      'List the pairs in the order their first number appeared in the input. Separate the numbers with a comma and the pairs with a space. Return an empty string if no pair matches.',
    input: '[17, 4, 5, 6, 10, 11, 4, -3, -5, 3, 15, 2, 7]',
    output: '6,11 10,7 15,2',
    starterCode: arrayChallengeStarter,
    solution: arrayChallengeSolution,
  },
  {
    slug: 'remove-duplicates',
    title: 'Remove Duplicates',
    language: 'typescript',
    question: 'Given an array of numbers, return a new array containing each distinct number once.',
    resultFormat: 'Keep the first occurrence of each value in the original order.',
    input: '[2, 2, 1, 1, 3, 2, -1, -1, 0, 0]',
    output: '[2, 1, 3, -1, 0]',
    starterCode: removeDuplicatesStarter,
    solution: removeDuplicatesSolution,
  },
  {
    slug: 'adding-number',
    title: 'Add Numbers',
    language: 'typescript',
    question:
      'Write a function that accepts any number of numeric arguments and adds them together.',
    resultFormat: 'Return the sum as a number. Return 0 when no arguments are provided.',
    input: 'addingNumber(4, -2, 7)',
    output: '9',
    starterCode: addingNumberStarter,
    solution: addingNumberSolution,
  },
  {
    slug: 'char-count',
    title: 'Character Counts',
    language: 'typescript',
    question: 'Count how many times each distinct character appears in a string.',
    resultFormat:
      'Return true if there is exactly one distinct count or exactly two distinct counts that differ by 1. Return false otherwise, including for an empty string.',
    input: 'charCount("aaabb")',
    output: 'true',
    starterCode: charCountStarter,
    solution: charCountSolution,
  },
  {
    slug: 'math-challenge',
    title: 'MathChallenge',
    language: 'typescript',
    question:
      'Given a string of digits, find the largest number formed by taking two adjacent digits in their original order.',
    resultFormat:
      'Compare the pairs numerically and return the winning pair as a string. Return "0" if the input has fewer than two digits or contains only zeros.',
    input: 'MathChallenge("195372")',
    output: '"95"',
    starterCode: mathChallengeStarter,
    solution: mathChallengeSolution,
  },
  {
    slug: 'curried-add',
    title: 'Curried Addition',
    language: 'typescript',
    question:
      'Write an add function that accepts two numbers in a single call or one number at a time.',
    resultFormat:
      'With two arguments, return their sum. With one argument, return a function that takes the second number and returns the sum.',
    input: '[add(5, 7), add(5)(7), add(3)(7)]',
    output: '[12, 12, 10]',
    starterCode: curriedAddStarter,
    solution: curriedAddSolution,
  },
  {
    slug: 'debounce',
    title: 'Debounce',
    language: 'typescript',
    question:
      'Write debounce(callback, delayMs) to run a callback after the returned function has stopped receiving calls for delayMs milliseconds.',
    resultFormat:
      'Return a function that restarts the delay on every call. When the delay expires, invoke the callback once with the latest call’s arguments and this value.',
    input: '100 ms delay. Call with "A" at 0 ms and "B" at 50 ms.',
    output: 'The callback receives "B" at 150 ms.',
    starterCode: debounceStarter,
    solution: debounceSolution,
  },
  {
    slug: 'throttle',
    title: 'Throttle',
    language: 'typescript',
    question:
      'Write throttle(callback, intervalMs) to run a callback at most once per interval, measured in milliseconds.',
    resultFormat:
      'Return a function that runs the callback immediately on the first call and drops calls during the cooldown. Forward the arguments and this value of each accepted call.',
    input: '100 ms interval. Call with "A" at 0 ms, "B" at 50 ms, and "C" at 150 ms.',
    output: 'The callback receives "A" at 0 ms and "C" at 150 ms.',
    starterCode: throttleStarter,
    solution: throttleSolution,
  },
  {
    slug: 'balloon',
    title: 'Balloon',
    language: 'typescript',
    question:
      'Given a string, find the maximum number of copies of the word "balloon" you can form from its characters. You can rearrange the characters and use each one at most once.',
    resultFormat: 'Return the number of complete copies. Match lowercase letters exactly.',
    input: 'maxNumberOfBalloons("balon")',
    output: '0',
    starterCode: balloonStarter,
    solution: balloonSolution,
  },
  {
    slug: 'deep-copy',
    title: 'Deep Copy',
    language: 'typescript',
    question:
      'Write deepCopy(value) to recursively copy arrays and the own enumerable string-keyed properties of plain objects. Assume the input has no circular references.',
    resultFormat:
      'Return new objects and arrays, keep primitive values as they are, and bind each function to a fresh empty object.',
    input: 'deepCopy(x), where x is the sample in the starter code',
    output: 'A new object with a separate address and hobbies array. Calling hello() logs "Hello".',
    starterCode: deepCopyStarter,
    solution: deepCopySolution,
  },
  {
    slug: 'anagram',
    title: 'Anagram',
    language: 'typescript',
    question: 'Given two strings, determine whether they contain the same characters in any order.',
    resultFormat:
      'Return true if every character occurs the same number of times in both strings. Match characters exactly, including case and spaces.',
    input: 'isAnagram("anagram", "nagaram")',
    output: 'true',
    starterCode: anagramStarter,
    solution: anagramSolution,
  },
  {
    slug: 'make-object',
    title: 'Make Object from Entries',
    language: 'typescript',
    question:
      'Implement makeObject() with chainable camelifyKeys() and toDepth(limit) options that work in either order. The fromArray(entries) method converts nested arrays of key-value pairs to objects.',
    resultFormat:
      'By default, keep key names and convert up to 100 levels. Count the root as level 1 and apply a positive integer depth limit to each branch. Leave values beyond the limit as-is. With camelifyKeys(), convert kebab-case keys to camelCase on each converted level.',
    input: 'makeObject().camelifyKeys().toDepth(3).fromArray(data), using the starter data',
    output: '{ aA: 42, bBb: true, c: { d: {}, 4: { foo: "bar" }, f: { gGgg: [[2, () => {}]] } } }',
    starterCode: makeObjectStarter,
    solution: makeObjectSolution,
  },
  {
    slug: 'plus-one',
    title: 'Plus One',
    language: 'typescript',
    question:
      'Given a nonempty array of digits representing a nonnegative integer, add one. The most significant digit comes first.',
    resultFormat:
      'Update and return the same array. Carry through any trailing nines and prepend a 1 if the result needs an extra digit.',
    input: 'plusOne([1, 2, 9])',
    output: '[1, 3, 0]',
    starterCode: plusOneStarter,
    solution: plusOneSolution,
  },
  {
    slug: 'palindrome-number',
    title: 'Palindrome Number',
    language: 'typescript',
    question:
      'Given a safe integer, determine whether its decimal digits read the same forward and backward.',
    resultFormat: 'Return true for a palindrome. Return false for all negative integers.',
    input: 'isPalindrome(121)',
    output: 'true',
    starterCode: palindromeNumberStarter,
    solution: palindromeNumberSolution,
  },
  {
    slug: 'pick-and-omit',
    title: 'Implement Pick and Omit',
    language: 'typescript',
    question:
      'Implement MyPick<T, K> and MyOmit<T, K> using mapped types. MyPick keeps the selected keys and MyOmit removes them.',
    resultFormat:
      'Preserve the types and modifiers of the remaining properties. MyPick requires keys of T. MyOmit accepts any property key and ignores keys that are absent from T.',
    input:
      'MyPick<User, "id" | "name"> and MyOmit<User, "active">, using User from the starter code',
    output: 'Both produce { readonly id: number; name?: string }.',
    starterCode: pickAndOmitStarter,
    solution: pickAndOmitSolution,
  },
  {
    slug: 'factorial',
    title: 'Factorial',
    language: 'typescript',
    question: 'Write a recursive function that computes the factorial of an integer from 0 to 18.',
    resultFormat: 'Return the product of the integers from 1 through n. For n = 0, return 1.',
    input: 'factorial(5)',
    output: '120',
    starterCode: factorialStarter,
    solution: factorialSolution,
  },
  {
    slug: 'fibonacci',
    title: 'Fibonacci',
    language: 'typescript',
    question:
      'Write a recursive function that returns the Fibonacci number at index n, from 0 to 30.',
    resultFormat:
      'Start with F(0) = 0 and F(1) = 1. Each later term is the sum of the two preceding terms.',
    input: 'fibonacci(5)',
    output: '5',
    starterCode: fibonacciStarter,
    solution: fibonacciSolution,
  },
  {
    slug: 'linear-search',
    title: 'Linear Search',
    language: 'typescript',
    question:
      'Scan an unsorted array of numbers from left to right to find the first occurrence of a target in O(n) time.',
    resultFormat: 'Return the zero-based index of the first match, or -1 if the target is absent.',
    input: 'linearSearch([8, 3, 5, 3], 3)',
    output: '1',
    starterCode: linearSearchStarter,
    solution: linearSearchSolution,
  },
  {
    slug: 'binary-search',
    title: 'Binary Search',
    language: 'typescript',
    question:
      'Find a target in an ascending array of numbers in O(log n) time by halving the search range at each step.',
    resultFormat:
      'Return the zero-based index of any matching element, or -1 if the target is absent.',
    input: 'binarySearch([-4, 0, 3, 7, 12], 7)',
    output: '3',
    starterCode: binarySearchStarter,
    solution: binarySearchSolution,
  },
  {
    slug: 'lower-bound',
    title: 'Lower Bound',
    language: 'typescript',
    question:
      'Use binary search to find the first element greater than or equal to a target in an ascending array of numbers. The array can contain duplicates.',
    resultFormat:
      'Return the zero-based index of that element, or the array length if every element is smaller than the target.',
    input: 'lowerBound([1, 3, 3, 3, 7], 3)',
    output: '1',
    starterCode: lowerBoundStarter,
    solution: lowerBoundSolution,
  },
  {
    slug: 'search-rotated-array',
    title: 'Search in a Rotated Sorted Array',
    language: 'typescript',
    question:
      'An ascending array of distinct numbers may have been rotated at an unknown index. Find a target in O(log n) time.',
    resultFormat: 'Return the zero-based index in the given array, or -1 if the target is absent.',
    input: 'searchRotatedArray([4, 5, 6, 7, 0, 1, 2], 0)',
    output: '4',
    starterCode: searchRotatedArrayStarter,
    solution: searchRotatedArraySolution,
  },
  {
    slug: 'bubble-sort',
    title: 'Bubble Sort',
    language: 'typescript',
    question:
      'Sort an array of numbers in ascending order by swapping adjacent values that are out of order. Repeat until a full pass makes no swaps.',
    resultFormat: 'Update and return the input array. Worst-case time complexity is O(n²).',
    input: 'bubbleSort([5, 1, 4, 2, 1])',
    output: '[1, 1, 2, 4, 5]',
    starterCode: bubbleSortStarter,
    solution: bubbleSortSolution,
  },
  {
    slug: 'insertion-sort',
    title: 'Insertion Sort',
    language: 'typescript',
    question:
      'Sort an array of numbers in ascending order by inserting each value into the sorted prefix. Shift larger values one position to the right to make room.',
    resultFormat: 'Update and return the input array. Preserve duplicates.',
    input: 'insertionSort([5, 1, 4, 2, 1])',
    output: '[1, 1, 2, 4, 5]',
    starterCode: insertionSortStarter,
    solution: insertionSortSolution,
  },
  {
    slug: 'selection-sort',
    title: 'Selection Sort',
    language: 'typescript',
    question:
      'Sort an array of numbers in ascending order by repeatedly finding the smallest value in the unsorted suffix and swapping it into the next position.',
    resultFormat: 'Update and return the input array. Preserve duplicates.',
    input: 'selectionSort([5, 1, 4, 2, 1])',
    output: '[1, 1, 2, 4, 5]',
    starterCode: selectionSortStarter,
    solution: selectionSortSolution,
  },
  {
    slug: 'quick-sort',
    title: 'Quick Sort',
    language: 'typescript',
    question:
      'Sort an array of numbers using its first element as the pivot. Partition the remaining values into those at most the pivot and those greater than it, then recursively sort both partitions.',
    resultFormat:
      'Return the values in ascending order without changing the input. Preserve duplicates.',
    input: 'quickSort([5, 1, 4, 2, 1])',
    output: '[1, 1, 2, 4, 5]',
    starterCode: quickSortStarter,
    solution: quickSortSolution,
  },
  {
    slug: 'merge-sort',
    title: 'Merge Sort',
    language: 'typescript',
    question:
      'Sort an array of numbers by dividing it into two halves, recursively sorting each half, and merging the sorted halves.',
    resultFormat:
      'Return the values in ascending order without changing the input. Preserve duplicates.',
    input: 'mergeSort([5, 1, 4, 2, 1])',
    output: '[1, 1, 2, 4, 5]',
    starterCode: mergeSortStarter,
    solution: mergeSortSolution,
  },
].map((challenge) => ({
  ...challenge,
  path: `${codeChallengeCategory.path}/${challenge.slug}`,
}))

export type CodeChallenge = (typeof codeChallenges)[number]
