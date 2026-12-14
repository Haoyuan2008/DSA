// DSA1 lesson review content — edit THIS file to add or change review notes.
// Each lesson: points (what to remember) and mistakes (traps to avoid).
window.LESSON_CONTENT = {
  "L01": {
    "points": [
      "An **algorithm** is a method: steps anyone can follow exactly, that always finish, and that are correct for every valid input. It is **not code** — code is one way to write it down.",
      "A **data structure** is a way of organising data so we can use it efficiently. Same books, different arrangement, very different work.",
      "Guessing 1–1,000,000: 1,000,000 guesses one at a time, or about 20 by halving the range. Same game, ~50,000× less work.",
      "The two depend on each other: halving works because data is ordered; ordering is worth the work because it lets you halve."
    ],
    "mistakes": [
      "Thinking an algorithm must be written in a programming language.",
      "\"My example works\" does not mean correct for every valid input."
    ]
  },
  "L02": {
    "points": [
      "Five runtimes, slowest to fastest growth: `O(1)` < `O(log n)` < `O(n)` < `O(n log n)` < `O(n²)`.",
      "Simplify a count: drop constant factors, keep the fastest-growing term. `3n + 10` → `O(n)`, `n² + n` → `O(n²)`.",
      "Sequential loops **add**; nested loops **multiply**. Count the **turns**, not the loops on the page.",
      "Time and space are separate questions. `total` is `O(n)` time, `O(1)` space; `double_all` is `O(n)` time, `O(n)` space.",
      "No case named → **worst case** (a promise the code is never slower)."
    ],
    "mistakes": [
      "Reading `O(n)` as \"n seconds\" — Big-O has no unit.",
      "Thinking `O(2n)` differs from `O(n)`.",
      "Counting loops on the page instead of turns."
    ]
  },
  "L03": {
    "points": [
      "`items[i]` is `O(1)`: one address calculation, no search.",
      "The **end** is cheap (`append` / `pop()` `O(1)`); the **front** is expensive (`insert(0,x)` / `pop(0)` `O(n)`).",
      "`in` / `.index()` / `.count()` / `.remove()` search, so `O(n)`. A slice `items[a:b]` is `O(b-a)`.",
      "`b = a` is a second name, not a copy. `a[:]` copies.",
      "In place vs a new list: decide, and say which."
    ],
    "mistakes": [
      "`numbers = numbers.append(x)` stores `None`.",
      "Removing items while looping over the list skips items.",
      "`insert(0, x)` in a loop turns `O(n)` into `O(n²)`.",
      "Confusing `len(items)` with the last position (`len-1` or `-1`)."
    ]
  },
  "L04": {
    "points": [
      "A string is **immutable**: `word[0] = \"x\"` is a `TypeError`. `+` builds a new string.",
      "String methods give back a new value and change nothing; `append` is the opposite (changes the list, gives back `None`).",
      "Never build a string with `+` in a loop: `O(n²)`. Collect the pieces in a list, then `\"\".join(...)` once: `O(n)`.",
      "`split()` cuts a string into a list of words; `join` puts them back. `find` returns `-1` when not found — compare with `!= -1`.",
      "`text[i]` and `len(text)` are `O(1)`; anything reading the whole string is `O(n)`."
    ],
    "mistakes": [
      "Losing the result of a string method: `text.upper()` alone.",
      "`if text.find(\"x\"):` — `0` counts as false, `-1` as true.",
      "`text = text[1:]` in a loop → `O(n²)`."
    ]
  },
  "L05": {
    "points": [
      "**Selection sort**: find the smallest in the unsorted part, swap it into the next position. At most `n-1` swaps.",
      "**Bubble sort**: compare neighbours, swap if the left is bigger. After one pass the largest value is in place.",
      "Both make `n(n-1)/2` comparisons: `O(n²)`.",
      "Bubble with an **early exit** is `O(n)` best case on a sorted list. Selection sort has no early exit.",
      "`return` gives a value back; `print` only shows it. An in-place sort gives back `None`."
    ],
    "mistakes": [
      "A two-line swap loses a value. Use `a[i], a[j] = a[j], a[i]`.",
      "`numbers = bubble_sort(numbers)` stores `None`.",
      "`swapped` set once before the loop instead of at the start of every pass.",
      "Inner bound should be `range(n-1-i)`, not `range(n-1)`."
    ]
  },
  "L06": {
    "points": [
      "**Insertion sort**: take the key, slide it left past bigger items, place it at `j + 1`. It **shifts**, it does not swap.",
      "Best case `O(n)` on sorted data, worst case `O(n²)` on reversed data.",
      "**Stable** = equal items keep their order. Insertion and bubble sort are stable; selection sort is not.",
      "`sorted()` returns a new list, `O(n log n)`, stable. `.sort()` sorts in place and returns `None`.",
      "`min()` / `max()` give back a **value**, not a position."
    ],
    "mistakes": [
      "Not saving the key before the first shift.",
      "Putting the key back at `j` instead of `j + 1`.",
      "Dropping the `j >= 0` guard → `IndexError`.",
      "Using `>=` instead of `>` (loses stability)."
    ]
  },
  "L07": {
    "points": [
      "**Linear search**: `return i` sits inside the loop (early exit); `return -1` sits after the loop. `O(n)`.",
      "`-1` means \"not found\"; `0` is a real position. Test `if position != -1:` before using it.",
      "**Binary search**: check the middle, throw away half. `O(log n)`. The list **must be sorted**.",
      "Loop rules: `while low <= high`; `low = mid + 1` / `high = mid - 1`; something changes every turn.",
      "Sort once, search many: one search → scan; many searches → sort first."
    ],
    "mistakes": [
      "`return -1` inside the loop (gives up after position 0).",
      "`items[-1]` is the last item — no error.",
      "`while low < high` skips the last item.",
      "`low = mid` (not `mid + 1`) → infinite loop."
    ]
  },
  "L08": {
    "points": [
      "**Two pointers** = two indexes moved by a rule inside one loop.",
      "From both ends: `while left < right`, for palindromes, reversing in place, and a pair in a sorted list.",
      "Slow & fast: `fast` reads every value, `slow` marks where the next kept value goes. Returns the **new length**.",
      "Two pointers is `O(n)`: every turn moves a pointer, each moves one way only.",
      "A pair in a sorted list is `O(n)`; on an unsorted list, sort first → `O(n log n)`."
    ],
    "mistakes": [
      "A branch that moves nothing → infinite loop.",
      "`while left <= right` compares the same item with itself.",
      "Comparing indexes (`left != right`) instead of values (`word[left] != word[right]`).",
      "Sorting inside the loop."
    ]
  },
  "L10": {
    "points": [
      "**LIFO**: last in, first out. Add and remove at one end only — the **top**.",
      "Five operations, all `O(1)`: push=`append`, pop=`pop()`, peek=`[-1]`, is_empty=`len==0`, size=`len`.",
      "The top is the **end** of the list. `insert(0,x)` / `pop(0)` would be `O(n)`.",
      "Popping an empty stack raises `IndexError` (correct). Check `len > 0` first.",
      "Bracket matching fails three ways: closer vs wrong top, closer on empty stack, leftover opener at the end.",
      "The call stack holds one frame per unfinished call. A traceback is the call stack — read it **bottom-up**."
    ],
    "mistakes": [
      "Forgetting the end-of-text check (leftover `(`).",
      "`pop` vs `peek` — `pop` takes the item away.",
      "Using `insert(0,x)` / `pop(0)` for a stack."
    ]
  },
  "L11": {
    "points": [
      "**FIFO**: first in, first out. Add at the back, remove from the front. It **keeps** the order (fairness).",
      "A list is a slow queue: `pop(0)` is `O(n)`, so serving `n` people is `O(n²)`.",
      "`deque` is `O(1)` at **both** ends: `append` + `popleft()`. Nothing shifts.",
      "A `deque` gives up `O(1)` indexing: the middle is `O(n)`.",
      "Load it with `from collections import deque`."
    ],
    "mistakes": [
      "Building a queue on a list (works, but `O(n²)`).",
      "Forgetting the import → `NameError`.",
      "`popleft()` (front) vs `pop()` (back) — opposite ends.",
      "Indexing a `deque` in a loop → `O(n²)`."
    ]
  },
  "L12": {
    "points": [
      "A **hash table** stores key–value pairs and finds a key by **computing** its slot, not by looking for it. `dict` is a hash table.",
      "A key → hash function → number → `% size` → slot. Lookup is `O(1)` **on average**.",
      "A **collision** is two keys in one slot: normal, not an error. The slot keeps a small list and checks the real key.",
      "Keys must be **immutable** (int, str, tuple). A list is `unhashable` — use a tuple.",
      "A **set** is a dict with only keys. `{}` is an empty **dict**; an empty set is `set()`.",
      "The four patterns: **count** (`dict` + `.get(k,0)`), **seen** (set), **look up** (dict built once), **group** (dict → list).",
      "Two-sum with a set is `O(n)` time, `O(n)` space — no sort needed. **Ask first, then remember.**"
    ],
    "mistakes": [
      "`{}` makes a dict, not a set → `.add` fails with `AttributeError`.",
      "Using a list as a key → `TypeError: unhashable type: 'list'`.",
      "`d[key]` on a missing key → `KeyError`; use `.get(key, default)`.",
      "In two-sum, adding `value` **before** checking `needed` pairs a number with itself."
    ]
  },
  "L13": {
    "points": [
      "A **linked list** is a chain of **nodes**; each node holds a `value` and a `next` reference (an arrow).",
      "The **head** is the only way in. The last node's `next` is `None`; an empty chain is `head = None`.",
      "**Traversal**: `current = head`; `while current is not None:` … `current = current.next`.",
      "`while current is not None` visits every node; `while current.next is not None` stops **on** the last node.",
      "No index: position `i` is `i` arrows, `O(n)`. But inserting at the **front** changes two arrows: `O(1)`.",
      "`current =` moves your finger; `current.next =` changes the chain. Walk with `current`, never `head`."
    ],
    "mistakes": [
      "Forgetting `current = current.next` → infinite loop (`TIMEOUT`).",
      "Reading `head.value` / `current.next` on an empty chain → `AttributeError`.",
      "`print(node)` prints an object, not the value — print `node.value`.",
      "`return False` inside the traversal loop gives up after the first node."
    ]
  },
  "L14": {
    "points": [
      "A function that **changes** the chain **returns the new head**; the caller stores it: `head = insert_at_head(head, 9)`.",
      "Hold on to the rest **before** you move anything. At the head: `new.next = head` first, then `return new`. In the middle: stand on the node before, `new.next = current.next` first, then `current.next = new`.",
      "**Delete** has three cases: head → return `current.next`; middle and last → `previous.next = current.next`. The **head is the special case** (no node before it).",
      "**Reverse**: `temp = current.next` (remember), `current.next = previous` (turn), then move `previous` and `current` up. Return `previous` — the new head. `O(n)` time, `O(1)` space.",
      "**Slow & fast pointers**: `slow` moves 1 node, `fast` moves 2. Loop `while fast and fast.next` (test `fast` first). When `fast` ends, `slow` is the middle; even length gives the **second** middle.",
      "**Cycle**: `slow is fast` (same node, not same value) detects it. `fast` closes one node per turn, so it cannot jump over `slow`."
    ],
    "mistakes": [
      "Calling `insert_at_head(head, 9)` without storing the return → the new node is lost.",
      "Moving `head` before `new.next = head` → the whole old chain is lost.",
      "Forgetting the **head case** in delete — no arrow can skip it.",
      "In `reverse`, forgetting `temp` loses the rest; returning `head` gives the old first node (now last).",
      "`while fast.next and fast` → `AttributeError` when `fast` is `None`.",
      "Using `slow.value == fast.value` for a cycle — two different nodes may hold the same value."
    ]
  },
  "L15": {
    "points": [
      "**Recursion** = a function that calls itself. Every recursive function has a **base case** (answers directly, no recursive call) and a **recursive case** (calls itself on a **smaller** problem): `return n * factorial(n - 1)`.",
      "Every call gets its own **frame** (its own variables + the place to come back to). Frames pile on the **call stack**; only the top one runs.",
      "Going up, each call waits. Coming down, each frame gets a value and uses it. **The last call made returns first** — LIFO.",
      "A list is its first item plus the rest: `numbers[0]` + `sum_list(numbers[1:])`. The empty list is the base case.",
      "Recursion goes wrong two ways: **no base case**, or the recursive call **does not get smaller**. Both end in `RecursionError` at a depth of about **1000** frames.",
      "Every frame costs memory: depth `n` means `n` frames at the same time → `O(n)` extra space, even with no list. A loop uses one frame: `O(1)`."
    ],
    "mistakes": [
      "No base case → `RecursionError`.",
      "`factorial(n - 1)` alone on a line throws its value away — use it in the `return`.",
      "`sum_list(numbers)` passes the same list again — pass `numbers[1:]`.",
      "A correct recursion can still be too deep: `factorial(1500)` needs 1500 frames."
    ]
  },
  "L16": {
    "points": [
      "**A chain is a node plus a smaller chain.** Base case: `if head is None`. Recursive case: work on `head`, call on `head.next` — `return 1 + length(head.next)`.",
      "**Recurse first, then act → the order comes out backwards.** `print_backwards`: call `print_backwards(head.next)` before `print(head.value)`. The call stack gives the nodes back last-to-first.",
      "**Binary search, recursively**: `low` and `high` become parameters. Put `return` in front of each recursive call, or the answer is lost (the first call gives `None`).",
      "Binary search depth: each call halves the range → about **20 frames** for 1,000,000 numbers. `O(log n)` memory; the loop version uses `O(1)`.",
      "**`fib` is `O(2ⁿ)` because it forgets** — `fib(2)` computed 3 times in `fib(5)`. **`fib_memo`** keeps answers in one shared dictionary: `O(n)`.",
      "**When a loop is just as clear, use the loop.** Python stops at about 1,000 frames; a 5,000-node chain kills the recursive `length` but the loop counts them all."
    ],
    "mistakes": [
      "No `if head is None` base case before `head.value`/`head.next` → `AttributeError` (not `RecursionError`).",
      "Calling on `head` instead of `head.next` — the problem never gets smaller.",
      "Missing `return` in front of a recursive call in `binary_search_rec` → the found position is thrown away.",
      "`fib_memo(n - 1, {})` — a new dict each call remembers nothing. Pass the **same** memo on."
    ]
  },
  "L17": {
    "points": [
      "**考前三句话：** ① 每个结构都是一张图——栈、队列、链、调用栈，先画再写。② 函数返回的东西必须存起来，否则就丢了。③ 每个结构快在一处、慢在另一处——Nothing is free.",
      "**栈**：顶=列表尾，`append`/`pop()` 都是 `O(1)`；`pop(0)`/`insert(0,x)` 是 `O(n)`。括号匹配三种失败：closer 遇空栈、partner 不配、结束时还有剩。",
      "**队列**：`deque` 两端 `O(1)`，入队 `append`、出队 `popleft()`——用 `pop()` 就变回栈了（无报错！）。队首的人用 `queue[0]` 看不移除。",
      "**字典/集合**：hash `% size` 定槽，平均 `O(1)`；collision 保留两对、比较真 key。四模式：count / seen / look up / group。`{}` 是字典不是集合。",
      "**链表**：无 index（读位置 `i` 是 `i` 支箭 `O(n)`），头插/删头 `O(1)`；`head.next.next.value` 从左到右数点；遍历用 `current`，动 `head` 丢整条链。",
      "**改链**：先抓住再动（`new.next = current.next` 先于 `current.next = new`）；改链函数**返回新 head**，调用处必须 `head = ...` 接住（`reverse` 返回 `previous`）；快慢指针 `while fast and fast.next`（先测 fast）。",
      "**递归**：base case 直接答 + 递归调用更小问题；每个调用一个 frame，最后调用的最先返回；深度 n → `O(n)` 空间，Python 约 1000 帧上限；递归二分漏 `return` → 第一层返回 `None`；`fib` 重复计算是 `O(2ⁿ)`，memo 共享字典降到 `O(n)`。"
    ],
    "mistakes": [
      "队列用 `pop()` 出队——静默变栈，无报错。",
      "链表遍历写 `head = head.next`——链丢了；必须 `current = current.next`。",
      "`reverse(head)` 不接返回值——箭头全转了但 head 还在旧头（现在指向 None），像只剩一个元素。",
      "递归二分的递归调用前漏 `return`——找到的答案被丢弃，顶层返回 `None`。",
      "`while fast.next and fast` 顺序反了——`fast` 为 None 时直接 `AttributeError`。",
      "忘记 base case 或问题没变小 → `RecursionError`（约 1000 帧）。"
    ]
  }
};
