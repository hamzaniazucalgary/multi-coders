import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface ProblemSeed {
  title: string;
  slug: string;
  difficulty: string;
  description: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  starter_code: { python: string; javascript: string; go: string };
  test_cases: { input: string; expected_output: string; is_hidden: boolean }[];
}

const problems: ProblemSeed[] = [
  // 1. Two Sum (Easy)
  {
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'easy',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
      { input: 'nums = [3,3], target = 6', output: '[0,1]' },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
    ],
    starter_code: {
      python: `def twoSum(nums, target):
    # Write your solution here
    pass

# Read input
import json, sys
data = sys.stdin.read().split('\\n')
nums = json.loads(data[0])
target = int(data[1])
print(json.dumps(twoSum(nums, target)))`,
      javascript: `function twoSum(nums, target) {
    // Write your solution here
}

// Read input
const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\\n');
const nums = JSON.parse(lines[0]);
const target = parseInt(lines[1]);
console.log(JSON.stringify(twoSum(nums, target)));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
\t"strconv"
\t"strings"
)

func twoSum(nums []int, target int) []int {
\t// Write your solution here
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Scan()
\tvar nums []int
\tjson.Unmarshal([]byte(scanner.Text()), &nums)
\tscanner.Scan()
\ttarget, _ := strconv.Atoi(strings.TrimSpace(scanner.Text()))
\tresult, _ := json.Marshal(twoSum(nums, target))
\tfmt.Println(string(result))
}`,
    },
    test_cases: [
      { input: '[2,7,11,15]\n9', expected_output: '[0,1]', is_hidden: false },
      { input: '[3,2,4]\n6', expected_output: '[1,2]', is_hidden: false },
      { input: '[3,3]\n6', expected_output: '[0,1]', is_hidden: false },
      { input: '[1,5,3,7]\n8', expected_output: '[1,2]', is_hidden: true },
      { input: '[-1,-2,-3,-4,-5]\n-8', expected_output: '[2,4]', is_hidden: true },
      { input: '[0,4,3,0]\n0', expected_output: '[0,3]', is_hidden: true },
      { input: '[1,2,3,4,5,6,7,8,9,10]\n19', expected_output: '[8,9]', is_hidden: true },
    ],
  },

  // 2. Valid Parentheses (Easy)
  {
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    difficulty: 'easy',
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:

1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only \'()[]{}\'.',
    ],
    starter_code: {
      python: `def isValid(s):
    # Write your solution here
    pass

import sys
s = sys.stdin.read().strip()
print("true" if isValid(s) else "false")`,
      javascript: `function isValid(s) {
    // Write your solution here
}

const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
console.log(isValid(s) ? "true" : "false");`,
      go: `package main

import (
\t"bufio"
\t"fmt"
\t"os"
\t"strings"
)

func isValid(s string) bool {
\t// Write your solution here
\treturn false
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Scan()
\ts := strings.TrimSpace(scanner.Text())
\tif isValid(s) {
\t\tfmt.Println("true")
\t} else {
\t\tfmt.Println("false")
\t}
}`,
    },
    test_cases: [
      { input: '()', expected_output: 'true', is_hidden: false },
      { input: '()[]{}', expected_output: 'true', is_hidden: false },
      { input: '(]', expected_output: 'false', is_hidden: false },
      { input: '([)]', expected_output: 'false', is_hidden: true },
      { input: '{[]}', expected_output: 'true', is_hidden: true },
      { input: '', expected_output: 'true', is_hidden: true },
      { input: '((((', expected_output: 'false', is_hidden: true },
      { input: '({[()]})', expected_output: 'true', is_hidden: true },
    ],
  },

  // 3. Reverse Linked List (Easy)
  {
    title: 'Reverse Linked List',
    slug: 'reverse-linked-list',
    difficulty: 'easy',
    description: `Given the \`head\` of a singly linked list, reverse the list, and return the reversed list.

The linked list is represented as a space-separated list of integers. Return the reversed list as space-separated integers.`,
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', output: '[2,1]' },
      { input: 'head = []', output: '[]' },
    ],
    constraints: [
      'The number of nodes in the list is in the range [0, 5000].',
      '-5000 <= Node.val <= 5000',
    ],
    starter_code: {
      python: `def reverseList(nums):
    # Write your solution here
    # Input is a list of integers representing the linked list
    # Return a reversed list
    pass

import json, sys
data = sys.stdin.read().strip()
nums = json.loads(data)
result = reverseList(nums)
print(json.dumps(result))`,
      javascript: `function reverseList(nums) {
    // Write your solution here
    // Input is an array of integers representing the linked list
    // Return a reversed array
}

const nums = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
console.log(JSON.stringify(reverseList(nums)));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
)

func reverseList(nums []int) []int {
\t// Write your solution here
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Scan()
\tvar nums []int
\tjson.Unmarshal([]byte(scanner.Text()), &nums)
\tresult, _ := json.Marshal(reverseList(nums))
\tfmt.Println(string(result))
}`,
    },
    test_cases: [
      { input: '[1,2,3,4,5]', expected_output: '[5,4,3,2,1]', is_hidden: false },
      { input: '[1,2]', expected_output: '[2,1]', is_hidden: false },
      { input: '[]', expected_output: '[]', is_hidden: false },
      { input: '[1]', expected_output: '[1]', is_hidden: true },
      { input: '[1,2,3]', expected_output: '[3,2,1]', is_hidden: true },
      { input: '[10,20,30,40,50,60]', expected_output: '[60,50,40,30,20,10]', is_hidden: true },
    ],
  },

  // 4. Merge Two Sorted Lists (Easy)
  {
    title: 'Merge Two Sorted Lists',
    slug: 'merge-two-sorted-lists',
    difficulty: 'easy',
    description: `You are given two sorted arrays of integers \`list1\` and \`list2\`. Merge the two arrays into one sorted array.

Return the merged sorted array.`,
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'list1 = [], list2 = []', output: '[]' },
      { input: 'list1 = [], list2 = [0]', output: '[0]' },
    ],
    constraints: [
      'The number of elements in both lists is in the range [0, 50].',
      '-100 <= element value <= 100',
      'Both lists are sorted in non-decreasing order.',
    ],
    starter_code: {
      python: `def mergeTwoLists(list1, list2):
    # Write your solution here
    pass

import json, sys
data = sys.stdin.read().strip().split('\\n')
list1 = json.loads(data[0])
list2 = json.loads(data[1])
print(json.dumps(mergeTwoLists(list1, list2)))`,
      javascript: `function mergeTwoLists(list1, list2) {
    // Write your solution here
}

const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\\n');
const list1 = JSON.parse(lines[0]);
const list2 = JSON.parse(lines[1]);
console.log(JSON.stringify(mergeTwoLists(list1, list2)));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
)

func mergeTwoLists(list1, list2 []int) []int {
\t// Write your solution here
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Scan()
\tvar list1 []int
\tjson.Unmarshal([]byte(scanner.Text()), &list1)
\tscanner.Scan()
\tvar list2 []int
\tjson.Unmarshal([]byte(scanner.Text()), &list2)
\tresult, _ := json.Marshal(mergeTwoLists(list1, list2))
\tfmt.Println(string(result))
}`,
    },
    test_cases: [
      { input: '[1,2,4]\n[1,3,4]', expected_output: '[1,1,2,3,4,4]', is_hidden: false },
      { input: '[]\n[]', expected_output: '[]', is_hidden: false },
      { input: '[]\n[0]', expected_output: '[0]', is_hidden: false },
      { input: '[1]\n[2]', expected_output: '[1,2]', is_hidden: true },
      { input: '[1,3,5,7]\n[2,4,6,8]', expected_output: '[1,2,3,4,5,6,7,8]', is_hidden: true },
      { input: '[1,1,1]\n[1,1,1]', expected_output: '[1,1,1,1,1,1]', is_hidden: true },
    ],
  },

  // 5. Best Time to Buy and Sell Stock (Easy)
  {
    title: 'Best Time to Buy and Sell Stock',
    slug: 'best-time-to-buy-and-sell-stock',
    difficulty: 'easy',
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.`,
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.' },
      { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'No transactions done, max profit = 0.' },
    ],
    constraints: [
      '1 <= prices.length <= 10^5',
      '0 <= prices[i] <= 10^4',
    ],
    starter_code: {
      python: `def maxProfit(prices):
    # Write your solution here
    pass

import json, sys
prices = json.loads(sys.stdin.read().strip())
print(maxProfit(prices))`,
      javascript: `function maxProfit(prices) {
    // Write your solution here
}

const prices = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
console.log(maxProfit(prices));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
)

