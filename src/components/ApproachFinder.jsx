import { useState, useMemo } from 'react';
import {
  Search,
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  AlertTriangle,
  Cpu,
  Layers,
  Clock,
  RotateCcw,
} from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const INPUT_TYPES = [
  { id: 'string', label: 'String' },
  { id: 'array-unsorted', label: 'Array (Unsorted)' },
  { id: 'array-sorted', label: 'Array (Sorted / Rotated)' },
  { id: 'grid', label: '2D Grid / Matrix' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'tree', label: 'Tree / BST' },
  { id: 'graph', label: 'Graph' },
  { id: 'stream', label: 'Stream / Intervals' },
];

const APPROACH_RULES = [
  {
    id: 'longest-unique-substring',
    inputType: 'string',
    goal: 'Longest / Shortest Contiguous Substring (No Duplicates / K Distinct)',
    keywords: 'longest substring without duplicate repeating characters unique contiguous window',
    approach: 'Variable Sliding Window',
    dataStructures: ['int[128] (ASCII)', 'HashMap<Character, Integer>', 'HashSet<Character>'],
    time: 'O(N)',
    space: 'O(1) ASCII / O(min(N, Sigma))',
    why: '"Substring" means contiguous. Maintain a valid window [left..right] with two pointers. Track each character\'s last seen index; when a duplicate appears inside the window (lastSeen[c] >= left), jump left to lastSeen[c] + 1.',
    trap: 'Always use Math.max(left, lastSeen[c] + 1) so left never jumps backward past an already-excluded duplicate (e.g., "abba").',
    guideId: '21_DSA_Pattern_Recognition/03_Problem_to_DataStructure_and_Approach_Selector',
    guideTitle: 'How to Choose the Right Data Structure & Approach',
    code: `int[] lastSeen = new int[128];
Arrays.fill(lastSeen, -1);
int left = 0, maxLen = 0;

for (int right = 0; right < s.length(); right++) {
    char c = s.charAt(right);
    if (lastSeen[c] >= left) {
        left = lastSeen[c] + 1;
    }
    lastSeen[c] = right;
    maxLen = Math.max(maxLen, right - left + 1);
}
return maxLen;`,
  },
  {
    id: 'min-window-substring',
    inputType: 'string',
    goal: 'Minimum Window Containing All Target Characters',
    keywords: 'minimum window substring contains all characters t in s',
    approach: 'Variable Sliding Window + Frequency Counter',
    dataStructures: ['int[128] need', 'int[128] window'],
    time: 'O(|s| + |t|)',
    space: 'O(1)',
    why: 'Expand right until all required character counts are satisfied (formed == required), then shrink left as much as possible while keeping the window valid to minimize length.',
    trap: 'Compare Integer/int counts carefully and update bestLen BEFORE incrementing left.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `int[] need = new int[128], win = new int[128];
for (char c : t.toCharArray()) need[c]++;
int required = 0;
for (int x : need) if (x > 0) required++;

int left = 0, formed = 0, bestLen = Integer.MAX_VALUE, start = 0;
for (int right = 0; right < s.length(); right++) {
    char c = s.charAt(right);
    win[c]++;
    if (need[c] > 0 && win[c] == need[c]) formed++;
    while (formed == required) {
        if (right - left + 1 < bestLen) {
            bestLen = right - left + 1;
            start = left;
        }
        char d = s.charAt(left++);
        if (need[d] > 0 && win[d] == need[d]) formed--;
        win[d]--;
    }
}`,
  },
  {
    id: 'anagram-frequency',
    inputType: 'string',
    goal: 'Anagrams / Character Frequency Matching',
    keywords: 'valid anagram group anagrams permutation in string frequency count',
    approach: 'Frequency Array / Canonical Key HashMap',
    dataStructures: ['int[26]', 'HashMap<String, List<String>>'],
    time: 'O(N)',
    space: 'O(1) or O(N)',
    why: 'Two strings are anagrams iff they have identical character frequencies. Use int[26] for lowercase English letters instead of sorting in O(N log N).',
    trap: 'Do not sort every string if you only need frequency equality; int[26] avoids O(K log K) per string.',
    guideId: '21_DSA_Pattern_Recognition/01_Pattern_Recognition_Playbook_and_Mind_Map',
    guideTitle: 'Universal DSA Pattern Recognition & Mind Map',
    code: `int[] freq = new int[26];
for (int i = 0; i < s.length(); i++) {
    freq[s.charAt(i) - 'a']++;
    freq[t.charAt(i) - 'a']--;
}
for (int count : freq) {
    if (count != 0) return false;
}
return true;`,
  },
  {
    id: 'valid-brackets',
    inputType: 'string',
    goal: 'Matching Brackets / Nested Expression / Undo',
    keywords: 'valid parentheses brackets nested balanced expression stack',
    approach: 'LIFO Stack Matching',
    dataStructures: ['ArrayDeque<Character>'],
    time: 'O(N)',
    space: 'O(N)',
    why: 'The most recently opened bracket must close first (Last-In, First-Out). Push expected closing brackets or opening brackets onto ArrayDeque.',
    trap: 'Avoid legacy java.util.Stack (synchronized overhead). Always check stack.isEmpty() before popping and at the very end.',
    guideId: '21_DSA_Pattern_Recognition/03_Problem_to_DataStructure_and_Approach_Selector',
    guideTitle: 'How to Choose the Right Data Structure & Approach',
    code: `Deque<Character> stack = new ArrayDeque<>();
for (char c : s.toCharArray()) {
    if (c == '(') stack.push(')');
    else if (c == '{') stack.push('}');
    else if (c == '[') stack.push(']');
    else if (stack.isEmpty() || stack.pop() != c) return false;
}
return stack.isEmpty();`,
  },
  {
    id: 'trie-prefix',
    inputType: 'string',
    goal: 'Prefix Search / Autocomplete / Dictionary Lookup',
    keywords: 'trie prefix startsWith autocomplete word dictionary search',
    approach: 'Trie (Prefix Tree)',
    dataStructures: ['TrieNode (children[26] + isWord)'],
    time: 'O(L) per word',
    space: 'O(total characters)',
    why: 'Sharing common prefixes lets you insert and query startsWith(prefix) in O(L) time independent of how many words are stored.',
    trap: 'Use children[26] for lowercase English letters; use HashMap<Character, TrieNode> only for Unicode or sparse alphabets.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isWord;
}
void insert(TrieNode root, String word) {
    TrieNode cur = root;
    for (char c : word.toCharArray()) {
        int idx = c - 'a';
        if (cur.children[idx] == null) cur.children[idx] = new TrieNode();
        cur = cur.children[idx];
    }
    cur.isWord = true;
}`,
  },
  {
    id: 'string-dp-lcs',
    inputType: 'string',
    goal: 'Longest Common Subsequence / Edit Distance / Palindrome DP',
    keywords: 'longest common subsequence edit distance levenshtein palindromic subsequence',
    approach: '2D String Dynamic Programming',
    dataStructures: ['int[m + 1][n + 1]'],
    time: 'O(M * N)',
    space: 'O(M * N) or O(N)',
    why: '"Subsequence" allows skipping characters, so Sliding Window does not apply. Compare prefixes s1[0..i) and s2[0..j) in a 2D DP table.',
    trap: 'Subsequence != Substring. Never use Sliding Window for subsequence problems.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `int m = a.length(), n = b.length();
int[][] dp = new int[m + 1][n + 1];
for (int i = 1; i <= m; i++) {
    for (int j = 1; j <= n; j++) {
        if (a.charAt(i - 1) == b.charAt(j - 1)) {
            dp[i][j] = 1 + dp[i - 1][j - 1];
        } else {
            dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
}
return dp[m][n];`,
  },
  {
    id: 'subarray-sum-negatives',
    inputType: 'array-unsorted',
    goal: 'Contiguous Subarray Sum = K (Negatives Allowed)',
    keywords: 'subarray sum equals k negative numbers count contiguous prefix sum',
    approach: 'Prefix Sum + Complement HashMap',
    dataStructures: ['HashMap<Integer, Integer>'],
    time: 'O(N)',
    space: 'O(N)',
    why: 'Negative numbers break Sliding Window monotonicity (expanding can decrease sum). Store prefixSum -> frequency; if prefixSum - k appeared before, add its count.',
    trap: 'Always initialize map.put(0, 1) before the loop so subarrays starting at index 0 are counted.',
    guideId: '21_DSA_Pattern_Recognition/03_Problem_to_DataStructure_and_Approach_Selector',
    guideTitle: 'How to Choose the Right Data Structure & Approach',
    code: `Map<Integer, Integer> prefixCount = new HashMap<>();
prefixCount.put(0, 1);
int sum = 0, ans = 0;

for (int x : nums) {
    sum += x;
    ans += prefixCount.getOrDefault(sum - k, 0);
    prefixCount.put(sum, prefixCount.getOrDefault(sum, 0) + 1);
}
return ans;`,
  },
  {
    id: 'two-sum-duplicates',
    inputType: 'array-unsorted',
    goal: 'Pair Sum / Check Duplicates / Frequency Grouping',
    keywords: 'two sum contains duplicate complement lookup hashset hashmap frequency',
    approach: 'Complement Lookup / Frequency Map',
    dataStructures: ['HashMap<Integer, Integer>', 'HashSet<Integer>'],
    time: 'O(N)',
    space: 'O(N)',
    why: 'Instead of an O(N^2) inner scan to check if (target - nums[i]) exists, store seen elements in a HashMap for O(1) average lookup.',
    trap: 'Check map.containsKey(target - nums[i]) BEFORE inserting nums[i] so you do not pair an element with itself.',
    guideId: '21_DSA_Pattern_Recognition/03_Problem_to_DataStructure_and_Approach_Selector',
    guideTitle: 'How to Choose the Right Data Structure & Approach',
    code: `Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (seen.containsKey(need)) {
        return new int[]{seen.get(need), i};
    }
    seen.put(nums[i], i);
}
return new int[]{};`,
  },
  {
    id: 'next-greater-monotonic-stack',
    inputType: 'array-unsorted',
    goal: 'Next Greater / Smaller Element or Histogram Area',
    keywords: 'next greater element daily temperatures warmer days largest rectangle histogram monotonic stack',
    approach: 'Monotonic Decreasing Stack (Store Indices)',
    dataStructures: ['ArrayDeque<Integer>'],
    time: 'O(N)',
    space: 'O(N)',
    why: 'Keep a stack of indices whose values are monotonically decreasing. When a larger element arrives, pop smaller indices and resolve their answers immediately.',
    trap: 'Store INDICES, not values, so you can compute distances (i - idx) or rectangle widths.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `int[] ans = new int[nums.length];
Deque<Integer> stack = new ArrayDeque<>();
for (int i = 0; i < nums.length; i++) {
    while (!stack.isEmpty() && nums[i] > nums[stack.peek()]) {
        int idx = stack.pop();
        ans[idx] = i - idx;
    }
    stack.push(i);
}
return ans;`,
  },
  {
    id: 'sliding-window-max-deque',
    inputType: 'array-unsorted',
    goal: 'Sliding Window Maximum / Minimum of Size K',
    keywords: 'sliding window maximum minimum deque fixed size k',
    approach: 'Monotonic Decreasing Deque',
    dataStructures: ['ArrayDeque<Integer>'],
    time: 'O(N)',
    space: 'O(K)',
    why: 'A PriorityQueue takes O(N log K), whereas a Monotonic Deque drops out-of-window indices from the front and smaller elements from the back in O(1) amortized.',
    trap: 'Remove front index when deque.peekFirst() <= i - k.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `Deque<Integer> dq = new ArrayDeque<>();
int[] res = new int[nums.length - k + 1];
for (int i = 0; i < nums.length; i++) {
    if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
    while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
    dq.offerLast(i);
    if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
}
return res;`,
  },
  {
    id: 'top-k-heap',
    inputType: 'array-unsorted',
    goal: 'Top-K Frequent / K-th Largest or Smallest',
    keywords: 'top k frequent kth largest smallest closest points heap priorityqueue',
    approach: 'Min-Heap of Size K (or Bucket Sort)',
    dataStructures: ['PriorityQueue<T>', 'HashMap<Integer, Integer>'],
    time: 'O(N log K)',
    space: 'O(K) or O(N)',
    why: 'For K largest, keep a Min-Heap of size K. Whenever size exceeds K, poll() evicts the smallest element so only the top K survive.',
    trap: 'Opposite heap rule: use a MIN-heap for K LARGEST, and a MAX-heap for K SMALLEST.',
    guideId: '21_DSA_Pattern_Recognition/03_Problem_to_DataStructure_and_Approach_Selector',
    guideTitle: 'How to Choose the Right Data Structure & Approach',
    code: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();
for (int x : nums) {
    minHeap.offer(x);
    if (minHeap.size() > k) minHeap.poll();
}
return minHeap.peek();`,
  },
  {
    id: 'dp-knapsack-coin-change',
    inputType: 'array-unsorted',
    goal: 'Minimum Cost / Count Ways / Subset Sum / Coin Change',
    keywords: 'coin change house robber climbing stairs knapsack count ways minimum cost dp',
    approach: '1D / 2D Dynamic Programming (Tabulation)',
    dataStructures: ['int[] dp', 'int[][] dp'],
    time: 'O(N * Target)',
    space: 'O(Target)',
    why: 'Greedy fails when local choices do not guarantee global optimum (e.g. coins [1,3,4] for 6). DP caches overlapping subproblems.',
    trap: 'Initialize dp with amount + 1 (not Integer.MAX_VALUE) to avoid integer overflow on + 1.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `int[] dp = new int[amount + 1];
Arrays.fill(dp, amount + 1);
dp[0] = 0;
for (int x = 1; x <= amount; x++) {
    for (int coin : coins) {
        if (coin <= x) dp[x] = Math.min(dp[x], dp[x - coin] + 1);
    }
}
return dp[amount] > amount ? -1 : dp[amount];`,
  },
  {
    id: 'backtracking-subsets',
    inputType: 'array-unsorted',
    goal: 'Generate All Subsets / Permutations / Combinations',
    keywords: 'all subsets permutations combinations n queens backtracking',
    approach: 'Backtracking (Choose -> Explore -> Unchoose)',
    dataStructures: ['List<Integer> path', 'boolean[] used'],
    time: 'O(N * 2^N) or O(N * N!)',
    space: 'O(N) recursion stack',
    why: 'When the problem asks for ALL valid configurations (and N <= 20), explore the decision tree recursively and undo each choice on return.',
    trap: 'Always copy the path (new ArrayList<>(path)) when adding to results, otherwise all entries reference the same mutated list.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> res) {
    res.add(new ArrayList<>(path));
    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);
        backtrack(i + 1, nums, path, res);
        path.remove(path.size() - 1);
    }
}`,
  },
  {
    id: 'binary-search-sorted',
    inputType: 'array-sorted',
    goal: 'Search Target / First-Last Position / Rotated Sorted Array',
    keywords: 'binary search sorted rotated array lower bound upper bound log n',
    approach: 'Binary Search (Index Space)',
    dataStructures: ['int lo, mid, hi'],
    time: 'O(log N)',
    space: 'O(1)',
    why: 'Sorted or rotated-sorted order lets you discard half of the search space each step by checking which half is sorted.',
    trap: 'Use lo + (hi - lo) / 2 to avoid integer overflow.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `int lo = 0, hi = nums.length - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
return -1;`,
  },
  {
    id: 'binary-search-answer',
    inputType: 'array-sorted',
    goal: 'Minimum Speed / Capacity / Days (Monotonic Feasibility)',
    keywords: 'koko eating bananas ship packages minimum speed capacity days binary search on answer',
    approach: 'Binary Search on Answer Space',
    dataStructures: ['lo..hi answer bounds + O(N) canFinish(mid)'],
    time: 'O(N log M)',
    space: 'O(1)',
    why: 'Whenever you need the minimum or maximum feasible value and canFinish(x) flips monotonically from false to true, binary search the answer range [1..max].',
    trap: 'Verify monotonicity of canFinish(mid) before coding.',
    guideId: '21_DSA_Pattern_Recognition/01_Pattern_Recognition_Playbook_and_Mind_Map',
    guideTitle: 'Universal DSA Pattern Recognition & Mind Map',
    code: `int lo = 1, hi = maxVal, ans = hi;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (canFinish(piles, mid, h)) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
return ans;`,
  },
  {
    id: 'two-pointers-sorted',
    inputType: 'array-sorted',
    goal: 'Pair / Triplet Sum on Sorted Array',
    keywords: 'two sum ii 3sum container with most water sorted two pointers',
    approach: 'Converging Two Pointers',
    dataStructures: ['int left = 0, right = n - 1'],
    time: 'O(N) / O(N^2)',
    space: 'O(1)',
    why: 'Sorted order tells you which pointer to move: if sum < target, move left++; if sum > target, move right--.',
    trap: 'For 3Sum, sort first and skip duplicate values for i, left, and right.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `int left = 0, right = nums.length - 1;
while (left < right) {
    int sum = nums[left] + nums[right];
    if (sum == target) return new int[]{left, right};
    if (sum < target) left++;
    else right--;
}`,
  },
  {
    id: 'grid-islands-bfs-dfs',
    inputType: 'grid',
    goal: 'Number of Islands / Connected Regions / Shortest Grid Path',
    keywords: 'number of islands flood fill rotting oranges shortest path binary matrix 2d grid bfs dfs',
    approach: 'Grid DFS (Regions) or Multi-Source BFS (Shortest Distance)',
    dataStructures: ['ArrayDeque<int[]>', 'int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}}'],
    time: 'O(R * C)',
    space: 'O(R * C)',
    why: 'Use DFS to count/mark connected components, and use BFS Queue when you need minimum steps/minutes to reach targets.',
    trap: 'Mark cells visited WHEN ENQUEUEING in BFS, never when polling, to prevent duplicate queue entries.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `Queue<int[]> q = new ArrayDeque<>();
// enqueue initial cells and mark visited immediately
int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
int steps = 0;
while (!q.isEmpty()) {
    int size = q.size();
    while (size-- > 0) {
        int[] cur = q.poll();
        for (int[] d : dirs) {
            int nr = cur[0] + d[0], nc = cur[1] + d[1];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                grid[nr][nc] = 0;
                q.offer(new int[]{nr, nc});
            }
        }
    }
    steps++;
}`,
  },
  {
    id: 'linked-list-fast-slow',
    inputType: 'linked-list',
    goal: 'Cycle Detection / Middle Node / Palindrome List',
    keywords: 'linked list cycle middle node fast slow pointers floyd tortoise hare',
    approach: 'Fast & Slow Pointers (Floyd\'s Algorithm)',
    dataStructures: ['ListNode slow, fast'],
    time: 'O(N)',
    space: 'O(1)',
    why: 'Moving fast by 2 steps and slow by 1 step finds the middle in one pass or guarantees they collide if a cycle exists.',
    trap: 'Check while (fast != null && fast.next != null) to avoid NullPointerException.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
}
return false;`,
  },
  {
    id: 'linked-list-lru',
    inputType: 'linked-list',
    goal: 'LRU Cache (O(1) Get & Put with Eviction)',
    keywords: 'lru cache linkedhashmap doubly linked list o(1)',
    approach: 'HashMap + Doubly Linked List (or LinkedHashMap)',
    dataStructures: ['HashMap<Integer, Node> + DoublyLinkedList', 'LinkedHashMap'],
    time: 'O(1) get & put',
    space: 'O(capacity)',
    why: 'HashMap gives O(1) key lookup; Doubly Linked List gives O(1) move-to-front and tail eviction.',
    trap: 'Use sentinel head and tail dummy nodes so you never write null-check branches during removal.',
    guideId: '05_Collections/04_Map_HashMap_TreeMap_LRU',
    guideTitle: 'Map, HashMap & LRU Cache',
    code: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;
    LRUCache(int cap) { super(cap, 0.75f, true); this.cap = cap; }
    public int get(int key) { return super.getOrDefault(key, -1); }
    protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
        return size() > cap;
    }
}`,
  },
  {
    id: 'tree-bfs-dfs',
    inputType: 'tree',
    goal: 'Level Order / Height / LCA / Validate BST',
    keywords: 'binary tree level order bfs dfs lca lowest common ancestor validate bst inorder',
    approach: 'Level-Order BFS Queue / Postorder DFS / Inorder BST',
    dataStructures: ['ArrayDeque<TreeNode>', 'Recursion Stack'],
    time: 'O(N)',
    space: 'O(H) or O(W)',
    why: 'Use BFS Queue for level-by-level questions, Postorder DFS (left + right -> root) for height/diameter/LCA, and Inorder DFS for BST sorted order.',
    trap: 'Validate BST requires passing (min, max) bounds down, not just checking left.val < root.val!',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `boolean isValidBST(TreeNode root, long min, long max) {
    if (root == null) return true;
    if (root.val <= min || root.val >= max) return false;
    return isValidBST(root.left, min, root.val)
        && isValidBST(root.right, root.val, max);
}`,
  },
  {
    id: 'graph-topo-sort',
    inputType: 'graph',
    goal: 'Dependency Order / Course Schedule / Directed Cycle',
    keywords: 'course schedule prerequisites topological sort kahn indegree directed cycle',
    approach: 'Kahn\'s Topological Sort (BFS)',
    dataStructures: ['List<Integer>[] adj', 'int[] indegree', 'ArrayDeque<Integer>'],
    time: 'O(V + E)',
    space: 'O(V + E)',
    why: 'Nodes with indegree 0 have no remaining prerequisites. Repeatedly pop them and decrement neighbors\' indegree.',
    trap: 'If processedCount < V when the queue empties, a cycle exists.',
    guideId: '21_DSA_Pattern_Recognition/03_Problem_to_DataStructure_and_Approach_Selector',
    guideTitle: 'How to Choose the Right Data Structure & Approach',
    code: `Queue<Integer> q = new ArrayDeque<>();