func maxProfit(prices []int) int {
\t// Write your solution here
\treturn 0
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Scan()
\tvar prices []int
\tjson.Unmarshal([]byte(scanner.Text()), &prices)
\tfmt.Println(maxProfit(prices))
}`,
    },
    test_cases: [
      { input: '[7,1,5,3,6,4]', expected_output: '5', is_hidden: false },
      { input: '[7,6,4,3,1]', expected_output: '0', is_hidden: false },
      { input: '[2,4,1]', expected_output: '2', is_hidden: false },
      { input: '[1,2]', expected_output: '1', is_hidden: true },
      { input: '[2,1,2,1,0,1,2]', expected_output: '2', is_hidden: true },
      { input: '[3,3,5,0,0,3,1,4]', expected_output: '4', is_hidden: true },
      { input: '[1]', expected_output: '0', is_hidden: true },
    ],
  },

  // 6. Group Anagrams (Medium)
  {
    title: 'Group Anagrams',
    slug: 'group-anagrams',
    difficulty: 'medium',
    description: `Given an array of strings \`strs\`, group the anagrams together. You can return the answer in **any order**.

An **Anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

Return the groups sorted (each group sorted alphabetically, groups sorted by first element).`,
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["ate","eat","tea"],["bat"],["nat","tan"]]' },
      { input: 'strs = [""]', output: '[[""]]' },
      { input: 'strs = ["a"]', output: '[["a"]]' },
    ],
    constraints: [
      '1 <= strs.length <= 10^4',
      '0 <= strs[i].length <= 100',
      'strs[i] consists of lowercase English letters.',
    ],
    starter_code: {
      python: `def groupAnagrams(strs):
    # Write your solution here
    pass

import json, sys
strs = json.loads(sys.stdin.read().strip())
result = groupAnagrams(strs)
# Sort for consistent output
result = [sorted(g) for g in result]
result.sort()
print(json.dumps(result))`,
      javascript: `function groupAnagrams(strs) {
    // Write your solution here
}

const strs = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
let result = groupAnagrams(strs);
result = result.map(g => g.sort());
result.sort();
console.log(JSON.stringify(result));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
\t"sort"
)

func groupAnagrams(strs []string) [][]string {
\t// Write your solution here
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tvar strs []string
\tjson.Unmarshal([]byte(scanner.Text()), &strs)
\tresult := groupAnagrams(strs)
\tfor i := range result {
\t\tsort.Strings(result[i])
\t}
\tsort.Slice(result, func(i, j int) bool {
\t\tif len(result[i]) == 0 { return true }
\t\tif len(result[j]) == 0 { return false }
\t\treturn result[i][0] < result[j][0]
\t})
\tout, _ := json.Marshal(result)
\tfmt.Println(string(out))
}`,
    },
    test_cases: [
      { input: '["eat","tea","tan","ate","nat","bat"]', expected_output: '[["ate","eat","tea"],["bat"],["nat","tan"]]', is_hidden: false },
      { input: '[""]', expected_output: '[[""]]', is_hidden: false },
      { input: '["a"]', expected_output: '[["a"]]', is_hidden: false },
      { input: '["abc","bca","cab","xyz","zyx"]', expected_output: '[["abc","bca","cab"],["xyz","zyx"]]', is_hidden: true },
      { input: '["listen","silent","hello"]', expected_output: '[["hello"],["listen","silent"]]', is_hidden: true },
      { input: '["",""]', expected_output: '[["",""]]', is_hidden: true },
    ],
  },

  // 7. 3Sum (Medium)
  {
    title: '3Sum',
    slug: '3sum',
    difficulty: 'medium',
    description: `Given an integer array \`nums\`, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets. Return the triplets sorted.`,
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
      { input: 'nums = [0,1,1]', output: '[]' },
      { input: 'nums = [0,0,0]', output: '[[0,0,0]]' },
    ],
    constraints: [
      '3 <= nums.length <= 3000',
      '-10^5 <= nums[i] <= 10^5',
    ],
    starter_code: {
      python: `def threeSum(nums):
    # Write your solution here
    pass

import json, sys
nums = json.loads(sys.stdin.read().strip())
result = threeSum(nums)
result.sort()
print(json.dumps(result))`,
      javascript: `function threeSum(nums) {
    // Write your solution here
}

const nums = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
let result = threeSum(nums);
result.sort();
console.log(JSON.stringify(result));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
\t"sort"
)

func threeSum(nums []int) [][]int {
\t// Write your solution here
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tvar nums []int
\tjson.Unmarshal([]byte(scanner.Text()), &nums)
\tresult := threeSum(nums)
\tsort.Slice(result, func(i, j int) bool {
\t\tfor k := 0; k < 3; k++ {
\t\t\tif result[i][k] != result[j][k] { return result[i][k] < result[j][k] }
\t\t}
\t\treturn false
\t})
\tout, _ := json.Marshal(result)
\tfmt.Println(string(out))
}`,
    },
    test_cases: [
      { input: '[-1,0,1,2,-1,-4]', expected_output: '[[-1,-1,2],[-1,0,1]]', is_hidden: false },
      { input: '[0,1,1]', expected_output: '[]', is_hidden: false },
      { input: '[0,0,0]', expected_output: '[[0,0,0]]', is_hidden: false },
      { input: '[-2,0,1,1,2]', expected_output: '[[-2,0,2],[-2,1,1]]', is_hidden: true },
      { input: '[1,-1,0,2,-2,0]', expected_output: '[[-2,0,2],[-2,1,1],[-1,0,1]]', is_hidden: true },
      { input: '[0,0,0,0]', expected_output: '[[0,0,0]]', is_hidden: true },
    ],
  },

  // 8. Longest Substring Without Repeating Characters (Medium)
  {
    title: 'Longest Substring Without Repeating Characters',
    slug: 'longest-substring-without-repeating-characters',
    difficulty: 'medium',
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with the length of 1.' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with the length of 3.' },
    ],
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.',
    ],
    starter_code: {
      python: `def lengthOfLongestSubstring(s):
    # Write your solution here
    pass

import sys
s = sys.stdin.read().strip()
print(lengthOfLongestSubstring(s))`,
      javascript: `function lengthOfLongestSubstring(s) {
    // Write your solution here
}

const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
console.log(lengthOfLongestSubstring(s));`,
      go: `package main

import (
\t"bufio"
\t"fmt"
\t"os"
\t"strings"
)

func lengthOfLongestSubstring(s string) int {
\t// Write your solution here
\treturn 0
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Scan()
\ts := strings.TrimSpace(scanner.Text())
\tfmt.Println(lengthOfLongestSubstring(s))
}`,
    },
    test_cases: [
      { input: 'abcabcbb', expected_output: '3', is_hidden: false },
      { input: 'bbbbb', expected_output: '1', is_hidden: false },
      { input: 'pwwkew', expected_output: '3', is_hidden: false },
      { input: '', expected_output: '0', is_hidden: true },
      { input: ' ', expected_output: '1', is_hidden: true },
      { input: 'dvdf', expected_output: '3', is_hidden: true },
      { input: 'abcdefg', expected_output: '7', is_hidden: true },
      { input: 'aab', expected_output: '2', is_hidden: true },
    ],
  },

  // 9. Binary Tree Level Order Traversal (Medium)
  {
    title: 'Binary Tree Level Order Traversal',
    slug: 'binary-tree-level-order-traversal',
    difficulty: 'medium',
    description: `Given the root of a binary tree represented as an array (level-order, with \`null\` for missing nodes), return the level order traversal of its nodes' values (i.e., from left to right, level by level).

Input is a JSON array representing the tree in level-order. Output is a 2D array where each sub-array contains the values at that level.`,
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
      { input: 'root = [1]', output: '[[1]]' },
      { input: 'root = []', output: '[]' },
    ],
    constraints: [
      'The number of nodes in the tree is in the range [0, 2000].',
      '-1000 <= Node.val <= 1000',
    ],
    starter_code: {
      python: `def levelOrder(tree):
    # tree is a list representing level-order binary tree (None for missing nodes)
    # Return a list of lists with values at each level
    pass

import json, sys
tree = json.loads(sys.stdin.read().strip())
result = levelOrder(tree)
print(json.dumps(result))`,
      javascript: `function levelOrder(tree) {
    // tree is an array representing level-order binary tree (null for missing nodes)
    // Return an array of arrays with values at each level
}

const tree = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
console.log(JSON.stringify(levelOrder(tree)));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
)

func levelOrder(tree []interface{}) [][]int {
\t// tree is a slice representing level-order binary tree (nil for missing nodes)
\t// Return a 2D slice with values at each level
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tvar tree []interface{}
\tjson.Unmarshal([]byte(scanner.Text()), &tree)
\tresult := levelOrder(tree)
\tout, _ := json.Marshal(result)
\tfmt.Println(string(out))
}`,
    },
    test_cases: [
      { input: '[3,9,20,null,null,15,7]', expected_output: '[[3],[9,20],[15,7]]', is_hidden: false },
      { input: '[1]', expected_output: '[[1]]', is_hidden: false },
      { input: '[]', expected_output: '[]', is_hidden: false },
      { input: '[1,2,3,4,5]', expected_output: '[[1],[2,3],[4,5]]', is_hidden: true },
      { input: '[1,null,2,null,3]', expected_output: '[[1],[2],[3]]', is_hidden: true },
      { input: '[1,2,3,4,null,null,5]', expected_output: '[[1],[2,3],[4,5]]', is_hidden: true },
    ],
  },

  // 10. Coin Change (Medium)
  {
    title: 'Coin Change',
    slug: 'coin-change',
    difficulty: 'medium',
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an infinite number of each kind of coin.`,
    examples: [
      { input: 'coins = [1,5,10], amount = 12', output: '3', explanation: '12 = 10 + 1 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1' },
      { input: 'coins = [1], amount = 0', output: '0' },
    ],
    constraints: [
      '1 <= coins.length <= 12',
      '1 <= coins[i] <= 2^31 - 1',
      '0 <= amount <= 10^4',
    ],
    starter_code: {
      python: `def coinChange(coins, amount):
    # Write your solution here
    pass

import json, sys
data = sys.stdin.read().strip().split('\\n')
coins = json.loads(data[0])
amount = int(data[1])
print(coinChange(coins, amount))`,
      javascript: `function coinChange(coins, amount) {
    // Write your solution here
}

const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\\n');
const coins = JSON.parse(lines[0]);
const amount = parseInt(lines[1]);
console.log(coinChange(coins, amount));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
\t"strconv"
\t"strings"
)