for (int i = 0; i < n; i++) if (indegree[i] == 0) q.offer(i);
int seen = 0;
while (!q.isEmpty()) {
    int u = q.poll();
    seen++;
    for (int v : adj[u]) {
        if (--indegree[v] == 0) q.offer(v);
    }
}
return seen == n;`,
  },
  {
    id: 'graph-dijkstra',
    inputType: 'graph',
    goal: 'Shortest Path in Weighted Graph (Non-Negative Weights)',
    keywords: 'dijkstra shortest path weighted graph network delay time min heap',
    approach: 'Dijkstra\'s Algorithm',
    dataStructures: ['List<int[]>[] adj', 'PriorityQueue<int[]> (Min-Heap)', 'int[] dist'],
    time: 'O((V + E) log V)',
    space: 'O(V + E)',
    why: 'Greedily settles the closest unvisited vertex using a Min-Heap ordered by distance.',
    trap: 'Skip stale heap entries with if (d > dist[u]) continue; and never use Dijkstra with negative edge weights.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
pq.offer(new int[]{0, src});
dist[src] = 0;
while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    int d = cur[0], u = cur[1];
    if (d > dist[u]) continue;
    for (int[] e : adj[u]) {
        if (d + e[1] < dist[e[0]]) {
            dist[e[0]] = d + e[1];
            pq.offer(new int[]{dist[e[0]], e[0]});
        }
    }
}`,
  },
  {
    id: 'graph-union-find',
    inputType: 'graph',
    goal: 'Dynamic Connectivity / Cycle in Undirected Graph',
    keywords: 'union find dsu connected components redundant connection undirected cycle',
    approach: 'Disjoint Set Union (Path Compression + Rank)',
    dataStructures: ['int[] parent', 'int[] rank'],
    time: 'O(alpha(N)) approx O(1)',
    space: 'O(N)',
    why: 'Merges components in near-constant time and detects cycles immediately if find(u) == find(v) before union.',
    trap: 'Combine BOTH path compression in find() and union by rank/size.',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `int find(int x) {
    return parent[x] == x ? x : (parent[x] = find(parent[x]));
}
boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    if (rank[ra] < rank[rb]) parent[ra] = rb;
    else if (rank[ra] > rank[rb]) parent[rb] = ra;
    else { parent[rb] = ra; rank[ra]++; }
    return true;
}`,
  },
  {
    id: 'stream-median-intervals',
    inputType: 'stream',
    goal: 'Running Median from Data Stream / Merge Intervals',
    keywords: 'median data stream two heaps merge intervals meeting rooms priorityqueue',
    approach: 'Two Heaps (Max-Heap + Min-Heap) / Sort by Start',
    dataStructures: ['PriorityQueue (Max-Heap left)', 'PriorityQueue (Min-Heap right)'],
    time: 'O(log N) insert / O(1) median',
    space: 'O(N)',
    why: 'Keep the smaller half in a Max-Heap and the larger half in a Min-Heap balanced within size 1 so the median is always at the heap tops.',
    trap: 'Use Collections.reverseOrder() for Max-Heap and rebalance after every addNum().',
    guideId: '21_DSA_Pattern_Recognition/02_22_Core_Patterns_and_Java_Templates',
    guideTitle: 'All 22 Core DSA Patterns: Triggers, Templates & Edge Cases',
    code: `PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
PriorityQueue<Integer> high = new PriorityQueue<>();
void addNum(int num) {
    low.offer(num);
    high.offer(low.poll());
    if (high.size() > low.size()) low.offer(high.poll());
}
double findMedian() {
    return low.size() > high.size() ? low.peek() : (low.peek() + high.peek()) / 2.0;
}`,
  },
];