func coinChange(coins []int, amount int) int {
\t// Write your solution here
\treturn -1
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Scan()
\tvar coins []int
\tjson.Unmarshal([]byte(scanner.Text()), &coins)
\tscanner.Scan()
\tamount, _ := strconv.Atoi(strings.TrimSpace(scanner.Text()))
\tfmt.Println(coinChange(coins, amount))
}`,
    },
    test_cases: [
      { input: '[1,5,10]\n12', expected_output: '3', is_hidden: false },
      { input: '[2]\n3', expected_output: '-1', is_hidden: false },
      { input: '[1]\n0', expected_output: '0', is_hidden: false },
      { input: '[1,2,5]\n11', expected_output: '3', is_hidden: true },
      { input: '[186,419,83,408]\n6249', expected_output: '20', is_hidden: true },
      { input: '[3,7,405,436]\n8839', expected_output: '25', is_hidden: true },
      { input: '[1]\n1', expected_output: '1', is_hidden: true },
    ],
  },

  // 11. Course Schedule (Medium)
  {
    title: 'Course Schedule',
    slug: 'course-schedule',
    difficulty: 'medium',
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you must take course \`bi\` first if you want to take course \`ai\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.`,
    examples: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true', explanation: 'Take course 0 then course 1.' },
      { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', explanation: 'There is a cycle.' },
    ],
    constraints: [
      '1 <= numCourses <= 2000',
      '0 <= prerequisites.length <= 5000',
      'prerequisites[i].length == 2',
      '0 <= ai, bi < numCourses',
      'All the pairs prerequisites[i] are unique.',
    ],
    starter_code: {
      python: `def canFinish(numCourses, prerequisites):
    # Write your solution here
    pass

import json, sys
data = sys.stdin.read().strip().split('\\n')
numCourses = int(data[0])
prerequisites = json.loads(data[1])
print("true" if canFinish(numCourses, prerequisites) else "false")`,
      javascript: `function canFinish(numCourses, prerequisites) {
    // Write your solution here
}

const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\\n');
const numCourses = parseInt(lines[0]);
const prerequisites = JSON.parse(lines[1]);
console.log(canFinish(numCourses, prerequisites) ? "true" : "false");`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
\t"strconv"
\t"strings"
)