const QUICK_CLUES = [
  { label: 'Longest Unique Substring', query: 'longest substring without duplicate' },
  { label: 'Subarray Sum = K (Negatives)', query: 'subarray sum equals k negative' },
  { label: 'Next Greater Element', query: 'next greater element daily temperatures' },
  { label: 'Top-K Frequent', query: 'top k frequent' },
  { label: 'Course Schedule', query: 'course schedule prerequisites' },
  { label: 'Koko Bananas (Min Speed)', query: 'koko eating bananas' },
];

export default function ApproachFinder({ onSelectGuide }) {
  const [clueQuery, setClueQuery] = useState('');
  const [selectedInput, setSelectedInput] = useState('string');
  const [selectedRuleId, setSelectedRuleId] = useState('longest-unique-substring');
  const [copied, setCopied] = useState(false);

  const filteredRules = useMemo(() => {
    const q = clueQuery.trim().toLowerCase();
    if (q) {
      const tokens = q.split(/\s+/).filter(Boolean);
      const scored = APPROACH_RULES.map((rule) => {
        const hay = `${rule.goal} ${rule.approach} ${rule.keywords} ${rule.dataStructures.join(' ')}`.toLowerCase();
        const hits = tokens.filter((t) => hay.includes(t)).length;
        return { rule, hits };
      })
        .filter((item) => item.hits > 0)
        .sort((a, b) => b.hits - a.hits);
      if (scored.length > 0) return scored.map((s) => s.rule);
    }
    return APPROACH_RULES.filter((r) => r.inputType === selectedInput);
  }, [clueQuery, selectedInput]);

  const activeRule = useMemo(() => {
    const found = filteredRules.find((r) => r.id === selectedRuleId);
    return found || filteredRules[0] || APPROACH_RULES[0];
  }, [filteredRules, selectedRuleId]);

  const handleSelectInput = (inputId) => {
    setClueQuery('');
    setSelectedInput(inputId);
    const first = APPROACH_RULES.find((r) => r.inputType === inputId);
    if (first) setSelectedRuleId(first.id);
  };

  const handleQuickClue = (query) => {
    setClueQuery(query);
    const tokens = query.toLowerCase().split(/\s+/);
    const best = APPROACH_RULES.map((rule) => {
      const hay = `${rule.goal} ${rule.approach} ${rule.keywords}`.toLowerCase();
      return { rule, hits: tokens.filter((t) => hay.includes(t)).length };
    }).sort((a, b) => b.hits - a.hits)[0];
    if (best && best.hits > 0) {
      setSelectedInput(best.rule.inputType);
      setSelectedRuleId(best.rule.id);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeRule.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b-2 border-dashed border-[var(--ink-border)]/35 pb-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[var(--subtle-foreground)]">
          <span>INTERACTIVE TOOL</span>
          <span>/</span>
          <span className="font-semibold text-[var(--foreground)]">Problem-to-Approach Selector</span>
        </div>
        <h1 className="font-serif-editorial mt-2 text-[28px] font-bold tracking-[-0.02em] text-[var(--foreground)] sm:text-[32px]">
          Data Structure &amp; Approach Finder
        </h1>
        <p className="mt-1.5 max-w-2xl text-[14px] text-[var(--muted-foreground)]">
          Describe the problem clue or pick your input data structure and goal. Get the exact Java data structure, algorithm, complexity, trap to avoid, and starter template.
        </p>
      </div>

      {/* Natural Clue Search + Quick Presets */}
      <Card className="p-4 sm:p-5 space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={15}
              strokeWidth={1.5}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--subtle-foreground)]"
            />
            <input
              type="text"
              value={clueQuery}
              onChange={(e) => setClueQuery(e.target.value)}
              placeholder='Type problem clue (e.g. "longest substring without duplicate", "subarray sum k", "top k")...'
              className="h-10 w-full sketch-radius-sm border-2 border-[var(--ink-border)] bg-[var(--background)] pl-9 pr-3 text-[13px] text-[var(--foreground)] placeholder:text-[var(--subtle-foreground)] focus:bg-[var(--card)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            />
          </div>
          {clueQuery && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setClueQuery('')}
              className="shrink-0"
            >
              <RotateCcw size={14} strokeWidth={1.5} />
              Clear
            </Button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-mono uppercase tracking-wider text-[var(--subtle-foreground)]">
            Try:
          </span>
          {QUICK_CLUES.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => handleQuickClue(c.query)}
              className="sketch-radius-sm border-[1.5px] border-[var(--ink-border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11.5px] text-[var(--foreground)] shadow-[2px_2px_0px_0px_var(--ink-shadow)] transition-all hover:bg-[var(--accent-soft)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
            >
              {c.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Step 1 & Step 2 Selectors */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Step 1: Input DS */}
        <Card className="p-4 lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-mono uppercase tracking-wider text-[var(--accent)]">
              1. Input Data Structure
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {INPUT_TYPES.map((t) => {
              const active = !clueQuery && selectedInput === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectInput(t.id)}
                  className={`flex items-center justify-between sketch-radius-sm border-2 px-3 py-2 text-left text-[13px] transition-all cursor-pointer ${
                    active
                      ? 'border-[var(--ink-border)] bg-[var(--accent-soft)] font-semibold text-[var(--foreground)] shadow-[2px_2px_0px_0px_var(--ink-shadow)]'
                      : 'border-[var(--ink-border)]/40 bg-[var(--background)] text-[var(--muted-foreground)] hover:border-[var(--ink-border)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
                  }`}
                >
                  <span>{t.label}</span>
                  <span className="font-mono text-[11px] text-[var(--subtle-foreground)]">
                    {APPROACH_RULES.filter((r) => r.inputType === t.id).length}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Step 2: What To Do / Goal */}
        <Card className="p-4 lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-mono uppercase tracking-wider text-[var(--accent)]">
              2. What To Do (Problem Goal)
            </span>
            <span className="font-mono text-[11px] text-[var(--subtle-foreground)]">
              {filteredRules.length} {filteredRules.length === 1 ? 'match' : 'matches'}
            </span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {filteredRules.map((r) => {
              const isSelected = activeRule.id === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRuleId(r.id)}
                  className={`sketch-radius-sm border-2 p-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[var(--ink-border)] bg-[var(--accent-soft)] shadow-[3px_3px_0px_0px_var(--ink-shadow)]'
                      : 'border-[var(--ink-border)]/40 bg-[var(--background)] hover:border-[var(--ink-border)] hover:bg-[var(--muted)]'
                  }`}
                >
                  <div className="text-[13px] font-medium text-[var(--foreground)]">
                    {r.goal}
                  </div>
                  <div className="mt-1 text-[11px] font-mono text-[var(--accent)]">
                    {r.approach}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Step 3: Result / Recommendation */}
      <Card className="overflow-hidden border-[var(--accent)]/40">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--muted)]/50 px-5 py-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
              <Sparkles size={13} strokeWidth={1.75} />
              Recommended Solution Blueprint
            </div>
            <h2 className="mt-1 text-[20px] font-medium text-[var(--foreground)]">
              {activeRule.approach}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              <Clock size={12} className="mr-1" />
              Time: {activeRule.time}
            </Badge>
            <Badge variant="outline">
              Space: {activeRule.space}
            </Badge>
          </div>
        </div>

        <div className="space-y-5 p-5">
          {/* Best Data Structures */}
          <div>
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--subtle-foreground)]">
              <Layers size={14} strokeWidth={1.5} />
              Best Java Data Structure(s)
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {activeRule.dataStructures.map((ds) => (
                <span
                  key={ds}
                  className="rounded-[6px] border border-[var(--border)] bg-[var(--muted)] px-2.5 py-1 font-mono text-[12px] text-[var(--foreground)]"
                >
                  {ds}
                </span>
              ))}
            </div>
          </div>

          {/* Why & Trap */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--background)] p-4">
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--foreground)]">
                <Cpu size={14} strokeWidth={1.5} className="text-[var(--accent)]" />
                Why This Works
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                {activeRule.why}
              </p>
            </div>
            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--background)] p-4">
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--foreground)]">
                <AlertTriangle size={14} strokeWidth={1.5} className="text-[var(--accent)]" />
                Trap to Avoid
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                {activeRule.trap}
              </p>
            </div>
          </div>

          {/* Starter Code Block (#000000 matching MarkdownReader) */}
          <div className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[#000000]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[12px]">
              <span className="font-mono text-zinc-400">java · starter template</span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-zinc-100">
              <code>{activeRule.code}</code>
            </pre>
          </div>

          {/* Deep Dive Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
            <div className="text-[13px] text-[var(--muted-foreground)]">
              Want the full dry run, mind map, and practice test?
            </div>
            <Button
              size="sm"
              onClick={() => onSelectGuide(activeRule.guideId)}
            >
              Open "{activeRule.guideTitle}"
              <ArrowRight size={14} strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