func canFinish(numCourses int, prerequisites [][]int) bool {
\t// Write your solution here
\treturn false
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tnumCourses, _ := strconv.Atoi(strings.TrimSpace(scanner.Text()))
\tscanner.Scan()
\tvar prerequisites [][]int
\tjson.Unmarshal([]byte(scanner.Text()), &prerequisites)
\tif canFinish(numCourses, prerequisites) {
\t\tfmt.Println("true")
\t} else {
\t\tfmt.Println("false")
\t}
}`,
    },
    test_cases: [
      { input: '2\n[[1,0]]', expected_output: 'true', is_hidden: false },
      { input: '2\n[[1,0],[0,1]]', expected_output: 'false', is_hidden: false },
      { input: '3\n[[1,0],[2,1]]', expected_output: 'true', is_hidden: false },
      { input: '4\n[[1,0],[2,1],[3,2]]', expected_output: 'true', is_hidden: true },
      { input: '3\n[[0,1],[1,2],[2,0]]', expected_output: 'false', is_hidden: true },
      { input: '1\n[]', expected_output: 'true', is_hidden: true },
      { input: '5\n[[1,4],[2,4],[3,1],[3,2]]', expected_output: 'true', is_hidden: true },
    ],
  },

  // 12. Merge Intervals (Medium)
  {
    title: 'Merge Intervals',
    slug: 'merge-intervals',
    difficulty: 'medium',
    description: `Given an array of \`intervals\` where \`intervals[i] = [starti, endi]\`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.`,
    examples: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', explanation: 'Since intervals [1,3] and [2,6] overlap, merge them into [1,6].' },
      { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]', explanation: 'Intervals [1,4] and [4,5] are considered overlapping.' },
    ],
    constraints: [
      '1 <= intervals.length <= 10^4',
      'intervals[i].length == 2',
      '0 <= starti <= endi <= 10^4',
    ],
    starter_code: {
      python: `def merge(intervals):
    # Write your solution here
    pass

import json, sys
intervals = json.loads(sys.stdin.read().strip())
print(json.dumps(merge(intervals)))`,
      javascript: `function merge(intervals) {
    // Write your solution here
}

const intervals = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
console.log(JSON.stringify(merge(intervals)));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
)

func merge(intervals [][]int) [][]int {
\t// Write your solution here
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tvar intervals [][]int
\tjson.Unmarshal([]byte(scanner.Text()), &intervals)
\tresult := merge(intervals)
\tout, _ := json.Marshal(result)
\tfmt.Println(string(out))
}`,
    },
    test_cases: [
      { input: '[[1,3],[2,6],[8,10],[15,18]]', expected_output: '[[1,6],[8,10],[15,18]]', is_hidden: false },
      { input: '[[1,4],[4,5]]', expected_output: '[[1,5]]', is_hidden: false },
      { input: '[[1,4],[0,4]]', expected_output: '[[0,4]]', is_hidden: false },
      { input: '[[1,4],[2,3]]', expected_output: '[[1,4]]', is_hidden: true },
      { input: '[[1,4],[0,0]]', expected_output: '[[0,0],[1,4]]', is_hidden: true },
      { input: '[[1,3]]', expected_output: '[[1,3]]', is_hidden: true },
      { input: '[[1,10],[2,3],[4,5],[6,7],[8,9]]', expected_output: '[[1,10]]', is_hidden: true },
    ],
  },

  // 13. Trapping Rain Water (Hard)
  {
    title: 'Trapping Rain Water',
    slug: 'trapping-rain-water',
    difficulty: 'hard',
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: 'The elevation map can trap 6 units of rain water.' },
      { input: 'height = [4,2,0,3,2,5]', output: '9' },
    ],
    constraints: [
      'n == height.length',
      '1 <= n <= 2 * 10^4',
      '0 <= height[i] <= 10^5',
    ],
    starter_code: {
      python: `def trap(height):
    # Write your solution here
    pass

import json, sys
height = json.loads(sys.stdin.read().strip())
print(trap(height))`,
      javascript: `function trap(height) {
    // Write your solution here
}

const height = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
console.log(trap(height));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
)

func trap(height []int) int {
\t// Write your solution here
\treturn 0
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tvar height []int
\tjson.Unmarshal([]byte(scanner.Text()), &height)
\tfmt.Println(trap(height))
}`,
    },
    test_cases: [
      { input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expected_output: '6', is_hidden: false },
      { input: '[4,2,0,3,2,5]', expected_output: '9', is_hidden: false },
      { input: '[1,0,1]', expected_output: '1', is_hidden: false },
      { input: '[0,0,0]', expected_output: '0', is_hidden: true },
      { input: '[5,4,3,2,1]', expected_output: '0', is_hidden: true },
      { input: '[1,2,3,4,5]', expected_output: '0', is_hidden: true },
      { input: '[5,2,1,2,1,5]', expected_output: '14', is_hidden: true },
      { input: '[0,7,1,4,6]', expected_output: '7', is_hidden: true },
    ],
  },

  // 14. Median of Two Sorted Arrays (Hard)
  {
    title: 'Median of Two Sorted Arrays',
    slug: 'median-of-two-sorted-arrays',
    difficulty: 'hard',
    description: `Given two sorted arrays \`nums1\` and \`nums2\` of size \`m\` and \`n\` respectively, return **the median** of the two sorted arrays.

The overall run time complexity should be O(log(m+n)).

Output the median as a decimal number (e.g., \`2.0\` or \`2.5\`).`,
    examples: [
      { input: 'nums1 = [1,3], nums2 = [2]', output: '2.0', explanation: 'merged array = [1,2,3] and median is 2.' },
      { input: 'nums1 = [1,2], nums2 = [3,4]', output: '2.5', explanation: 'merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.' },
    ],
    constraints: [
      'nums1.length == m',
      'nums2.length == n',
      '0 <= m <= 1000',
      '0 <= n <= 1000',
      '1 <= m + n <= 2000',
      '-10^6 <= nums1[i], nums2[i] <= 10^6',
    ],
    starter_code: {
      python: `def findMedianSortedArrays(nums1, nums2):
    # Write your solution here
    pass

import json, sys
data = sys.stdin.read().strip().split('\\n')
nums1 = json.loads(data[0])
nums2 = json.loads(data[1])
result = findMedianSortedArrays(nums1, nums2)
if result == int(result):
    print(f"{int(result)}.0")
else:
    print(result)`,
      javascript: `function findMedianSortedArrays(nums1, nums2) {
    // Write your solution here
}

const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\\n');
const nums1 = JSON.parse(lines[0]);
const nums2 = JSON.parse(lines[1]);
const result = findMedianSortedArrays(nums1, nums2);
console.log(Number.isInteger(result) ? result + ".0" : result);`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
\t"math"
)

func findMedianSortedArrays(nums1, nums2 []int) float64 {
\t// Write your solution here
\treturn 0
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tvar nums1 []int
\tjson.Unmarshal([]byte(scanner.Text()), &nums1)
\tscanner.Scan()
\tvar nums2 []int
\tjson.Unmarshal([]byte(scanner.Text()), &nums2)
\tresult := findMedianSortedArrays(nums1, nums2)
\tif result == math.Trunc(result) {
\t\tfmt.Printf("%.1f\\n", result)
\t} else {
\t\tfmt.Println(result)
\t}
}`,
    },
    test_cases: [
      { input: '[1,3]\n[2]', expected_output: '2.0', is_hidden: false },
      { input: '[1,2]\n[3,4]', expected_output: '2.5', is_hidden: false },
      { input: '[0,0]\n[0,0]', expected_output: '0.0', is_hidden: false },
      { input: '[]\n[1]', expected_output: '1.0', is_hidden: true },
      { input: '[2]\n[]', expected_output: '2.0', is_hidden: true },
      { input: '[1,2,3,4,5]\n[6,7,8,9,10]', expected_output: '5.5', is_hidden: true },
      { input: '[1,3,5]\n[2,4,6]', expected_output: '3.5', is_hidden: true },
    ],
  },

  // 15. Serialize and Deserialize Binary Tree (Hard)
  {
    title: 'Serialize and Deserialize Binary Tree',
    slug: 'serialize-and-deserialize-binary-tree',
    difficulty: 'hard',
    description: `Design an algorithm to serialize and deserialize a binary tree. Serialization is the process of converting a tree to a string, and deserialization is the reverse.

The tree is given as a level-order array (with \`null\` for missing nodes). Your task is to:

1. Serialize the tree array to a string.
2. Deserialize the string back to the tree array.
3. Output the resulting tree array.

The output should match the input exactly (the deserialized tree should match the original).`,
    examples: [
      { input: '[1,2,3,null,null,4,5]', output: '[1,2,3,null,null,4,5]' },
      { input: '[]', output: '[]' },
      { input: '[1]', output: '[1]' },
    ],
    constraints: [
      'The number of nodes in the tree is in the range [0, 10^4].',
      '-1000 <= Node.val <= 1000',
    ],
    starter_code: {
      python: `def serialize(tree):
    # Convert tree array to string
    pass

def deserialize(data):
    # Convert string back to tree array
    pass

import json, sys
tree = json.loads(sys.stdin.read().strip())
serialized = serialize(tree)
deserialized = deserialize(serialized)
print(json.dumps(deserialized))`,
      javascript: `function serialize(tree) {
    // Convert tree array to string
}

function deserialize(data) {
    // Convert string back to tree array
}

const tree = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
const serialized = serialize(tree);
const deserialized = deserialize(serialized);
console.log(JSON.stringify(deserialized));`,
      go: `package main

import (
\t"encoding/json"
\t"fmt"
\t"bufio"
\t"os"
)

func serialize(tree []interface{}) string {
\t// Convert tree array to string
\treturn ""
}

func deserialize(data string) []interface{} {
\t// Convert string back to tree array
\treturn nil
}

func main() {
\tscanner := bufio.NewScanner(os.Stdin)
\tscanner.Buffer(make([]byte, 1024*1024), 1024*1024)
\tscanner.Scan()
\tvar tree []interface{}
\tjson.Unmarshal([]byte(scanner.Text()), &tree)
\tserialized := serialize(tree)
\tdeserialized := deserialize(serialized)
\tout, _ := json.Marshal(deserialized)
\tfmt.Println(string(out))
}`,
    },
    test_cases: [
      { input: '[1,2,3,null,null,4,5]', expected_output: '[1,2,3,null,null,4,5]', is_hidden: false },
      { input: '[]', expected_output: '[]', is_hidden: false },
      { input: '[1]', expected_output: '[1]', is_hidden: false },
      { input: '[1,2,3]', expected_output: '[1,2,3]', is_hidden: true },
      { input: '[1,null,2,null,3]', expected_output: '[1,null,2,null,3]', is_hidden: true },
      { input: '[5,4,7,3,null,2,null,-1,null,9]', expected_output: '[5,4,7,3,null,2,null,-1,null,9]', is_hidden: true },
    ],
  },
];

async function main() {
  console.log('Seeding database...');

  // Clear existing problems
  await prisma.submission.deleteMany();
  await prisma.participant.deleteMany();
  await prisma.room.deleteMany();
  await prisma.problem.deleteMany();

  for (const problem of problems) {
    await prisma.problem.create({
      data: {
        title: problem.title,
        slug: problem.slug,
        difficulty: problem.difficulty,
        description: problem.description,
        examples: problem.examples,
        constraints: problem.constraints,
        starter_code: problem.starter_code,
        test_cases: problem.test_cases,
      },
    });
    console.log(`  Seeded: ${problem.title}`);
  }

  const count = await prisma.problem.count();
  console.log(`\nSeed complete. ${count} problems in database.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
