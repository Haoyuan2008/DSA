// DSA1 question bank — generated. Edit THIS file to add questions.
// Question fields:
//   id      : unique string, e.g. "l05-01"
//   lesson  : "L01" .. "L11" (which chapter it belongs to)
//   topic   : a short knowledge-point label (shown as a tag)
//   prompt  : the question text; ```python``` code, `inline`, **bold** are supported
//   options : array of 2-6 answer choices (A, B, C ... are added automatically)
//   answer  : index of the correct option (0 = A, 1 = B, ...)
//   exp     : the explanation, shown after answering
//   ref     : "Read again" pointer, e.g. "L03 notes, section 4"
//   code    : optional reference code shown above the question

window.LESSONS = [
  {
    "id": "L01",
    "title": "Algorithms & Data Structures",
    "en": "Algorithms",
    "color": "#c97b5a"
  },
  {
    "id": "L02",
    "title": "Complexity & Big-O",
    "en": "Big-O",
    "color": "#c98a3d"
  },
  {
    "id": "L03",
    "title": "Lists & Memory",
    "en": "Lists",
    "color": "#b9774a"
  },
  {
    "id": "L04",
    "title": "Strings",
    "en": "Strings",
    "color": "#a06b4a"
  },
  {
    "id": "L05",
    "title": "Selection & Bubble Sort",
    "en": "Sorting I",
    "color": "#d9826a"
  },
  {
    "id": "L06",
    "title": "Insertion Sort & Stability",
    "en": "Sorting II",
    "color": "#c9765a"
  },
  {
    "id": "L07",
    "title": "Linear & Binary Search",
    "en": "Searching",
    "color": "#c8823f"
  },
  {
    "id": "L08",
    "title": "Two Pointers",
    "en": "Two pointers",
    "color": "#d99a3d"
  },
  {
    "id": "L10",
    "title": "Stacks",
    "en": "Stacks",
    "color": "#a4714b"
  },
  {
    "id": "L11",
    "title": "Queues",
    "en": "Queues",
    "color": "#c9935a"
  },
  {
    "id": "L12",
    "title": "Dictionaries & Sets",
    "en": "Dicts & sets",
    "color": "#b06b52"
  },
  {
    "id": "L13",
    "title": "Linked Lists",
    "en": "Linked lists",
    "color": "#c9765a"
  },
  {
    "id": "L14",
    "title": "Changing the List",
    "en": "Change links",
    "color": "#b06b52"
  },
  {
    "id": "L15",
    "title": "Recursion — the Call Stack",
    "en": "Recursion I",
    "color": "#c97b5a"
  },
  {
    "id": "L16",
    "title": "Recursion on Structures",
    "en": "Recursion II",
    "color": "#c98a3d"
  },
  {
    "id": "L17",
    "title": "MCQ2 Revision",
    "en": "MCQ2 复习",
    "color": "#a4714b"
  }
];

window.QUESTION_BANK = [
  {
    "id": "g-l01-01",
    "lesson": "L01",
    "src": "gen",
    "topic": "Algorithm definition",
    "prompt": "Which of these is **not** an algorithm?",
    "options": [
      "Look at each card from left to right, and stop at the first ace.",
      "Guess the middle of the remaining range, and repeat until one number is left.",
      "Add a little salt until the soup tastes good.",
      "Open a dictionary near the middle, and go left or right by the letter."
    ],
    "answer": 2,
    "exp": "\"Add salt to taste\" needs judgement: two cooks would do something different. An algorithm's steps must be ones anyone can follow exactly. The other three are clear steps that always finish.",
    "ref": "L01 notes, section 3.",
    "code": ""
  },
  {
    "id": "g-l01-02",
    "lesson": "L01",
    "src": "gen",
    "topic": "Data structure",
    "prompt": "A hundred books are moved from piles on the floor to a shelf in alphabetical order. What changed?",
    "options": [
      "The books changed.",
      "The arrangement changed, so finding one book is now much faster.",
      "Nothing changed — they are still stored.",
      "The number of books changed."
    ],
    "answer": 1,
    "exp": "Same books, same room: the arrangement changed, and the work changed with it. A data structure is a way of organising data so we can use it efficiently. No arrangement is best at everything — alphabetical order makes looking up fast and adding a new book slow.",
    "ref": "L01 notes, section 4.",
    "code": ""
  },
  {
    "id": "l05-01",
    "lesson": "L01",
    "src": "l05",
    "topic": "Algorithms & Data Structures",
    "prompt": "Which one of these is an **algorithm**?",
    "options": [
      "Add a little salt until the soup tastes good.",
      "Look at each card from left to right. Stop at the first card with the number 7. If no card has the number 7, say \"no 7\".",
      "Keep guessing numbers at random until you find the right one.",
      "Any program written in Python."
    ],
    "answer": 1,
    "exp": " An algorithm has exact steps, it **always finishes**, and it is **correct** for\nevery valid input. B does all three. It stops at the first 7, or after the last card.\n\n- A is not exact. Who decides when the soup \"tastes good\"?\n- C may never finish. Random guesses can miss the number again and again.\n- D mixes up an algorithm and a program. A program can be wrong, or never finish.",
    "ref": "L01 notes, section 3.",
    "code": ""
  },
  {
    "id": "l09-01",
    "lesson": "L01",
    "src": "l09",
    "topic": "Algorithms & Data Structures",
    "prompt": "I think of a number from 1 to 1,000,000. After each guess, I say \"higher\" or \"lower\".\nYou always guess the middle of the numbers that are left.\nIn the worst case, about how many guesses do you need?",
    "options": [
      "1,000,000",
      "500,000",
      "20",
      "1,000"
    ],
    "answer": 2,
    "exp": " Each guess throws away half of the numbers that are left.\n1,000,000 halves down to 1 in about 20 steps.\n\n- A guesses one number at a time: 1, then 2, then 3, and so on.\n- B is how many numbers are left after the first guess.\n- D is far too many. After about 20 halvings, only 1 number is left.",
    "ref": "L09 notes, section 3.",
    "code": ""
  },
  {
    "id": "l09-02",
    "lesson": "L01",
    "src": "l09",
    "topic": "Algorithms & Data Structures",
    "prompt": "What is a **data structure**?",
    "options": [
      "A way of organising and storing data, so that we can use it efficiently",
      "Any program written in Python",
      "A list of steps that always finishes and is always correct",
      "The memory inside a computer"
    ],
    "answer": 0,
    "exp": " A data structure is the way a program organises and keeps its data.\nA sorted list is one example.\n\n- B is a program. A program uses data structures, but it is not one.\n- C describes an **algorithm**, not a data structure.\n- D is the place where the data sits. A data structure is how the data is organised.",
    "ref": "L09 notes, section 3.",
    "code": ""
  },
  {
    "id": "mcq1a-03",
    "lesson": "L01",
    "src": "mcq1a",
    "topic": "Algorithms & Data Structures",
    "prompt": "A method must have some properties to be an algorithm. Which one is **NOT** needed?",
    "options": [
      "Anyone can follow every step exactly",
      "It is written in a programming language",
      "It always finishes",
      "It gives the correct answer for every valid input"
    ],
    "answer": 1,
    "exp": " An algorithm is a method, not a program. You can write it in plain English, draw\nit, or run it in your head, as in the guessing game of L01. A, C and D are the three\nproperties that every algorithm must have.\n\n- A is needed. If a step can be done in different ways, such as \"add a little salt\", two\n  people get different results.\n- C is needed. A method that can run forever never gives an answer.\n- D is needed. \"It worked on my example\" is not enough: it must work for every valid\n  input.",
    "ref": "section 3 of `L09-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "mcq1b-05",
    "lesson": "L01",
    "src": "mcq1b",
    "topic": "Algorithms & Data Structures",
    "prompt": "Which sentence about an algorithm is **true**?",
    "options": [
      "It must be written in Python",
      "It only needs to work for some inputs",
      "It can be written in plain English",
      "It may never finish"
    ],
    "answer": 2,
    "exp": " An algorithm is a method, not a program. You can write it in plain English, draw\nit, or run it in your head, as in the guessing game of L01.\n\n- A: Python is one way to write an algorithm down. It is not the only way.\n- B: an algorithm is correct for every valid input, not only for some.\n- D: an algorithm always finishes. A method that can run forever never gives an answer.",
    "ref": "section 3 of `L09-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l05-02",
    "lesson": "L02",
    "src": "l05",
    "topic": "Complexity & Big-O",
    "prompt": "Count one operation each time a line inside the function runs. The `for` line itself does\nnot count. **In the worst case**, how many operations does `count_big` do on a list of `n`\nnumbers?\n\n```python\ndef count_big(numbers):\n    count = 0\n    for number in numbers:\n        if number > 10:\n            count = count + 1\n    return count\n```",
    "options": [
      "`n + 2`",
      "`2n`",
      "`n² + 2`",
      "`2n + 2`"
    ],
    "answer": 3,
    "exp": " `count = 0` and `return count` run once each: 2. The `if` line runs once per item:\n`n`. In the worst case, every number is bigger than 10. Then `count = count + 1` runs `n`\ntimes too. Total: `2n + 2`. That is still `O(n)`.\n\n- A is the best case. No number is bigger than 10, so `count = count + 1` never runs.\n- B forgets the two lines that run once: `count = 0` and `return count`.\n- C needs a loop inside a loop. This function has only one loop.",
    "ref": "L02 notes, sections 2 and 4.",
    "code": ""
  },
  {
    "id": "l05-03",
    "lesson": "L02",
    "src": "l05",
    "topic": "Complexity & Big-O",
    "prompt": "What is the time complexity of `halve_for_each`?\n\n```python\ndef halve_for_each(numbers):\n    steps = 0\n    for number in numbers:\n        size = len(numbers)\n        while size > 1:\n            size = size // 2\n            steps = steps + 1\n    return steps\n```",
    "options": [
      "`O(log n)`",
      "`O(n)`",
      "`O(n log n)`",
      "`O(n²)`"
    ],
    "answer": 2,
    "exp": " The inner `while` loop halves `size`: about `log n` turns. It sits **inside** a\nloop over `n` items. Nested loops multiply: `n × log n`.\n\nCompare: a loop over `n` items, **then** a halving loop after it, is `n + log n`, so\n`O(n)`. Inside multiplies. After adds.\n\n- A counts only the halving loop. It forgets the outer loop over `n` items.\n- B counts only the outer loop. It forgets the halving loop inside it.\n- D thinks the inner loop runs `n` times. It halves `size`, so it runs about `log n` times.",
    "ref": "L02 notes, sections 7 and 8.",
    "code": ""
  },
  {
    "id": "l05-04",
    "lesson": "L02",
    "src": "l05",
    "topic": "Complexity & Big-O",
    "prompt": "Space complexity is the **extra** memory a function uses.\nWhat is the space complexity of `squares`?\n\n```python\ndef squares(numbers):\n    result = []\n    for number in numbers:\n        result.append(number * number)\n    return result\n```",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(log n)`",
      "`O(n²)`"
    ],
    "answer": 1,
    "exp": " `result` gets one item for each item of `numbers`. At the end, it holds `n` items.\nThe time is `O(n)` too, but time and space are two separate questions.\n\n- A forgets that `result` grows. `O(1)` is for a few single variables only.\n- C would need about `log n` items, one for each halving of `n`. Here the list gets one\n  item for each of the `n` numbers.\n- D would need `n` items for each number. Here, each number adds only one item.",
    "ref": "L02 notes, section 3.",
    "code": ""
  },
  {
    "id": "l05-05",
    "lesson": "L02",
    "src": "l05",
    "topic": "Complexity & Big-O",
    "prompt": "An `O(n²)` function does about 100 operations on 10 items. About how many operations does\nit do on 100 items?",
    "options": [
      "1,000",
      "2,000",
      "10,000",
      "100,000"
    ],
    "answer": 2,
    "exp": " The input is 10 times bigger. `O(n²)` squares that: `10² = 100` times more\noperations. So `100 × 100 = 10,000`.\n\nBig-O tells you how the **work** grows. It never gives the seconds: they depend on the\ncomputer.\n\n- A grows 10 times. That is an `O(n)` function.\n- B multiplies the work by 2 × 10 = 20. `O(n²)` multiplies it by 10 × 10 = 100.\n- D grows 1,000 times: `10 × 10 × 10`. `O(n²)` multiplies only two 10s: `10 × 10`.",
    "ref": "L02 notes, sections 5 and 7.",
    "code": ""
  },
  {
    "id": "l05-06",
    "lesson": "L02",
    "src": "l05",
    "topic": "Complexity & Big-O",
    "prompt": "What is the **worst case** of `has_negative`, and when does it happen?\n\n```python\ndef has_negative(numbers):\n    for number in numbers:\n        if number < 0:\n            return True\n    return False\n```",
    "options": [
      "`O(1)`, when the first number is negative",
      "`O(n)`, when the first number is negative",
      "`O(n²)`, when every number is negative",
      "`O(n)`, when no number is negative"
    ],
    "answer": 3,
    "exp": " The loop stops at the first negative number. With no negative number, it looks at\nall `n` items. Then it returns `False`.\n\n- A is the **best** case, not the worst.\n- B: when the first number is negative, the loop stops at once. That is `O(1)`.\n- C: the function has one loop only. And with every number negative, it stops at once.",
    "ref": "L02 notes, section 4.",
    "code": ""
  },
  {
    "id": "l09-03",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "A function does `4n + 7` operations. What is its time complexity?",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(n²)`",
      "`O(log n)`"
    ],
    "answer": 1,
    "exp": " Drop the constant factor `4`. Keep only the fastest-growing term: `n` grows, `7` does\nnot. So `4n + 7` is `O(n)`.\n\n- A keeps only the `7`. But `4n` grows with `n`.\n- C would need an `n²` term in the count.\n- D is for code that halves its input. `4n + 7` grows with each item.",
    "ref": "L09 notes, section 4.",
    "code": ""
  },
  {
    "id": "l09-04",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "What is the time complexity of `three_each`?\n\n```python\ndef three_each(numbers):\n    count = 0\n    for number in numbers:\n        for i in range(3):\n            count = count + 1\n    return count\n```",
    "options": [
      "`O(n²)`",
      "`O(1)`",
      "`O(log n)`",
      "`O(n)`"
    ],
    "answer": 3,
    "exp": " There is a loop inside a loop, but the inner loop always runs **3** times.\nCount the turns: `3 × n`. Drop the `3`: `O(n)`.\n\n- A thinks both loops grow with `n`. A nested loop is `O(n²)` only when both do.\n- B forgets the outer loop. It runs once for each item.\n- C would need a loop that halves. No loop halves here.",
    "ref": "L09 notes, section 4, \"Reading loops\".",
    "code": ""
  },
  {
    "id": "l09-05",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "A function has a loop over `n` items. **Inside** that loop, a second loop takes `n`\nand halves it until it reaches 1. What is the time complexity of the function?",
    "options": [
      "`O(n log n)`",
      "`O(log n)`",
      "`O(n)`",
      "`O(n²)`"
    ],
    "answer": 0,
    "exp": " The outer loop runs `n` times. Each time, the halving loop runs about `log n` times.\nA loop inside a loop **multiplies**: `n × log n`.\n\n- B forgets the outer loop.\n- C forgets the halving loop.\n- D thinks the inner loop runs `n` times. It halves, so it runs only `log n` times.",
    "ref": "L09 notes, section 4.",
    "code": ""
  },
  {
    "id": "l09-06",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "What is the **space** complexity of `total`? Space complexity is the **extra** memory the\nfunction uses.\n\n```python\ndef total(numbers):\n    result = 0\n    for number in numbers:\n        result = result + number\n    return result\n```",
    "options": [
      "`O(n)`",
      "`O(1)`",
      "`O(n²)`",
      "`O(log n)`"
    ],
    "answer": 1,
    "exp": " The function makes one variable, `result`, for a list of any size.\nThe input list does not count: you were given it.\n\n- A mixes up time and space. The time is `O(n)`, but the function makes no list.\n- C would need `n × n` values in memory. The function keeps one number.\n- D would need one more variable each time the list doubles. Here there is only `result`.",
    "ref": "L09 notes, section 4.",
    "code": ""
  },
  {
    "id": "l09-07",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "A function is `O(n)`. You run it on 1,000 items, then on 2,000 items. What happens to the\nwork?",
    "options": [
      "It stays the same",
      "It goes up by one step",
      "It is about two times larger",
      "It is about four times larger"
    ],
    "answer": 2,
    "exp": " `O(n)`: double the input, and the work doubles.\n\n- A is `O(1)`: the work does not depend on the input.\n- B is `O(log n)`: double the input, and the work grows by one step.\n- D is `O(n²)`: double the input, and the work is four times larger.",
    "ref": "L09 notes, section 4, the table of the five runtimes.",
    "code": ""
  },
  {
    "id": "l09-08",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "```python\n# True if target is somewhere in the list.\ndef contains(numbers, target):\n    for number in numbers:\n        if number == target:\n            return True           # may stop early\n    return False\n```\n\nSomeone says: \"This function is `O(n)`.\" They do not name a case.\nIn this course, which case do they mean?",
    "options": [
      "The best case",
      "The average case",
      "All three cases at once",
      "The worst case"
    ],
    "answer": 3,
    "exp": " When no case is named, we mean the **worst** case.\nIt is a promise: the code is never slower than this.\n\n- A: the best case of `contains` is `O(1)`, when the target is the first item.\n- B: the average case is `O(n)` too. But when nobody names a case, we mean the worst case.\n- C: the three cases do not cost the same. The best case is 1 comparison, and the worst\n  case is `n`.",
    "ref": "L09 notes, section 4.",
    "code": ""
  },
  {
    "id": "mcq1b-02",
    "lesson": "L02",
    "src": "mcq1b",
    "topic": "Complexity & Big-O",
    "prompt": "What is the time complexity of `doubling_steps`?\n\n```python\ndef doubling_steps(n):\n    size = 1\n    steps = 0\n    while size < n:\n        size = size * 2\n        steps = steps + 1\n    return steps\n```",
    "options": [
      "`O(log n)`",
      "`O(n)`",
      "`O(n²)`",
      "`O(1)`"
    ],
    "answer": 0,
    "exp": " `size` doubles on every turn: 1, 2, 4, 8, 16, ... until it reaches `n`. Count the\nturns from both ends:\n\n- 1 → 2 → 4 → 8 → 16: the loop doubles 4 times.\n- 16 → 8 → 4 → 2 → 1: you halve 4 times.\n\nSame count. A loop that halves is `O(log n)`, so a loop that doubles is `O(log n)` too.\nFor `n = 1,000,000`, that is about 20 turns.\n\n- B is the cost of a loop that adds 1 to `size` on every turn. This loop doubles it.\n- C needs a loop inside a loop. There is only one loop.\n- D: the number of turns grows with `n`, from about 10 for 1,000 to about 20 for\n  1,000,000.",
    "ref": "section 4 of `L09-notes.md`, \"Reading loops\".",
    "code": ""
  },
  {
    "id": "mcq1b-06",
    "lesson": "L02",
    "src": "mcq1b",
    "topic": "Complexity & Big-O",
    "prompt": "What is the **space** complexity of `copy_list`? Space complexity is the **extra**\nmemory the function uses.\n\n```python\ndef copy_list(numbers):\n    copy = []\n    for number in numbers:\n        copy.append(number)\n    return copy\n```",
    "options": [
      "`O(1)`",
      "`O(log n)`",
      "`O(n²)`",
      "`O(n)`"
    ],
    "answer": 3,
    "exp": " The function builds a new list, `copy`, of `n` items. That is `n` items of extra\nmemory: `O(n)`. Space counts what the function makes, not the input it was given.\n\n- A is the space of a function that keeps one variable whatever `n` is, such as a total.\n- B: the new list has `n` items, not about `log n`.\n- C would need `n` new items for each of the `n` items. Here each item is copied once.",
    "ref": "section 4 of `L09-notes.md`, \"Time and space\".",
    "code": ""
  },
  {
    "id": "mcq1b-08",
    "lesson": "L02",
    "src": "mcq1b",
    "topic": "Complexity & Big-O",
    "prompt": "What is the **best-case** time complexity of `first_negative`?\n\n```python\ndef first_negative(numbers):\n    for number in numbers:\n        if number < 0:\n            return number\n    return None\n```",
    "options": [
      "`O(n)`",
      "`O(n²)`",
      "`O(1)`",
      "`O(log n)`"
    ],
    "answer": 2,
    "exp": " The best case is the input that makes the function the fastest. If the first\nnumber is negative, the function returns after one check, whatever `n` is: `O(1)`.\n\n- A is the worst case: there is no negative number, or only the last one is negative.\n  Without the word \"best\", A would be the answer.\n- B needs a loop inside a loop. There is only one loop.\n- D needs a loop that halves. Nothing halves here.",
    "ref": "section 4 of `L09-notes.md`, \"Best, worst and average case\".",
    "code": ""
  },
  {
    "id": "g-l03-01",
    "lesson": "L03",
    "src": "gen",
    "topic": "Slicing",
    "prompt": "`items` is a list of `n` items. What does `items[1:]` cost?",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(log n)`",
      "`O(n²)`"
    ],
    "answer": 1,
    "exp": "A slice builds a new list and copies its items. `items[1:]` copies `n - 1` items, so it is `O(n)`. `items[:3]` copies at most 3, so it is `O(1)`. The cost is the size of the slice: `O(b - a)`.",
    "ref": "L03 notes, section 4.",
    "code": ""
  },
  {
    "id": "l05-07",
    "lesson": "L03",
    "src": "l05",
    "topic": "Lists & Memory",
    "prompt": "What is the time complexity of `total_of_slices`?\n\n```python\ndef total_of_slices(numbers):\n    total = 0\n    for i in range(len(numbers)):\n        rest = numbers[i:]\n        total = total + len(rest)\n    return total\n```",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(n log n)`",
      "`O(n²)`"
    ],
    "answer": 3,
    "exp": " It looks like one loop. But `numbers[i:]` is a **slice**, and a slice copies its\nitems. The slices copy `n` items, then `n - 1`, and so on down to 1. That is about\n`n² / 2` copies in total.\n\n- A forgets the loop. It runs once for each item.\n- B counts one step per turn. It forgets that each slice copies items.\n- C treats each slice as costing about `log n`.\n  But a slice copies every item from position `i` on: up to `n` items.",
    "ref": "L03 notes, section 4, and L04 notes, section 6.",
    "code": ""
  },
  {
    "id": "l05-08",
    "lesson": "L03",
    "src": "l05",
    "topic": "Lists & Memory",
    "prompt": "What does this code print?\n\n```python\nmarks = [4, 7, 9]\nfor mark in marks:\n    mark = mark + 1\nprint(marks)\n```",
    "options": [
      "`[4, 7, 9]`",
      "`[5, 8, 10]`",
      "`[5, 7, 9]`",
      "`None`"
    ],
    "answer": 0,
    "exp": " `mark = mark + 1` makes a new number and gives it to the name `mark`. That does not\nchange the list. To change the list, loop over the positions: `marks[i] = marks[i] + 1`.\n\n- B is what you get with `for i in range(len(marks)):` and `marks[i] = marks[i] + 1`.\n- C changes the first mark only. In fact, no mark changes.\n- D thinks the loop gives back a value, like a function. It does not: `marks` is still\n  the list.",
    "ref": "L03 notes, section 6.",
    "code": ""
  },
  {
    "id": "l05-09",
    "lesson": "L03",
    "src": "l05",
    "topic": "Lists & Memory",
    "prompt": "What does this code print?\n\n```python\na = [3, 1, 2]\nb = a[:]\nb.append(4)\nprint(a, b)\n```",
    "options": [
      "`[3, 1, 2, 4] [3, 1, 2, 4]`",
      "`[3, 1, 2] [3, 1, 2, 4]`",
      "`[3, 1, 2] None`",
      "`[3, 1, 2, 4] [3, 1, 2]`"
    ],
    "answer": 1,
    "exp": " `a[:]` is a full slice, so `b` is a **new** list: a copy. Changing `b` does not\nchange `a`.\n\n- A is what you get with `b = a`: one list with two names.\n- C mixes up `b.append(4)` and `b = b.append(4)`. Only the second puts `None` in `b`.\n- D swaps the two lists. The 4 goes into `b`, not into `a`.",
    "ref": "L03 notes, sections 4 and 6.",
    "code": ""
  },
  {
    "id": "l09-09",
    "lesson": "L03",
    "src": "l09",
    "topic": "Lists & Memory",
    "prompt": "`items` is a list of `n` items. What does `items.pop(0)` cost?",
    "options": [
      "`O(1)`",
      "`O(log n)`",
      "`O(n)`",
      "`O(n²)`"
    ],
    "answer": 2,
    "exp": " `pop(0)` removes the **first** item. Every other item then moves one place left.\nThat is `n - 1` moves: `O(n)`.\n\n- A is `pop()` with no position. It removes the last item, and nothing moves.\n- B is for code that halves. `pop(0)` moves the items one by one.\n- D would move every item `n` times. Each item moves only once.",
    "ref": "L09 notes, section 5.",
    "code": ""
  },
  {
    "id": "l09-10",
    "lesson": "L03",
    "src": "l09",
    "topic": "Lists & Memory",
    "prompt": "What does this code print?\n\n```python\nitems = [5, 6, 7, 8]\nprint(items[len(items) - 1])\n```",
    "options": [
      "`8`",
      "`7`",
      "An `IndexError`",
      "`4`"
    ],
    "answer": 0,
    "exp": " `len(items)` is 4. The positions are 0, 1, 2 and 3, so the last position is\n`4 - 1 = 3`. `items[3]` is `8`.\n\n- B counts the positions from 1. Python counts from 0, so position 3 holds `8`.\n- C forgets the `- 1`. The code reads `items[3]`, not `items[4]`.\n- D is `len(items)`, not an item of the list.",
    "ref": "L09 notes, section 5.",
    "code": ""
  },
  {
    "id": "l09-11",
    "lesson": "L03",
    "src": "l09",
    "topic": "Lists & Memory",
    "prompt": "What does this code print?\n\n```python\na = [1, 2]\nb = a[:]\nb.append(3)\nprint(a)\n```",
    "options": [
      "`[1, 2, 3]`",
      "`None`",
      "`[3]`",
      "`[1, 2]`"
    ],
    "answer": 3,
    "exp": " `a[:]` is a full slice: it makes a **copy**. So `b` is a different list, and\n`append` changes only `b`.\n\n- A is what `b = a` gives: one list with two names.\n- B mixes up `a` with what `append` gives back, `None`.\n- C thinks `append` replaces the list. It adds one item, and only to `b`.",
    "ref": "L09 notes, section 5.",
    "code": ""
  },
  {
    "id": "l09-12",
    "lesson": "L03",
    "src": "l09",
    "topic": "Lists & Memory",
    "prompt": "What does this code print?\n\n```python\nnumbers = [3, 3, 5]\nfor number in numbers:\n    if number == 3:\n        numbers.remove(number)\nprint(numbers)\n```",
    "options": [
      "`[5]`",
      "`[3, 5]`",
      "`[3, 3, 5]`",
      "An error"
    ],
    "answer": 1,
    "exp": " A `for` loop keeps a hidden position: 0, then 1, then 2.\nAt position 0, the loop reads a `3` and removes it: the list is now `[3, 5]`.\nThe loop goes on to position 1 and reads `5`. It never sees the second `3`.\nDo not remove items from a list while you loop over it.\n\n- A is what you get if the loop sees every item.\n- C forgets that `remove` changes the list.\n- D: Python gives no error here. It just skips an item.",
    "ref": "L09 notes, section 5.",
    "code": ""
  },
  {
    "id": "mcq1a-06",
    "lesson": "L03",
    "src": "mcq1a",
    "topic": "Lists & Memory",
    "prompt": "What does this code print?\n\n```python\na = [4, 6, 7]\nb = a\nlast = b.pop()\nprint(a, last)\n```",
    "options": [
      "`[4, 6] 7`",
      "`[4, 6, 7] 7`",
      "`[6, 7] 4`",
      "`[4, 6, 7] None`"
    ],
    "answer": 0,
    "exp": " `b = a` does not copy the list. It gives the same list a second name. `b.pop()`\nremoves `7` from that one list and gives it back. So `last` is `7`, and `a` is\n`[4, 6]`.\n\n- B is what you get if `b` is a copy. To copy a list, write `b = a[:]`.\n- C removes the first item. `pop()` with no position removes the last one.\n- D forgets that `pop` gives back the item it removed. `append` gives back `None`, but\n  `pop` does not.",
    "ref": "section 5 of `L09-notes.md`, \"Two names, and what the methods give back\".",
    "code": ""
  },
  {
    "id": "mcq1a-08",
    "lesson": "L03",
    "src": "mcq1a",
    "topic": "Lists & Memory",
    "prompt": "An array starts at address 2000. Each item takes 8 cells. What is the address of\n**position 5**?",
    "options": [
      "2005",
      "2013",
      "2040",
      "2048"
    ],
    "answer": 2,
    "exp": " The address is start + position × size of one item: `2000 + 5 × 8 = 2040`. The\ncomputer calculates the address, with no search. That is why `items[i]` is `O(1)`.\n\n- A is what you get if you add the position and forget the size of one item.\n- B is what you get if you add the position and the size: `2000 + 5 + 8`. You must\n  multiply them.\n- D is position 6: `2000 + 6 × 8`. Before position 5 there are 5 items, positions 0 to 4,\n  so you skip `5 × 8` cells.",
    "ref": "section 5 of `L09-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "mcq1a-09",
    "lesson": "L03",
    "src": "mcq1a",
    "topic": "Lists & Memory",
    "prompt": "A list is built from `n` numbers. Each number is added at the **front** with\n`items.insert(0, number)`. What is the cost of building the whole list?",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(log n)`",
      "`O(n²)`"
    ],
    "answer": 3,
    "exp": " At the front, all the other items move one place, so one `insert(0, ...)` is\n`O(n)`. The list grows from 0 to `n` items, so the moves are `0 + 1 + 2 + ... + (n - 1)`:\nabout `n² / 2`, so `O(n²)`, as in Question 2.\n\n- A is the cost of one `append`. At the end, nothing moves.\n- B counts the `n` inserts, but forgets that each one moves the items already in the list.\n- C needs a loop that halves. Nothing halves here.",
    "ref": "section 5 of `L09-notes.md`, \"What each operation costs\".",
    "code": ""
  },
  {
    "id": "mcq1b-07",
    "lesson": "L03",
    "src": "mcq1b",
    "topic": "Lists & Memory",
    "prompt": "What does this code print?\n\n```python\na = [5, 2]\nb = a\nb.append(9)\nprint(a)\n```",
    "options": [
      "`[5, 2]`",
      "`None`",
      "`[9, 5, 2]`",
      "`[5, 2, 9]`"
    ],
    "answer": 3,
    "exp": " `b = a` does not copy the list. It gives the same list a second name. So `append`\nthrough `b` changes `a` too.\n\n- A is what you get if `b` is a copy. To copy a list, write `b = a[:]`.\n- B: `append` gives back `None`, but this code prints `a`, the list.\n- C adds `9` at the front. `append` adds at the end.",
    "ref": "section 5 of `L09-notes.md`, \"Two names, and what the methods give back\".",
    "code": ""
  },
  {
    "id": "l05-10",
    "lesson": "L04",
    "src": "l05",
    "topic": "Strings",
    "prompt": "What does this code print?\n\n```python\nprint(chr(ord(\"a\") + 2))\n```",
    "options": [
      "`c`",
      "`b`",
      "`99`",
      "A `TypeError`"
    ],
    "answer": 0,
    "exp": " Read it from the inside out. `ord(\"a\")` is 97. Then `+ 2` gives 99. `chr(99)` is\nthe character for 99: `c`. The letters follow each other with no gaps, so you can count\nwith them.\n\n- B adds only 1. `chr(98)` is `b`.\n- C forgets `chr`. 99 is the number, before `chr` turns it into a character.\n- D thinks you cannot add 2 to a letter. But `ord` turns the letter into a number first.",
    "ref": "L04 notes, section 5.",
    "code": ""
  },
  {
    "id": "l05-11",
    "lesson": "L04",
    "src": "l05",
    "topic": "Strings",
    "prompt": "What does this code print?\n\n```python\nparts = \"2026-11-07\".split(\"-\")\nprint(len(parts), parts[1])\n```",
    "options": [
      "`3 11`",
      "`2 11`",
      "`3 -`",
      "`10 11`"
    ],
    "answer": 0,
    "exp": " `split(\"-\")` cuts the string at each `-`. It gives back a **list** of 3 strings:\n`[\"2026\", \"11\", \"07\"]`. Position 1 is `\"11\"`. The `-` signs are not in the list.\n\n- B counts the `-` signs: 2. The list has 3 parts.\n- C thinks position 1 holds a `-` sign. `split` removes the `-` signs, so position 1 is\n  `\"11\"`.\n- D is the length of the string: 10. The code asks for the length of the list.",
    "ref": "L04 notes, section 4.",
    "code": ""
  },
  {
    "id": "l05-12",
    "lesson": "L04",
    "src": "l05",
    "topic": "Strings",
    "prompt": "`text` holds `n` characters. Which one of these is `O(1)`?",
    "options": [
      "`text.upper()`",
      "`\"x\" in text`",
      "`text[5]`",
      "`text.replace(\"a\", \"b\")`"
    ],
    "answer": 2,
    "exp": " Reading one position is `O(1)`, as on a list. The others read the whole string:\n`O(n)`.\n\n- A reads every character and builds a new string: `O(n)`.\n- B may check every character before it finds `\"x\"`: `O(n)`.\n- D reads every character and builds a new string: `O(n)`.",
    "ref": "L04 notes, \"What each operation costs\".",
    "code": ""
  },
  {
    "id": "l09-13",
    "lesson": "L04",
    "src": "l09",
    "topic": "Strings",
    "prompt": "What happens when this code runs?\n\n```python\nword = \"Bat\"\nword[0] = \"C\"\nprint(word)\n```",
    "options": [
      "It prints `Cat`",
      "It prints `Bat`",
      "It gives a `TypeError`",
      "It prints `None`"
    ],
    "answer": 2,
    "exp": " A string is **immutable**: it cannot change. You cannot change one character.\nBuild a new string instead: `word = \"C\" + word[1:]`.\n\n- A works on a list, not on a string.\n- B thinks Python skips the bad line. The error stops the program first.\n- D: no line here gives back `None`. The program stops before the `print`.",
    "ref": "L09 notes, section 6.",
    "code": ""
  },
  {
    "id": "l09-14",
    "lesson": "L04",
    "src": "l09",
    "topic": "Strings",
    "prompt": "A loop builds a string of `n` characters, one `letter` on each turn. `parts` starts as\n`[]`, and `result` starts as `\"\"`. Which way costs `O(n)`?",
    "options": [
      "On each turn, `parts.append(letter)`. After the loop, `\"\".join(parts)` once",
      "On each turn, `result = result + letter`",
      "On each turn, `parts.insert(0, letter)`. After the loop, `\"\".join(parts)` once",
      "On each turn, `result = letter + result`"
    ],
    "answer": 0,
    "exp": " `append` adds at the end of the list, and nothing moves. `join` then copies each\ncharacter once: `O(n)`.\n\n- B builds a new string on every `+`. It copies all the characters so far: `O(n²)`.\n- C: `insert(0, ...)` moves every item of the list one place, on every turn: `O(n²)`.\n- D is B with the letter at the front. It still builds a new string on every `+`: `O(n²)`.",
    "ref": "L09 notes, section 6.",
    "code": ""
  },
  {
    "id": "l09-15",
    "lesson": "L04",
    "src": "l09",
    "topic": "Strings",
    "prompt": "What does this code print?\n\n```python\nwords = \"I like green tea\".split()\nprint(len(words))\n```",
    "options": [
      "`16`",
      "`1`",
      "`3`",
      "`4`"
    ],
    "answer": 3,
    "exp": " `split()` cuts the string at each space. It gives back a **list** of words:\n`[\"I\", \"like\", \"green\", \"tea\"]`. The list holds 4 words.\n\n- A is the number of characters in the string.\n- B thinks the string stays in one piece. `split()` cuts it into words.\n- C counts the spaces. There is one more word than spaces.",
    "ref": "L09 notes, section 6.",
    "code": ""
  },
  {
    "id": "l09-16",
    "lesson": "L04",
    "src": "l09",
    "topic": "Strings",
    "prompt": "What does this code print?\n\n```python\ntext = \"xyz\"\nif text.find(\"x\"):\n    print(\"yes\")\nelse:\n    print(\"no\")\n```",
    "options": [
      "`yes`",
      "`no`",
      "`0`",
      "An error"
    ],
    "answer": 1,
    "exp": " `\"x\"` is at position 0, so `find` gives back `0`. In an `if`, `0` counts as\n**false**. So the code prints `no`, even though `\"x\"` is there.\nAlways compare with `-1`: `if text.find(\"x\") != -1:`.\n\n- A thinks `find` gives back `True`. It gives back a position: `0`.\n- C is what `find` gives back. But the code prints `yes` or `no`.\n- D: there is no error. An `if` can test a number.",
    "ref": "L09 notes, section 6.",
    "code": ""
  },
  {
    "id": "mcq1a-01",
    "lesson": "L04",
    "src": "mcq1a",
    "topic": "Strings",
    "prompt": "What does this code print?\n\n```python\nword = \"cat\"\nword.replace(\"c\", \"b\")\nprint(word)\n```",
    "options": [
      "`bat`",
      "`None`",
      "A `TypeError`",
      "`cat`"
    ],
    "answer": 3,
    "exp": " A string cannot change. `replace` gives back a **new** string, `\"bat\"`, and\nnothing stores it. So `word` is still `\"cat\"`. The right way:\n`word = word.replace(\"c\", \"b\")`.\n\n- A is what the right way prints. Line 2 does not store the new string.\n- B: `replace` gives back a new string, not `None`.\n- C: calling `replace` is fine. A `TypeError` comes when you try to change one letter,\n  such as `word[0] = \"b\"`.",
    "ref": "section 6 of `L09-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "mcq1a-02",
    "lesson": "L04",
    "src": "mcq1a",
    "topic": "Strings",
    "prompt": "What is the time complexity of `repeat_letter`?\n\n```python\ndef repeat_letter(letter, n):\n    result = \"\"\n    for i in range(n):\n        result = result + letter\n    return result\n```",
    "options": [
      "`O(n)`",
      "`O(n²)`",
      "`O(1)`",
      "`O(log n)`"
    ],
    "answer": 1,
    "exp": " Each `+` builds a new string and copies everything so far: `1 + 2 + ... + n`\ncharacters. That is about `n² / 2`, so `O(n²)`. The fix: collect the pieces in a list,\nthen `join` them once.\n\n- A counts the `n` turns of the loop, but forgets that each `+` copies the whole string.\n- C: the work grows with `n`.\n- D needs a loop that halves. This loop runs `n` times.",
    "ref": "section 6 of `L09-notes.md`, \"Building a string\".",
    "code": ""
  },
  {
    "id": "mcq1b-01",
    "lesson": "L04",
    "src": "mcq1b",
    "topic": "Strings",
    "prompt": "What is the time complexity of `copy_text`?\n\n```python\ndef copy_text(text):\n    result = \"\"\n    for letter in text:\n        result = result + letter\n    return result\n```",
    "options": [
      "`O(n)`",
      "`O(1)`",
      "`O(log n)`",
      "`O(n²)`"
    ],
    "answer": 3,
    "exp": " Each `+` builds a new string and copies everything so far: `1 + 2 + ... + n`\ncharacters. That is about `n² / 2`, so `O(n²)`. The fix: collect the pieces in a list,\nthen `join` them once.\n\n- A counts the `n` turns of the loop, but forgets that each `+` copies the whole string.\n- B: the work grows with `n`.\n- C needs a loop that halves. This loop runs `n` times.",
    "ref": "section 6 of `L09-notes.md`, \"Building a string\".",
    "code": ""
  },
  {
    "id": "mcq1b-04",
    "lesson": "L04",
    "src": "mcq1b",
    "topic": "Strings",
    "prompt": "What does this code print?\n\n```python\nname = \"ada\"\nname.upper()\nprint(name)\n```",
    "options": [
      "`ada`",
      "`ADA`",
      "`None`",
      "A `TypeError`"
    ],
    "answer": 0,
    "exp": " A string cannot change. `upper` gives back a **new** string, `\"ADA\"`, and nothing\nstores it. So `name` is still `\"ada\"`. The right way: `name = name.upper()`.\n\n- B is what the right way prints. Line 2 does not store the new string.\n- C: `upper` gives back a new string, not `None`.\n- D: calling `upper` is fine. A `TypeError` comes when you try to change one letter,\n  such as `name[0] = \"A\"`.",
    "ref": "section 6 of `L09-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "mcq1b-09",
    "lesson": "L04",
    "src": "mcq1b",
    "topic": "Strings",
    "prompt": "What does this code print?\n\n```python\ntext = \"blue sky\"\nprint(text.find(\"red\"))\n```",
    "options": [
      "`-1`",
      "`0`",
      "`None`",
      "A `ValueError`"
    ],
    "answer": 0,
    "exp": " `find` gives back the position where the text starts, or `-1` when it is not\nthere. `\"red\"` is not in `\"blue sky\"`, so `find` gives back `-1`.\n\n- B would mean that `\"red\"` starts at position 0, at the very start of the text.\n- C: `find` always gives back a number, never `None`.\n- D: `find` gives no error when the text is not there. That is what the `-1` is for.",
    "ref": "section 6 of `L09-notes.md`, \"`split`, `join` and `find`\".",
    "code": ""
  },
  {
    "id": "g-l05-01",
    "lesson": "L05",
    "src": "gen",
    "topic": "Selection sort",
    "prompt": "Selection sort runs on `[3, 1, 2]`. What is the list after **one pass**?",
    "options": [
      "`[1, 3, 2]`",
      "`[1, 2, 3]`",
      "`[3, 1, 2]`",
      "`[2, 1, 3]`"
    ],
    "answer": 0,
    "exp": "The smallest value is `1`, at position 1. Selection sort swaps it with the item at position 0, the `3`. Nothing else moves: `[1, 3, 2]`. B is the finished sort, not one pass.",
    "ref": "L05 notes, section 2.",
    "code": ""
  },
  {
    "id": "g-l05-02",
    "lesson": "L05",
    "src": "gen",
    "topic": "Bubble sort early exit",
    "prompt": "Bubble sort with an early exit runs on an already sorted list of 8 items. How many comparisons does it make?",
    "options": [
      "7",
      "8",
      "28",
      "56"
    ],
    "answer": 0,
    "exp": "One pass makes `n - 1 = 7` comparisons, finds no swap, and stops. On a sorted list, bubble sort with the early exit is `O(n)`. Selection sort has no early exit: it still makes 28 comparisons on 8 items.",
    "ref": "L05 notes, section 4.",
    "code": ""
  },
  {
    "id": "g-l05-03",
    "lesson": "L05",
    "src": "gen",
    "topic": "Swap",
    "prompt": "`a = [1, 2, 3]`. After `a[0], a[2] = a[2], a[0]`, what is `a`?",
    "options": [
      "`[3, 2, 1]`",
      "`[1, 2, 1]`",
      "`[3, 2, 3]`",
      "`[1, 2, 3]`"
    ],
    "answer": 0,
    "exp": "Python reads the right side first — it remembers `3` and `1` — then writes them. So the two positions really swap: `[3, 2, 1]`. A two-line swap would lose a value.",
    "ref": "L05 notes, section 1, \"Swapping two items\".",
    "code": ""
  },
  {
    "id": "l09-17",
    "lesson": "L05",
    "src": "l09",
    "topic": "Selection & Bubble Sort",
    "prompt": "Bubble sort runs on `[4, 2, 5, 1]`. What is the list after **one full pass**?",
    "options": [
      "`[2, 4, 1, 5]`",
      "`[2, 4, 5, 1]`",
      "`[1, 2, 4, 5]`",
      "`[1, 2, 5, 4]`"
    ],
    "answer": 0,
    "exp": " Compare each pair of neighbours, from left to right:\n\n| Pair | Values | Action | The list after |\n| --- | --- | --- | --- |\n| 0 and 1 | 4 and 2 | swap | 2, 4, 5, 1 |\n| 1 and 2 | 4 and 5 | keep | 2, 4, 5, 1 |\n| 2 and 3 | 5 and 1 | swap | 2, 4, 1, 5 |\n\n- B misses the last swap: 5 and 1 must swap too.\n- C is the finished sort. One pass is not enough here.\n- D is the first pass of selection sort.",
    "ref": "L09 notes, section 7.",
    "code": ""
  },
  {
    "id": "l09-18",
    "lesson": "L05",
    "src": "l09",
    "topic": "Selection & Bubble Sort",
    "prompt": "Selection sort runs on `[9, 4, 7, 1, 3]`. What is the list after **one pass**?",
    "options": [
      "`[4, 7, 1, 3, 9]`",
      "`[4, 9, 7, 1, 3]`",
      "`[1, 4, 7, 9, 3]`",
      "`[1, 3, 4, 7, 9]`"
    ],
    "answer": 2,
    "exp": " The smallest value is `1`, at position 3. Selection sort swaps it with the item at\nposition 0, the `9`. Nothing else moves.\n\n- A is the first pass of bubble sort.\n- B swaps the first two items. Selection sort swaps the smallest value to the front.\n- D is the finished sort. One pass puts only the smallest value in its final place.",
    "ref": "L09 notes, section 7.",
    "code": ""
  },
  {
    "id": "l09-19",
    "lesson": "L05",
    "src": "l09",
    "topic": "Selection & Bubble Sort",
    "prompt": "Selection sort runs on a list of 10 items. At most, how many swaps can it make?",
    "options": [
      "1",
      "9",
      "45",
      "100"
    ],
    "answer": 1,
    "exp": " Selection sort makes at most one swap per pass, and there are `n - 1` passes: 9.\n\n- A is one pass only. There are 9 passes, and each one can swap.\n- C counts the comparisons, `10 × 9 / 2`. It is also the most swaps bubble sort can make.\n- D is `10 × 10`. Selection sort makes far fewer swaps.",
    "ref": "L09 notes, section 7.",
    "code": ""
  },
  {
    "id": "l09-20",
    "lesson": "L05",
    "src": "l09",
    "topic": "Selection & Bubble Sort",
    "prompt": "`bubble_sort` sorts the list **in place**. In place means it changes the list it was given.\nWhat does this code print?\n\n```python\n# Sort the list in place, from smallest to largest, and stop early.\ndef bubble_sort(numbers):\n    n = len(numbers)\n    for i in range(n - 1):\n        swapped = False                 # the start of every pass\n        for j in range(n - 1 - i):\n            if numbers[j] > numbers[j + 1]:\n                numbers[j], numbers[j + 1] = numbers[j + 1], numbers[j]\n                swapped = True          # right after the swap\n        if not swapped:                 # after the pass\n            return\n\nnumbers = [3, 1, 2]\nnumbers = bubble_sort(numbers)\nprint(numbers)\n```",
    "options": [
      "`[1, 2, 3]`",
      "`[3, 1, 2]`",
      "`[3, 2, 1]`",
      "`None`"
    ],
    "answer": 3,
    "exp": " An in-place sort changes the list and gives back `None`: its `return` has no value.\n`numbers = bubble_sort(numbers)` stores that `None` in `numbers`. The sorted list is lost.\nCall the sort alone on its line: `bubble_sort(numbers)`.\n\n- A is what you get with `bubble_sort(numbers)` alone, then `print(numbers)`.\n- B is the list before the sort.\n- C goes from largest to smallest. This sort goes from smallest to largest.",
    "ref": "L09 notes, section 7.",
    "code": ""
  },
  {
    "id": "mcq1a-05",
    "lesson": "L05",
    "src": "mcq1a",
    "topic": "Selection & Bubble Sort",
    "prompt": "Bubble sort **with the early exit** runs on 10 items that are **already sorted**. How\nmany comparisons does it make?",
    "options": [
      "1",
      "45",
      "100",
      "9"
    ],
    "answer": 3,
    "exp": " On a sorted list, the first pass compares the 9 pairs of neighbours and makes no\nswap. So the sort stops: `n - 1 = 9` comparisons. That is the `O(n)` best case.\n\n- A stops after one pair. A pass compares every pair of neighbours.\n- B is `9 + 8 + ... + 1`: every pass, without the early exit.\n- C is `10 × 10`. Bubble sort never compares an item with itself.",
    "ref": "section 7 of `L09-notes.md`, \"The early exit\".",
    "code": ""
  },
  {
    "id": "g-l06-01",
    "lesson": "L06",
    "src": "gen",
    "topic": "Insertion sort",
    "prompt": "When you pick up a new playing card in insertion sort, what do you do with it?",
    "options": [
      "Swap it with the first card.",
      "Slide it left past every bigger card until it sits in the right place.",
      "Move it to the very end.",
      "Find the smallest card and put it at the front."
    ],
    "answer": 1,
    "exp": "Insertion sort takes the next item (the key) and slides it left past every item that is bigger, then puts it in the free position. The left part is always sorted. Finding the smallest is selection sort's move.",
    "ref": "L06 notes, section 1.",
    "code": ""
  },
  {
    "id": "g-l06-02",
    "lesson": "L06",
    "src": "gen",
    "topic": "Shift vs swap",
    "prompt": "Insertion sort uses a **shift**, not a swap. What is the difference?",
    "options": [
      "A shift moves one item; a swap moves two.",
      "A swap moves one item; a shift moves two.",
      "They are the same thing.",
      "A shift swaps two neighbours."
    ],
    "answer": 0,
    "exp": "A shift copies one item one position to the right. A swap exchanges two items. This is why you must save the key first: the first shift writes over the position where the key was.",
    "ref": "L06 notes, section 1, \"Shifting, not swapping\".",
    "code": ""
  },
  {
    "id": "g-l06-03",
    "lesson": "L06",
    "src": "gen",
    "topic": "Insertion sort key placement",
    "prompt": "In insertion sort, the `while` loop has stopped. Where does the key go?",
    "options": [
      "At position `j`",
      "At position `j + 1`",
      "At position `j - 1`",
      "At position `0`"
    ],
    "answer": 1,
    "exp": "When the loop stops, `j` is one step too far left: on an item that is not bigger than the key, or at `-1`. The free position is the one after it: `j + 1`.",
    "ref": "L06 notes, section 1, \"Placing one item\".",
    "code": ""
  },
  {
    "id": "g-l06-04",
    "lesson": "L06",
    "src": "gen",
    "topic": "Insertion sort best case",
    "prompt": "Insertion sort runs on a list that is already sorted. What is its complexity?",
    "options": [
      "`O(n²)`",
      "`O(n log n)`",
      "`O(n)`",
      "`O(1)`"
    ],
    "answer": 2,
    "exp": "Every key is bigger than the item on its left, so the first comparison is `False` and the `while` loop never runs. One comparison per key, no shift: `n - 1` comparisons, `O(n)`. The worst case (a reversed list) is still `O(n²)`.",
    "ref": "L06 notes, section 2.",
    "code": ""
  },
  {
    "id": "g-l06-05",
    "lesson": "L06",
    "src": "gen",
    "topic": "min and max",
    "prompt": "`scores = [90, 75, 60]`. What does `min(scores)` give back?",
    "options": [
      "The position `2`",
      "The value `60`",
      "A sorted list",
      "`None`"
    ],
    "answer": 1,
    "exp": "`min()` and `max()` give back a **value**, not a position. Selection sort needed the position to swap that item, which is why L05 wrote `position_of_smallest` by hand.",
    "ref": "L06 notes, section 5.",
    "code": ""
  },
  {
    "id": "l09-21",
    "lesson": "L06",
    "src": "l09",
    "topic": "Insertion Sort & Stability",
    "prompt": "A sort is **stable** when equal items keep the order they had before. Which of these sorts\nis **not** stable?",
    "options": [
      "Selection sort",
      "Bubble sort",
      "`sorted()`",
      "`.sort()`"
    ],
    "answer": 0,
    "exp": " Selection sort swaps two items that can be far apart.\nSo an item can jump over an equal one.\n\n- B thinks bubble sort swaps equal items. It swaps only when the left one is **bigger**.\n- C thinks Python's own sort is not stable. `sorted()` is stable.\n- D: `.sort()` is the same sort as `sorted()`. It is stable too.",
    "ref": "L09 notes, section 8.",
    "code": ""
  },
  {
    "id": "l09-22",
    "lesson": "L06",
    "src": "l09",
    "topic": "Insertion Sort & Stability",
    "prompt": "What does this code print?\n\n```python\nscores = [3, 1, 2]\nscores = scores.sort()\nprint(scores)\n```",
    "options": [
      "`[1, 2, 3]`",
      "`[3, 1, 2]`",
      "`None`",
      "An error"
    ],
    "answer": 2,
    "exp": " `.sort()` sorts the list in place and gives back `None`.\n`scores = scores.sort()` stores that `None` in `scores`.\nWrite `scores.sort()` alone, or `in_order = sorted(scores)`.\n\n- A is what you get with `scores.sort()` alone, then `print(scores)`.\n- B is the list before the sort.\n- D: there is no error. `.sort()` runs, then gives back `None`.",
    "ref": "L09 notes, section 8.",
    "code": ""
  },
  {
    "id": "l09-23",
    "lesson": "L06",
    "src": "l09",
    "topic": "Insertion Sort & Stability",
    "prompt": "What is the time complexity of Python's `sorted()` on `n` items?",
    "options": [
      "`O(n)`",
      "`O(n log n)`",
      "`O(n²)`",
      "`O(log n)`"
    ],
    "answer": 1,
    "exp": " `sorted()` and `.sort()` are `O(n log n)`, even in the worst case.\nOn 1,000 items, that is about 10,000 steps.\n\n- A would be one look at each item. `sorted()` does more work than that.\n- C is selection sort and bubble sort: about 500,000 steps on 1,000 items.\n- D is binary search. A sort must look at every item, so it is at least `O(n)`.",
    "ref": "L09 notes, section 8.",
    "code": ""
  },
  {
    "id": "g-l07-01",
    "lesson": "L07",
    "src": "gen",
    "topic": "Binary search loop",
    "prompt": "In binary search, why is the loop `while low <= high` and not `while low < high`?",
    "options": [
      "With `<`, the last item left is never checked.",
      "With `<=`, the loop runs forever.",
      "`<` is faster.",
      "It does not matter."
    ],
    "answer": 0,
    "exp": "When `low` and `high` are equal, one item is left, and it still needs a check. `while low < high` would skip it. The loop stops only when `low` passes `high` — then nothing is left.",
    "ref": "L07 notes, section 6.",
    "code": ""
  },
  {
    "id": "g-l07-02",
    "lesson": "L07",
    "src": "gen",
    "topic": "The -1 trap",
    "prompt": "`position = find_index(items, target)`, and the target is not found, so `position` is `-1`. What does `items[position]` give?",
    "options": [
      "An error",
      "The first item",
      "The last item",
      "`None`"
    ],
    "answer": 2,
    "exp": "Python allows a negative index: `items[-1]` is the **last** item, and there is no error. So check `if position != -1:` before you use the result as an index.",
    "ref": "L07 notes, section 1, \"-1 means not found\".",
    "code": ""
  },
  {
    "id": "l09-24",
    "lesson": "L07",
    "src": "l09",
    "topic": "Linear & Binary Search",
    "prompt": "What does this code print?\n\n```python\ndef find_index(items, target):\n    for i in range(len(items)):\n        if items[i] == target:\n            return i\n        else:\n            return -1\n\nprint(find_index([4, 9, 2], 9))\n```",
    "options": [
      "`1`",
      "`9`",
      "`None`",
      "`-1`"
    ],
    "answer": 3,
    "exp": " At position 0, `4` is not `9`, so the `else` runs `return -1` at once.\nThe function never reaches position 1. `return -1` must go **after** the loop.\n\n- A is what you get with `return -1` after the loop.\n- B is the target, not its position.\n- C: the first turn always returns a value. The function never reaches its end.",
    "ref": "L09 notes, section 9.",
    "code": ""
  },
  {
    "id": "l09-25",
    "lesson": "L07",
    "src": "l09",
    "topic": "Linear & Binary Search",
    "prompt": "Linear search stops at the first match. This is the **early exit**. Compare it with a linear\nsearch that always checks every item. How does the early exit change the cost?",
    "options": [
      "The best case gets better. The worst case is still `O(n)`",
      "The worst case becomes `O(1)`",
      "Linear search becomes `O(log n)`",
      "Nothing at all"
    ],
    "answer": 0,
    "exp": " With the early exit, a target in the first position takes 1 comparison.\nBut a target in the last position, or not in the list, still takes `n`.\nSo the worst case is still `O(n)`.\n\n- B: the worst case still takes `n` comparisons.\n- C: it still checks one item at a time. It never throws away half.\n- D forgets the best case. It goes from `n` comparisons to 1.",
    "ref": "L09 notes, section 9.",
    "code": ""
  },
  {
    "id": "l09-26",
    "lesson": "L07",
    "src": "l09",
    "topic": "Linear & Binary Search",
    "prompt": "`binary_search` looks for `23` in a sorted list of 10 values. How many values of the list\ndoes it compare with `23`?\n\n```python\n# Find target in a SORTED list. Return its position, or -1.\ndef binary_search(numbers, target):\n    low = 0\n    high = len(numbers) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if numbers[mid] == target:\n            return mid\n        if numbers[mid] < target:\n            low = mid + 1                # the target is in the right half\n        else:\n            high = mid - 1               # the target is in the left half\n    return -1\n\nnumbers = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67]\nposition = binary_search(numbers, 23)\n```",
    "options": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answer": 2,
    "exp": " It compares three values: 16, 45 and 23.\n\n| `low` | `high` | `mid` | `numbers[mid]` | What happens |\n| --- | --- | --- | --- | --- |\n| 0 | 9 | 4 | 16 | too small: `low = 5` |\n| 5 | 9 | 7 | 45 | too big: `high = 6` |\n| 5 | 6 | 5 | 23 | found: return `5` |\n\n- A rounds `(0 + 9) / 2 = 4.5` up to 5, and finds 23 at once. But `//` rounds down: `mid`\n  is 4.\n- B counts only the two misses, 16 and 45. The comparison that finds 23 counts too.\n- D is linear search: 23 is the 6th value.",
    "ref": "L09 notes, section 9.",
    "code": ""
  },
  {
    "id": "l09-27",
    "lesson": "L07",
    "src": "l09",
    "topic": "Linear & Binary Search",
    "prompt": "A list of 1,000,000 items is **not sorted**. You will search it only **once**. Which way\nfinds the answer with the least work?",
    "options": [
      "Sort it with `sorted()`, then use binary search",
      "Use linear search",
      "Use binary search at once, with no sort",
      "Sort it with selection sort, then use binary search"
    ],
    "answer": 1,
    "exp": " One linear search costs at most 1,000,000 comparisons.\nSorting first is worth it only when you search many times.\n\n- A: sorting with `sorted()` costs about 20,000,000 steps. That is more than the search.\n- C gives wrong answers on an unsorted list.\n- D is worse than A: selection sort is `O(n²)`.",
    "ref": "L09 notes, section 9.",
    "code": ""
  },
  {
    "id": "mcq1a-04",
    "lesson": "L07",
    "src": "mcq1a",
    "topic": "Linear & Binary Search",
    "prompt": "Binary search runs on `[8, 2, 9, 4, 6]`. This list is **not sorted**. What can happen?",
    "options": [
      "It is slower, but the answer is always correct",
      "It can return `-1` for a value that is in the list",
      "It sorts the list first, then searches",
      "It always gives an error"
    ],
    "answer": 1,
    "exp": " Binary search uses this rule: too small, look right; too big, look left. The rule\nis only true on a sorted list. Here, the search for `2` returns `-1`: the middle\nitem is `9`, too big, so it throws away the right half, and then `8`, too big again. The\n`2` is never checked.\n\n- A: the problem is not speed. The search throws away the wrong half, so the answer can\n  be wrong.\n- C: binary search never sorts. You must sort the list before you search.\n- D: there is no error. The search runs, and it can give a wrong answer with no warning.",
    "ref": "section 9 of `L09-notes.md`, \"Binary search needs sorted data\".",
    "code": ""
  },
  {
    "id": "mcq1b-03",
    "lesson": "L07",
    "src": "mcq1b",
    "topic": "Linear & Binary Search",
    "prompt": "Binary search runs on `[3, 8, 12, 17, 25, 31, 40, 46, 58]` and looks for `12`. Which\nvalues does it compare with `12`, in order?\n\n```python\ndef binary_search(numbers, target):\n    low = 0\n    high = len(numbers) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if numbers[mid] == target:\n            return mid\n        if numbers[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n```",
    "options": [
      "`3, 8, 12`",
      "`25, 12`",
      "`25, 8, 12`",
      "`25, 17, 12`"
    ],
    "answer": 2,
    "exp": "| Step | `low` | `high` | `mid` | `numbers[mid]` | What happens |\n| --- | --- | --- | --- | --- | --- |\n| 1 | 0 | 8 | 4 | `25` | too big: `high = 3` |\n| 2 | 0 | 3 | 1 | `8` | too small: `low = 2` |\n| 3 | 2 | 3 | 2 | `12` | found |\n\n- A is linear search: it checks from the start, one item at a time.\n- B goes straight from `25` to `12`. After `25`, `high = mid - 1 = 3`, so `mid` is\n  `(0 + 3) // 2 = 1`: the `8`.\n- D takes the item next to `25`. Binary search jumps to the middle of what is left.",
    "ref": "section 9 of `L09-notes.md`, \"Binary search\".",
    "code": ""
  },
  {
    "id": "g-l08-01",
    "lesson": "L08",
    "src": "gen",
    "topic": "Slow and fast pointers",
    "prompt": "`remove_value` is the function from the L08 notes. What does it **return**?",
    "options": [
      "The new length of the kept part.",
      "The shortened list.",
      "The number of values removed.",
      "`None`."
    ],
    "answer": 0,
    "exp": "An in-place function moves the kept values to the front but does not shorten the list. It returns the new length — the only thing that says where the answer stops. Read `numbers[0]` up to `numbers[length - 1]`.",
    "ref": "L08 notes, section 4.",
    "code": ""
  },
  {
    "id": "g-l08-02",
    "lesson": "L08",
    "src": "gen",
    "topic": "Two pointers pair",
    "prompt": "`find_pair_sorted([1, 3, 4, 6, 9], 7)` — what does the two-pointer function return?",
    "options": [
      "`(1, 6)`",
      "`(3, 4)`",
      "`None`",
      "`(0, 3)`"
    ],
    "answer": 0,
    "exp": "`left=0, right=4`: `1 + 9 = 10`, too big, so `right` goes down to 3. `1 + 6 = 7`, found: `(1, 6)`. `(3, 4)` is also 7, but the walk finds `(1, 6)` first. The function returns values, not positions.",
    "ref": "L08 notes, section 5.",
    "code": ""
  },
  {
    "id": "l09-28",
    "lesson": "L08",
    "src": "l09",
    "topic": "Two Pointers",
    "prompt": "What are the first two items of `numbers` after this code?\n\n```python\n# Keep every value except unwanted, at the front. Return how many were kept.\ndef remove_value(numbers, unwanted):\n    slow = 0                             # where the next kept value goes\n    for fast in range(len(numbers)):\n        if numbers[fast] != unwanted:    # worth keeping?\n            numbers[slow] = numbers[fast]\n            slow = slow + 1              # one more value kept\n    return slow\n\nnumbers = [2, 9, 2, 4]\nlength = remove_value(numbers, 2)\n```",
    "options": [
      "`2, 9`",
      "`4, 9`",
      "`2, 2`",
      "`9, 4`"
    ],
    "answer": 3,
    "exp": " `fast` reads every value. Each value that is not `2` is copied to position `slow`,\nthen `slow` moves on. So `9` goes to position 0, and `4` goes to position 1.\n\n- A is the list before the function runs.\n- B has the kept values in the wrong order. They keep their order.\n- C is the two values that were removed.",
    "ref": "L09 notes, section 10.",
    "code": ""
  },
  {
    "id": "l09-29",
    "lesson": "L08",
    "src": "l09",
    "topic": "Two Pointers",
    "prompt": "What does this code print?\n\n```python\n# The two values of a SORTED list that add up to target, or None.\ndef find_pair_sorted(numbers, target):\n    left = 0\n    right = len(numbers) - 1\n    while left < right:\n        total = numbers[left] + numbers[right]\n        if total == target:\n            return (numbers[left], numbers[right])\n        if total < target:\n            left = left + 1              # too small: a bigger left value\n        else:\n            right = right - 1            # too big: a smaller right value\n    return None\n\nprint(find_pair_sorted([1, 3, 4, 6, 9], 7))\n```",
    "options": [
      "`(1, 6)`",
      "`(3, 4)`",
      "`None`",
      "`(0, 3)`"
    ],
    "answer": 0,
    "exp": " `left` starts at position 0, on the value 1. `right` starts at position 4, on the\nvalue 9.\n\n| `left` | `right` | Values | Sum | Move |\n| --- | --- | --- | --- | --- |\n| 0 | 4 | 1 + 9 | 10 | too big: `right` down |\n| 0 | 3 | 1 + 6 | 7 | found |\n\n- B also adds up to 7. But the walk finds `(1, 6)` first, and stops.\n- C is only for a list with no pair that adds up to 7.\n- D gives positions. The function gives back **values**.",
    "ref": "L09 notes, section 10.",
    "code": ""
  },
  {
    "id": "l09-30",
    "lesson": "L08",
    "src": "l09",
    "topic": "Two Pointers",
    "prompt": "The two-pointer technique uses two indexes, `left` and `right`. `left` starts at the front\nof the list, and `right` at the back. Why is it `O(n)`, and not `O(n²)`?",
    "options": [
      "The pointers jump over half of the list on each turn",
      "The list is always sorted",
      "Each turn moves at least one pointer, and each pointer moves one way only",
      "Python runs the two pointers at the same time"
    ],
    "answer": 2,
    "exp": " `left` only goes up and `right` only goes down. Together they cross the `n`\npositions once. So the loop runs at most `n` turns.\n\n- A describes binary search, which is `O(log n)`.\n- B is not the reason. A palindrome check uses two pointers too, and a word is not sorted.\n- D: Python runs one line at a time.",
    "ref": "L09 notes, section 10.",
    "code": ""
  },
  {
    "id": "mcq1a-07",
    "lesson": "L08",
    "src": "mcq1a",
    "topic": "Two Pointers",
    "prompt": "`reads_the_same(\"level\")` runs. How many times does it compare two letters?\n\n```python\ndef reads_the_same(word):\n    left = 0\n    right = len(word) - 1\n    while left < right:\n        if word[left] != word[right]:\n            return False\n        left = left + 1\n        right = right - 1\n    return True\n```",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answer": 1,
    "exp": " The loop runs while `left < right`.\n\n| `left` | `right` | Letters | Compare? |\n| --- | --- | --- | --- |\n| 0 | 4 | `l` and `l` | yes, the same |\n| 1 | 3 | `e` and `e` | yes, the same |\n| 2 | 2 | `v` | no: `left < right` is false, the loop stops |\n\n- A stops after the first pair. The loop goes on while `left < right`.\n- C also compares the middle `v` with itself. With `<`, the loop stops when the pointers\n  meet.\n- D counts every letter. Each comparison checks two letters, one from each end.",
    "ref": "section 10 of `L09-notes.md`, \"From both ends\".",
    "code": ""
  },
  {
    "id": "mcq1a-10",
    "lesson": "L08",
    "src": "mcq1a",
    "topic": "Two Pointers",
    "prompt": "What does this code print?\n\n```python\ndef remove_value(numbers, unwanted):\n    slow = 0\n    for fast in range(len(numbers)):\n        if numbers[fast] != unwanted:\n            numbers[slow] = numbers[fast]\n            slow = slow + 1\n    return slow\n\nprint(remove_value([5, 1, 5, 2], 5))\n```",
    "options": [
      "`0`",
      "`4`",
      "`2`",
      "`[1, 2]`"
    ],
    "answer": 2,
    "exp": " `slow` counts the kept values. The two `5`s are not kept. `1` and `2` are kept,\nso `slow` ends at `2`. The function returns `slow`, a number.\n\n| `fast` | `numbers[fast]` | Keep it? | `slow` after |\n| --- | --- | --- | --- |\n| 0 | 5 | no | 0 |\n| 1 | 1 | yes | 1 |\n| 2 | 5 | no | 1 |\n| 3 | 2 | yes | 2 |\n\n- A is `slow` at the start. It goes up by 1 for each kept value.\n- B is the length of the list. The list does not get shorter, but the function returns\n  how many values it kept.\n- D are the kept values. The function returns `slow`, a number, not a list.",
    "ref": "section 10 of `L09-notes.md`, \"Slow and fast\".",
    "code": ""
  },
  {
    "id": "mcq1b-10",
    "lesson": "L08",
    "src": "mcq1b",
    "topic": "Two Pointers",
    "prompt": "`reverse_in_place` puts `left` at the first position and `right` at the last. On each\nturn, it swaps the two items, then moves both pointers one step towards the middle. It\nstops when they meet. What is its time complexity on `n` items?",
    "options": [
      "`O(n²)`",
      "`O(n)`",
      "`O(log n)`",
      "`O(1)`"
    ],
    "answer": 1,
    "exp": " Each turn moves both pointers one step, and each pointer moves one way only.\nTogether they walk over the `n` positions, so they meet after about `n / 2` turns. Drop\nthe ½, as `2n` becomes `n`: `O(n)`.\n\n- A needs a loop inside a loop. Here there is one loop, and each turn is one swap.\n- C would need the pointers to jump over half of what is left, as in binary search. Here\n  they move one step at a time.\n- D: the number of turns grows with `n`.",
    "ref": "section 10 of `L09-notes.md`, \"Why two pointers is `O(n)`\".",
    "code": ""
  },
  {
    "id": "l10-01",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "Which one works like a stack?",
    "options": [
      "A line at the canteen: the student who arrives first is served first.",
      "A teacher reads the names on a class list, from the first name to the last.",
      "The **back** button of a web browser: it shows the page you opened just",
      "A program reads a list of numbers to find the largest one."
    ],
    "answer": 2,
    "exp": " Each page you open is pushed. **Back** pops the top page. The page you opened\n**last** comes back **first**. That is LIFO: last in, first out.\n\n- A is the opposite: first in, first out.\n- B reads the names in the order they are stored. Nothing comes back in the opposite order.\n- D reads the numbers in the order they are stored too. Nothing comes back last in, first\n  out.",
    "ref": "section 3 of `L10-notes.md`, \"Undo\".",
    "code": ""
  },
  {
    "id": "l10-02",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "`items` is a stack. Its top is the end of the list. Which line looks at the top item, and\ndoes **not** remove it?",
    "options": [
      "`items.pop()`",
      "`items[-1]`",
      "`items[0]`",
      "`items.pop(0)`"
    ],
    "answer": 1,
    "exp": " `items[-1]` is **peek**. It reads the last item, the top, and changes nothing.\n\n- A is **pop**. It gives back the top item, but it also removes it.\n- C reads the first item. That is the bottom of the stack, not the top.\n- D removes the bottom item.",
    "ref": "section 2 of `L10-notes.md`.",
    "code": ""
  },
  {
    "id": "l10-03",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "What does this code print?\n\n```python\nstack = []\nstack.append(4)\nstack.append(7)\nstack.append(1)\ntop = stack.pop()\nstack.append(top * 2)\nprint(stack[-1], len(stack))\n```",
    "options": [
      "`1 3`",
      "`2 4`",
      "`4 3`",
      "`2 3`"
    ],
    "answer": 3,
    "exp": " After the three pushes, the stack is `[4, 7, 1]`. `pop()` removes the top, `1`. So\n`top` is `1`, and the stack is `[4, 7]`. Then `1 * 2` is pushed: `[4, 7, 2]`. The top is\n`2`, and there are 3 items.\n\n- A stops after the three pushes. It forgets the `pop` and the last push.\n- B forgets that `pop()` removed the `1`.\n- C reads the bottom, `stack[0]`, not the top.",
    "ref": "section 2 of `L10-notes.md`.",
    "code": ""
  },
  {
    "id": "l10-04",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "A friend writes a stack with the top at **position 0**. Push is `items.insert(0, x)`, and\npop is `items.pop(0)`. The program pushes `n` items, then pops them all. What is the time\ncomplexity of all `2n` operations together, not of one push?",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(n²)`",
      "`O(log n)`"
    ],
    "answer": 2,
    "exp": " `insert(0, x)` and `pop(0)` each shift every item in the list. So each one is\n`O(n)`. The program does `2n` operations of `O(n)` each: `O(n²)`.\n\n- A is one push at the **end**. Here, one push at position 0 is already `O(n)`.\n- B is all `2n` operations with the top at the **end**. There, every push and pop is\n  `O(1)`.\n- D is a loop that halves. Nothing halves here.",
    "ref": "section 2 of `L10-notes.md`, \"The other end is slow\".",
    "code": ""
  },
  {
    "id": "l10-05",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "```python\nhistory = [\"open\", \"type\", \"copy\", \"paste\", \"type\"]\n```\n\n`history` is a stack with 5 items. Its top is the end of the list. A stack only adds,\nreads and removes at its **top**. Which line breaks this rule? Each of the four lines runs\nwith no error.",
    "options": [
      "`history.pop(1)`",
      "`history.append(\"save\")`",
      "`history.pop()`",
      "`print(history[-1])`"
    ],
    "answer": 0,
    "exp": " `pop(1)` removes the item at position 1, in the middle of the stack. A stack only\ntouches its top. Python has no stack type, so it never checks the rule. You must keep it\nyourself.\n\n- B is push. It adds at the top, so it keeps the rule.\n- C is pop. It removes the top, so it keeps the rule.\n- D is peek. It reads the top, so it keeps the rule.",
    "ref": "section 2 of `L10-notes.md`, \"You keep the rule yourself\".",
    "code": ""
  },
  {
    "id": "l10-06",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "When you pop an empty list, Python stops with `IndexError`. It does **not** give back\n`None`. Why is the error better than giving back `None`?",
    "options": [
      "`None` can be a real item on a stack. Then the code that called `pop` could",
      "Giving back `None` would make `pop` `O(n)`.",
      "A Python list can never hold `None`.",
      "An error is faster than giving back a value."
    ],
    "answer": 0,
    "exp": " A value that means \"no answer\" is safe only when it can never be a real answer. You\ncan push `None` onto a stack. So `None` can be a real answer.\n\n- B thinks `None` changes the cost. Both ways are `O(1)`.\n- C is false. `[None]` is a list that holds `None`.\n- D thinks the error is faster. Both ways are `O(1)`.",
    "ref": "section 2 of `L10-notes.md`, \"Popping an empty stack\".",
    "code": ""
  },
  {
    "id": "l10-07",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "This code prints three lines. Which three?\n\n```python\ndef take_top(stack):\n    if len(stack) > 0:\n        return stack.pop()\n    return \"empty\"\n\nplates = [\"blue\", \"red\"]\nprint(take_top(plates))\nprint(take_top(plates))\nprint(take_top(plates))\n```",
    "options": [
      "`blue`, then `red`, then `empty`",
      "`red`, then `red`, then `red`",
      "`red`, then `blue`, then the program stops with `IndexError`",
      "`red`, then `blue`, then `empty`"
    ],
    "answer": 3,
    "exp": " The top is the end of the list. So the first `pop()` gives back `red`, and the\nsecond gives back `blue`. Now the list is empty, so `len(stack) > 0` is `False`. The\nfunction gives back `\"empty\"` and never pops.\n\n- A takes the items from the front.\n- B forgets that `pop()` removes the item.\n- C forgets the check before the `pop`.",
    "ref": "section 2 of `L10-notes.md`, \"Popping an empty stack\".",
    "code": ""
  },
  {
    "id": "l10-08",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "Check the brackets of the text `[(])` with a stack. Walk the text one character at a time:\n\n- an **opening** bracket, `(` or `[`: push it\n- a **closing** bracket, `)` or `]`: pop the top, and check that the two are partners.\n  The partner of `)` is `(`, and the partner of `]` is `[`.\n\nWhere does the check fail, and why?",
    "options": [
      "At the `)`: the stack is empty when it arrives.",
      "At the `]`: the top is `(`, and `(` is not the partner of `]`.",
      "After the last character: the text ends, and the stack is not empty.",
      "It does not fail: the text has one `(`, one `)`, one `[` and one `]`."
    ],
    "answer": 1,
    "exp": " After `[` and `(`, the stack holds `[` `(`, and the top is `(`. Then `]` arrives.\nIt must match the newest opening bracket still waiting: `(`. That is not its partner, so\nthe check fails there.\n\n- A: the check fails at the `]`, so the walk never reaches the `)`.\n- C: the check fails at the `]`, so the walk never reaches the end.\n- D counts the brackets. The same number of each kind is not enough. Each pair must sit\n  completely inside another pair, or completely after it.",
    "ref": "section 3 of `L10-notes.md`, \"Matching brackets\".",
    "code": ""
  },
  {
    "id": "l10-09",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "This question is about the **call stack**. It is not about what the code prints.\nThe call stack holds one frame for each call that has started and not finished yet.\n\n```python\ndef show():\n    print(\"show\")    # <-- Python is running this line\n\ndef build():\n    show()\n    print(\"build\")\n\ndef start():\n    print(\"start\")\n    build()\n\nstart()\n```\n\nPython is running the line marked `<--`. What does the call stack hold, from the **bottom**\nto the **top**? Count only the frames of the three functions.",
    "options": [
      "Bottom `start`, middle `build`, top `show`",
      "Only `show`",
      "Bottom `show`, middle `build`, top `start`",
      "Bottom `start`, top `show`"
    ],
    "answer": 0,
    "exp": " `start` was called first, so its frame is at the bottom.\n`start` called `build`, and `build` called `show`. So `show` is on top.\n\n```\n          +-------+\n   top -> | show  |   runs\n          +-------+\n          | build |   waits for show\n          +-------+\n          | start |   waits for build\n          +-------+\n```\n\n- B forgets the frames that wait. `start` and `build` have not finished yet.\n- C is upside down. The first call is at the bottom.\n- D forgets `build`. `build` called `show`.\n\nThe print order is a different thing. The code prints `start`, then `show`, then `build`.",
    "ref": "section 4 of `L10-notes.md`, \"The call stack\".",
    "code": ""
  },
  {
    "id": "l10-10",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "Somebody ran a cell, and it stopped:\n\n```python\ndef last_score(scores):\n    return scores.pop()\n\ndef report(scores):\n    best = last_score(scores)\n    return \"Last: \" + str(best)\n\nprint(report([]))\n```\n\n```\nIndexError                                Traceback (most recent call last)\nCell In[1], line 8\n      6     return \"Last: \" + str(best)\n      7 \n----> 8 print(report([]))\n\nCell In[1], line 5, in report(scores)\n      4 def report(scores):\n----> 5     best = last_score(scores)\n\nCell In[1], line 2, in last_score(scores)\n      1 def last_score(scores):\n----> 2     return scores.pop()\n\nIndexError: pop from empty list\n```\n\nThe call stack holds one frame for each call that has started and not finished yet.\nWhen the error came, which frame was at the **top** of the call stack?",
    "options": [
      "The frame of the cell's own code, on line 8",
      "The frame of `report`, on line 5",
      "The frame of `last_score`, on line 2",
      "We cannot know: the traceback does not show it."
    ],
    "answer": 2,
    "exp": " A traceback prints the call stack upside down: **most recent call last**. So the\nframe at the bottom of the screen is the top of the call stack: `last_score`, on line 2.\nIt popped the empty list.\n\n- A is the bottom of the call stack. It was called first, so it is printed first.\n- B is the frame in the middle. `report` called `last_score`, and it waits.\n- D thinks the traceback hides it. Start at the bottom of the screen, and read up.",
    "ref": "section 4 of `L10-notes.md`, \"A traceback is the call stack, printed\".",
    "code": ""
  },
  {
    "id": "l11-01",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "A printer must print the documents in the order they were sent. Which structure does it\nneed, and which rule does that structure follow?",
    "options": [
      "A stack, because it follows LIFO: last in, first out.",
      "A stack, because it follows FIFO: first in, first out.",
      "A queue, because it follows LIFO: last in, first out.",
      "A queue, because it follows FIFO: first in, first out."
    ],
    "answer": 3,
    "exp": " The document that has waited longest must come out first: first in, first out.\nThat is a queue.\n\n- A gives back the newest document first. A page sent early could wait for ever.\n- B swaps the two rules: a stack is LIFO, not FIFO.\n- C swaps the two rules: a queue is FIFO, not LIFO.",
    "ref": "sections 1 and 5 of `L11-notes.md`.",
    "code": ""
  },
  {
    "id": "l11-02",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "`deque` is already imported. What does this code print?\n\n```python\nstack = []\nline = deque()\nfor letter in [\"a\", \"b\", \"c\"]:\n    stack.append(letter)\n    line.append(letter)\nprint(stack.pop(), line.popleft())\n```",
    "options": [
      "`a a`",
      "`c c`",
      "`c a`",
      "`a c`"
    ],
    "answer": 2,
    "exp": " Both hold `a`, `b`, `c`, in that order. The stack gives back the item that went in\n**last**: `c`. The queue gives back the item that went in **first**: `a`. A stack reverses\nthe order, and a queue keeps it.\n\n- A treats the stack as a queue.\n- B treats the queue as a stack.\n- D swaps the two.",
    "ref": "section 1 of `L11-notes.md`, \"The same two operations, the opposite end\".",
    "code": ""
  },
  {
    "id": "l11-03",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "`waiting` is a queue, built on a `deque`. People join with `append`, and they leave with\n`popleft()`. Which line looks at the **front** item, and does **not** remove it?",
    "options": [
      "`waiting[0]`",
      "`waiting.popleft()`",
      "`waiting.pop()`",
      "`waiting[-1]`"
    ],
    "answer": 0,
    "exp": " `waiting[0]` reads the front item and changes nothing. This job is called\n**front**.\n\n- B is **dequeue**. It gives back the front item, but it also takes it away.\n- C takes the **back** item away.\n- D reads the back item, the one that joined last.",
    "ref": "sections 1 and 3 of `L11-notes.md`.",
    "code": ""
  },
  {
    "id": "l11-04",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "A list holds 6 names. You call `pop(0)` once. How many names move one place to the left?",
    "options": [
      "1",
      "6",
      "0",
      "5"
    ],
    "answer": 3,
    "exp": " A list is one block with no gaps. The name at position 0 leaves. The 5 names behind\nit each move one place left, to close the hole.\n\n- A moves only the next name.\n- B counts the removed name too. It leaves the list. It does not move.\n- C is `popleft()` on a `deque`, not `pop(0)` on a list.",
    "ref": "section 2 of `L11-notes.md`, \"Why the front is expensive\".",
    "code": ""
  },
  {
    "id": "l11-05",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "A queue is built on a list. People join with `append`, and they are served with `pop(0)`.\nEach time a person leaves, count 1 **step**. Each time a person moves one place left, count\n1 step. A line has 5 people, and you serve them one at a time, until nobody is left.\nHow many steps does it take?",
    "options": [
      "5",
      "15",
      "10",
      "25"
    ],
    "answer": 1,
    "exp": " Serving the 1st person takes 1 removal and 4 moves: 5 steps. Then 4, 3, 2 and 1\nsteps. `5 + 4 + 3 + 2 + 1 = 15`. This is `n × (n + 1) / 2`, so it is `O(n²)`.\n\n- A counts the 5 removals only, and forgets the moves.\n- C counts the moves only, `4 + 3 + 2 + 1 + 0 = 10`, and forgets the 5 removals.\n- D counts 5 steps for every person, but the line gets shorter each time.",
    "ref": "section 2 of `L11-notes.md`, \"Serving the whole line is `O(n²)`\".",
    "code": ""
  },
  {
    "id": "l11-06",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "A list is a good stack, but a slow queue. Why?",
    "options": [
      "A stack uses one end, and the end of a list is cheap. A queue needs both",
      "A list can only hold one kind of item.",
      "A queue needs more memory than a stack.",
      "`append` is `O(n)` on a list."
    ],
    "answer": 0,
    "exp": " A stack puts its top at the end of the list. There, `append` and `pop()` are\n`O(1)`. A queue needs the front too:\npeople leave from there. On a list, `pop(0)` at the front is `O(n)`.\n\n- B is false. A list can hold any items.\n- C is false. A stack and a queue of `n` items both hold `n` items.\n- D is false. `append` is `O(1)`. The slow one is `pop(0)`.",
    "ref": "section 2 of `L11-notes.md`, \"Why the stack had no problem\".",
    "code": ""
  },
  {
    "id": "l11-07",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "`deque` is already imported. What does this code print?\n\n```python\nline = deque([\"Ana\", \"Bo\", \"Cal\"])\nline.append(\"Dee\")\nline.append(line.popleft())\nprint(line.popleft(), line.pop(), len(line))\n```",
    "options": [
      "`Ana Dee 2`",
      "`Bo Ana 3`",
      "`Bo Ana 2`",
      "`Ana Bo 2`"
    ],
    "answer": 2,
    "exp": " After `append(\"Dee\")`, the queue is `Ana Bo Cal Dee`. The next line takes `Ana`\nfrom the front and puts her at the back: `Bo Cal Dee Ana`. Then `popleft()` takes the\nfront, `Bo`, and `pop()` takes the back, `Ana`. `Cal` and `Dee` are left: 2 names.\n\nPython computes the three values inside `print(...)` from left to right. So `len(line)`\ncounts the names after `popleft()` and `pop()` have run.\n\n- A forgets the line that sends `Ana` to the back.\n- B forgets that `pop()` removes a name.\n- D swaps `popleft()` and `pop()`.",
    "ref": "section 3 of `L11-notes.md`, \"Front to back, in one turn\".",
    "code": ""
  },
  {
    "id": "l11-08",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "In a new notebook, nothing has run yet. This cell stops with\n`NameError: name 'deque' is not defined`:\n\n```python\nimport collections\nline = deque()\n```\n\nWhich change fixes it?",
    "options": [
      "Run the cell a second time.",
      "Change the second line to `line = collections.deque()`.",
      "Change the first line to `import deque`.",
      "Change the second line to `line = deque.collections()`."
    ],
    "answer": 1,
    "exp": " `import collections` gives your code only the name `collections`. `deque` is a\ntool inside it, so you write `collections.deque()`. Another fix: change the first line to\n`from collections import deque`.\n\n- A runs the same code again, so it gives the same error.\n- C thinks `deque` is a module. It is a tool inside the module `collections`.\n- D puts the two names the wrong way round.",
    "ref": "section 3 of `L11-notes.md`, \"How an import works\".",
    "code": ""
  },
  {
    "id": "l11-09",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "`letters` is a `deque` that holds `n` letters. Which line is `O(n)`?",
    "options": [
      "`letters.popleft()`",
      "`letters.appendleft(\"z\")`",
      "`letters[-1]`",
      "`letters[len(letters) // 2]`"
    ],
    "answer": 3,
    "exp": " `len(letters) // 2` is the middle position. A `deque` is a chain of blocks. To\nreach the middle, it walks along the chain: `O(n)`. A `deque` gives up `O(1)` indexing to\nget `O(1)` at both ends.\n\n- A thinks the front is slow, as on a list. On a `deque`, `popleft()` is `O(1)`.\n- B thinks the front is slow too. On a `deque`, `appendleft()` is `O(1)`.\n- C reads the back. Both ends of a `deque` are `O(1)`.",
    "ref": "section 4 of `L11-notes.md`, \"What a `deque` gives up\".",
    "code": ""
  },
  {
    "id": "l11-10",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "Which job should use a `deque`, not a list?",
    "options": [
      "Customers join at the back, and they are served from the front.",
      "A stack: you add and remove at the back only.",
      "A program reads the scores at many different positions, all over the",
      "A program reads every score once, from the first to the last."
    ],
    "answer": 0,
    "exp": " That is a queue. It needs the front, and only a `deque` is `O(1)` there.\n\n- B is a stack. A list is already `O(1)` at the back.\n- C needs positions in the middle. A list is `O(1)` there, and a `deque` is `O(n)`.\n- D walks once from the start. A list does it in `O(n)`, and nothing leaves the front.",
    "ref": "section 4 of `L11-notes.md`, \"So which one do you use?\".",
    "code": ""
  },
  {
    "id": "l12-01",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "A hash table has 8 slots:\n\n```\nslot:   0   1   2   3   4   5   6   7\n      +---+---+---+---+---+---+---+---+\n      |   |   |   |   |   |   |   |   |\n      +---+---+---+---+---+---+---+---+\n```\n\nThe hash of a key is `29`. Its slot is `29 % 8`.\nIn which slot do the key and its value go?",
    "options": [
      "3",
      "5",
      "29",
      "0"
    ],
    "answer": 1,
    "exp": " `29 % 8` is the remainder of 29 divided by 8.\n`29 = 3 × 8 + 5`, so the remainder is 5.\n\n- A is the 3 in `3 × 8`. It is not the remainder.\n- C is the hash itself. There is no slot 29.\n- D needs a hash like 24 or 32: `24 % 8` is 0.",
    "ref": "section 2 of `L12-notes.md`, \"Step 3 — `%` turns the number into a slot\".",
    "code": ""
  },
  {
    "id": "l12-02",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "`scores` is a dictionary. With 1,000 names, `scores[\"Mei\"]` takes about the same time as\nwith 10 names. Why?",
    "options": [
      "It keeps the keys in sorted order, and uses binary search.",
      "It compares `\"Mei\"` with every key, but very fast.",
      "It looks only at the keys that start with `M`.",
      "It computes the slot of `\"Mei\"` from its hash, and reads only that slot."
    ],
    "answer": 3,
    "exp": " A dictionary hashes the key, takes `%` to get the slot, and reads that slot.\nThis work does not depend on how many keys there are. So a lookup is `O(1)` on average.\n**Compute where it is, do not look for it.**\n\n- A is binary search: `O(log n)`. And a dictionary keeps the keys in the order you added\n  them, not in sorted order.\n- B is linear search: `O(n)`.\n- C still searches, and many keys can start with `M`.",
    "ref": "section 2 of `L12-notes.md`, \"Step 4\" and \"A dictionary does all four steps for you\".",
    "code": ""
  },
  {
    "id": "l12-03",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "A hash table has 8 slots. Slot 5 holds one **pair**: a key with its value.\n\n```\nslot 5:  (\"Wei\", 90)\n```\n\nNow you add `\"Li\"` with the value `75`. Its slot is also 5.\nWhat does the hash table keep in slot 5 now?",
    "options": [
      "`slot 5:  [(\"Wei\", 90), (\"Li\", 75)]`",
      "Nothing: Python stops with an error.",
      "`slot 5:  (\"Li\", 75)` — `\"Wei\"` is lost.",
      "`slot 5:  (\"Wei\", 90)` — `\"Li\"` is not stored."
    ],
    "answer": 0,
    "exp": " Two keys in the same slot are a **collision**. A collision is normal, not an error.\nA hash table never loses a pair. Here, slot 5 keeps a small list with both pairs.\n\nTo find `\"Li\"`, the table goes to slot 5. It compares `\"Li\"` with the key of each pair\nthere. Collisions are rare, so a lookup is still `O(1)` on average.\n\n- B thinks a collision is an error. It is normal.\n- C is a table with one pair per slot. There, `\"Li\"` replaces `\"Wei\"`, and `\"Wei\"` is lost.\n- D thinks the table refuses `\"Li\"`. A hash table keeps both pairs.",
    "ref": "section 3 of `L12-notes.md`.",
    "code": ""
  },
  {
    "id": "l12-04",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "```python\nboard = {}\n```\n\nWhich line stops with a `TypeError`?",
    "options": [
      "`board[(1, 2)] = \"X\"`",
      "`board[\"12\"] = \"X\"`",
      "`board[[1, 2]] = \"X\"`",
      "`board[12] = [1, 2]`"
    ],
    "answer": 2,
    "exp": " A key must be **immutable**: it can never change, so its hash never changes.\nA list can change, so it cannot be a key.\n\n- A uses a tuple as the key. A tuple is immutable, so it works.\n  This is how you write a row and a column as one key.\n- B uses a string as the key. A string is immutable too.\n- D uses the number 12 as the key. The **value** is a list, and that is fine.\n  The rule is for keys only.",
    "ref": "section 4 of `L12-notes.md`.",
    "code": ""
  },
  {
    "id": "l12-05",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "What does this code print?\n\n```python\ntags = set()\ntags.add(\"red\")\ntags.add(\"blue\")\ntags.add(\"red\")\nprint(len(tags), len(set(\"apple\")))\n```",
    "options": [
      "`2 4`",
      "`3 5`",
      "`2 5`",
      "`3 4`"
    ],
    "answer": 0,
    "exp": " A set keeps each value once. The second `add(\"red\")` changes nothing, so `tags`\nholds 2 values: `red` and `blue`. `set(\"apple\")` holds the letters `a`, `p`, `l` and `e`:\nthe two `p` count once, so that is 4.\n\n- B counts every `add` and every letter.\n- C counts the two `p` as two letters.\n- D forgets that `red` was already in the set.",
    "ref": "section 5 of `L12-notes.md`.",
    "code": ""
  },
  {
    "id": "l12-06",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "This code stops with `AttributeError: 'dict' object has no attribute 'add'`:\n\n```python\nseen = {}\nseen.add(3)\n```\n\nWhich change fixes it?",
    "options": [
      "Run the cell a second time.",
      "Change the second line to `seen.append(3)`.",
      "Change the first line to `seen = []`.",
      "Change the first line to `seen = set()`."
    ],
    "answer": 3,
    "exp": " `{}` makes an empty **dictionary**, not an empty set.\nA dictionary has no `add`. An empty set is `set()`.\n\n- A runs the same code again. It gives the same error.\n- B uses `append`. But a dictionary has no `append` either.\n- C makes a list. A list has no `add`, so it is the same kind of error.",
    "ref": "section 5 of `L12-notes.md`, and \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l12-07",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "What happens when this code runs?\n\n```python\nstock = {\"apple\": 4, \"milk\": 0}\nprint(stock.get(\"bread\", 0))\nprint(stock[\"bread\"])\n```",
    "options": [
      "It prints `0` twice.",
      "It stops with `KeyError: 'bread'` on the first `print`.",
      "It prints `0`, then it stops with `KeyError: 'bread'`.",
      "It prints `None`, then `0`."
    ],
    "answer": 2,
    "exp": " `stock` has no key `\"bread\"`. `.get(\"bread\", 0)` gives back the default, `0`, with\nno error. `stock[\"bread\"]` asks for a key that is not there, so it stops with `KeyError`.\n\n- A thinks `stock[\"bread\"]` has a default too. It has none.\n- B thinks `.get` stops with `KeyError`. It never does.\n- D thinks `.get` gives back `None` here. But the default is `0`.\n  And the second line stops with an error.",
    "ref": "section 7 of `L12-notes.md`, \"Pattern 1 — Count\", and \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l12-08",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "A canteen has a menu and a list of orders:\n\n```python\nmenu = [(\"rice\", 2), (\"soup\", 3), (\"noodles\", 5)]   # (dish, price)\norders = [\"soup\", \"noodles\", \"soup\", \"rice\"]\n# The real canteen has 300 dishes and 1,000 orders.\n```\n\nYou want to print the price of each order: `3`, `5`, `3`, `2`. No loop inside a loop.\nWhich dictionary or set do you build first?",
    "options": [
      "`{\"soup\": 2, \"noodles\": 1, \"rice\": 1}`",
      "`{\"rice\": 2, \"soup\": 3, \"noodles\": 5}`",
      "`{\"soup\", \"noodles\", \"rice\"}`",
      "`{2: [\"rice\"], 3: [\"soup\"], 5: [\"noodles\"]}`"
    ],
    "answer": 1,
    "exp": " It maps each dish to its price. Call it `price_of`: then `price_of[\"soup\"]` is `3`.\nYou build it once from `menu`. Then each order is one lookup: `O(1)` on average.\nThat is about 300 + 1,000 steps, not 300 × 1,000. This is the pattern **Look up**.\n\n- A counts how many times each dish was ordered. It has no price.\n- C is a set. It only says which dishes were ordered.\n- D groups the dishes by price. To find the price of `\"soup\"`, you search every list:\n  a loop inside a loop.",
    "ref": "section 7 of `L12-notes.md`, \"Pattern 3 — Look up\".",
    "code": ""
  },
  {
    "id": "l12-09",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "This code looks for two numbers that add up to `target`. What does it print?\n\n```python\nnumbers = [5, 1, 8, 3]\ntarget = 9\nseen = set()\nfor value in numbers:\n    needed = target - value\n    if needed in seen:\n        break               # a pair is found: stop the loop\n    seen.add(value)\nprint(len(seen))\n```",
    "options": [
      "`1`",
      "`3`",
      "`2`",
      "`4`"
    ],
    "answer": 2,
    "exp": "| `value` | `needed` | `needed in seen`? | `seen` afterwards |\n| --- | --- | --- | --- |\n| 5 | 4 | no | {5} |\n| 1 | 8 | no | {5, 1} |\n| 8 | 1 | **yes**: `break` | {5, 1} |\n\nAt 8, `needed` is 1, and 1 is already in `seen`. So the loop stops before\n`seen.add(value)`: 8 is never added. **Ask first, then remember.**\n`seen` holds 5 and 1, so it prints `2`.\n\n- A stops at 1. But at 1, `needed` is 8, and 8 is not in `seen` yet.\n- B adds 8 before the check.\n- D walks the whole list. But the loop stops at 8.",
    "ref": "section 8 of `L12-notes.md`, \"Ask a different question\".",
    "code": ""
  },
  {
    "id": "l12-10",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "You look for two numbers that add up to `target`. The list is sorted:\n\n```python\nnumbers = [1, 3, 4, 6, 9]     # already sorted\ntarget = 10\n```\n\n`n` is the number of items in the list. Your program can use only `O(1)` extra space.\nWhich technique do you choose, and why?",
    "options": [
      "Two pointers: `O(n)` time and `O(1)` extra space on a sorted list.",
      "A set of the values seen: `O(n)` time and `O(1)` extra space.",
      "A set of the values seen, because a set needs a sorted list.",
      "Two pointers, because it takes `O(1)` time."
    ],
    "answer": 0,
    "exp": " Two pointers start at both ends of the sorted list and move towards each other:\n`O(n)` time. They keep only two variables: `O(1)` extra space.\n\n- B gets the space wrong. A set stores up to `n` values: `O(n)` extra space.\n- C thinks a set needs a sorted list. A set needs nothing sorted: that is why it is useful.\n- D gets the time wrong. Two pointers can visit every item once: `O(n)` time.",
    "ref": "sections 6 and 9 of `L12-notes.md`.",
    "code": ""
  },
  {
    "id": "l13-01",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "A Python list holds 5 numbers. Why is `insert(0, 99)` `O(n)`?",
    "options": [
      "Python first checks that 99 is not already in the list.",
      "The items sit together in one block. So every item already there shifts",
      "Python sorts the list again after each insert.",
      "Python walks from the front to find where the list ends."
    ],
    "answer": 1,
    "exp": " A list is one block of memory with no gap. To make room at position 0, all 5 items\nmove one place right. With `n` items, that is `n` moves.\n\n- A thinks `insert` looks for the value first. It does not.\n- C thinks Python sorts the list after an insert. `insert` never sorts anything.\n- D thinks the list must look for its end. A list knows where it ends:\n  that is why `append` is `O(1)`.",
    "ref": "section 1 of `L13-notes.md`.",
    "code": ""
  },
  {
    "id": "l13-02",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "What does each node of a linked list hold?",
    "options": [
      "Its value, and its position in the chain.",
      "Its value, and a reference to the head.",
      "Only its value: the nodes sit next to each other, like the items of a list.",
      "Its value, and a reference to the next node."
    ],
    "answer": 3,
    "exp": " A node has two attributes: `value`, and `next`, the reference to the next node.\nIn every drawing, that reference is an arrow. The last node's `next` is `None`.\n\n- A thinks a node stores its position. A chain stores no positions:\n  you count arrows to find one.\n- B thinks each node points back at the head. No node does.\n  Only a variable, such as `head`, points at the first node.\n- C thinks the nodes sit next to each other. They can be anywhere in memory.\n  Only the arrows keep them in order.",
    "ref": "sections 1 and 2 of `L13-notes.md`.",
    "code": ""
  },
  {
    "id": "l13-03",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "`Node` is ready to use. What does this code print?\n\n```python\nfirst = Node(6)\nsecond = Node(2)\nthird = Node(8)\nfirst.next = second\nsecond.next = third\nhead = first\nprint(head.next.next.value, third.next)\n```",
    "options": [
      "`8 None`",
      "`2 None`",
      "`6 None`",
      "`8 6`"
    ],
    "answer": 0,
    "exp": " The code builds this chain:\n\n```\nhead\n[6] --> [2] --> [8] --> None\n```\n\n`[6]` is the node holding 6.\nRead `head.next.next.value` from left to right, one `.` at a time. `head` is `[6]`. One `.next`: `[2]`. Two: `[8]`.\n`.value` reads 8. The code never set `third.next`, so it is still `None`, as in every new\nnode.\n\n- B follows one arrow only.\n- C follows no arrow.\n- D thinks the last node points back at the head. It points at nothing: `None`.",
    "ref": "section 3 of `L13-notes.md`, \"A chain: the head and the last node\".",
    "code": ""
  },
  {
    "id": "l13-04",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "`head = None` is an empty chain. What happens when this code runs?\n\n```python\nhead = None\nprint(head.value)\n```",
    "options": [
      "It prints `None`.",
      "It prints `0`.",
      "It stops with `AttributeError: 'NoneType' object has no attribute 'value'`.",
      "It prints nothing, and goes on."
    ],
    "answer": 2,
    "exp": " An empty chain has no node, so there is no value to read.\n`head` is `None`, and `None` has no attribute `value`.\nThat is why code on a chain checks for the empty chain first.\n\n- A thinks `None.value` is `None`. But `None` has no `value` at all.\n- B thinks an empty chain holds 0. It holds no node at all.\n- D thinks Python skips the error. The error stops the program.",
    "ref": "section 3 of `L13-notes.md`, \"The last node, and the empty chain\", and \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l13-05",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "```\nhead\n[4] --> [1] --> [5] --> None\n```\n\n`[4]` is the node holding 4. `head` is on it.\n\n```python\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next\n```\n\nHow many values does it print, and what is `current` after the loop?",
    "options": [
      "3 values. `current` is `None`.",
      "3 values. `current` is back on `[4]`.",
      "2 values. `current` is on `[5]`.",
      "4 values. `current` is `None`."
    ],
    "answer": 0,
    "exp": " Each turn prints the value of the node `current` is on, then follows its arrow:\n4, then 1, then 5. After `[5]`, `current` moves to `None`, and the loop stops.\n\n- B thinks `current` goes back to the start. `current` moved along the chain.\n  Only `head` stays on `[4]`.\n- C is the loop `while current.next is not None`. It stops on `[5]` before it prints 5.\n- D counts `None` as a node. But `None` is the end of the chain.",
    "ref": "section 4 of `L13-notes.md`.",
    "code": ""
  },
  {
    "id": "l13-06",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "```\nhead\n[4] --> [1] --> [5] --> None\n```\n\n`[4]` is the node holding 4. `head` is on it.\n\nWhat does this code print?\n\n```python\ncurrent = head\nwhile current.next is not None:\n    current = current.next\nprint(current.value)\n```",
    "options": [
      "`4`",
      "`1`",
      "`5`",
      "It stops with `AttributeError`."
    ],
    "answer": 2,
    "exp": " The loop asks: *does the node `current` is on have a next node?*\nOn `[4]` and on `[1]`: yes, so `current` moves on.\nOn `[5]`: no, so the loop stops with `current` **on** `[5]`. Then the `print` gives 5.\n\n- A thinks `current` never moves.\n- B stops one node too early.\n- D happens only on an empty chain, where `current` starts as `None`.",
    "ref": "section 4 of `L13-notes.md`, \"Stopping on the last node\".",
    "code": ""
  },
  {
    "id": "l13-07",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "`Node` is ready to use. `current` is on a node in the middle of a chain.\nWhich line changes the chain itself?",
    "options": [
      "`current = current.next`",
      "`current = head`",
      "`print(current.next.value)`",
      "`current.next = Node(9)`"
    ],
    "answer": 3,
    "exp": " A line that starts with `current.next =` changes the arrow of the node `current` is\non. That node now points at a new node, so the chain is different.\n\n- A starts with `current =`. It only moves `current` to the next node. No node changes.\n- B starts with `current =` too. It only moves `current` back to the head.\n- C only reads the next value. It changes nothing.",
    "ref": "section 4 of `L13-notes.md`, \"Walk with `current`, never with `head`\".",
    "code": ""
  },
  {
    "id": "l13-08",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "A student writes `contains` like this:\n\n```python\ndef contains(head, value):\n    current = head\n    while current is not None:\n        if current.value == value:\n            return True\n        else:\n            return False\n        current = current.next\n    return False\n```\n\n```\nhead\n[4] --> [1] --> [5] --> None\n```\n\n`[4]` is the node holding 4. `head` is on it.\n\nWhat does `contains(head, 5)` give back?",
    "options": [
      "`True`",
      "`False`",
      "`None`",
      "Nothing: the loop never ends."
    ],
    "answer": 1,
    "exp": " On `[4]`, 4 is not 5, so the `else` runs `return False` at once.\nThe function stops on the first node. It never reaches `[5]`.\n\n- A is what the correct `contains` gives. The correct one has no `else`.\n  It says `return False` only after the loop.\n- C thinks the function ends with no `return`. But every `return` here gives back `True`\n  or `False`.\n- D thinks the loop never ends. It stops at its first turn.",
    "ref": "section 5 of `L13-notes.md`, \"Two different middles\".",
    "code": ""
  },
  {
    "id": "l13-09",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "A chain has 1,000 nodes. You need the value at position 600. What do you do, and what does\nit cost?",
    "options": [
      "Write `head[600]`. It is `O(1)`, as on a list.",
      "Walk from the head and follow 600 arrows. It is `O(n)`.",
      "Compute the address `start + 600 × size`. It is `O(1)`.",
      "Walk back from the last node. It is `O(1)`."
    ],
    "answer": 1,
    "exp": " A chain has no index. The nodes can be anywhere, so there is no address to compute.\nPosition 600 is 600 arrows from the head. With `n` nodes, a position can be as big as `n`.\n\n- A uses an index, but a chain has none.\n  It stops with `TypeError: 'Node' object is not subscriptable`: you cannot use `[ ]` on a\n  node.\n- C works on a Python list, because its items sit together. The nodes of a chain do not.\n- D needs an arrow back. A node has no arrow back, and you keep only the head.",
    "ref": "section 6 of `L13-notes.md`.",
    "code": ""
  },
  {
    "id": "l13-10",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "A program keeps only the head of a chain. Which job is `O(1)` on this chain, but `O(n)`\non a Python list?",
    "options": [
      "Read the value at position `i`.",
      "Add a value at the end.",
      "Find a value.",
      "Insert a value at the front."
    ],
    "answer": 3,
    "exp": " At the front of a chain, you make one new node and change two arrows.\nThe new node points at the old first node, and `head` points at the new node.\nNothing moves. A list shifts every item.\n\n- A is the opposite: `O(1)` on a list, and `O(n)` on a chain.\n- B is `O(n)` on this chain: it walks to the last node. On a list, it is `O(1)`.\n- C is `O(n)` on both.",
    "ref": "section 7 of `L13-notes.md`, and \"What each operation costs\".",
    "code": ""
  },
  {
    "id": "l14-01",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "```\nhead\n[2] --> [6] --> [8] --> None\n```\n\nYou delete `[6]`. Whose `next` must change?",
    "options": [
      "The `next` of `[6]`",
      "The `next` of `[8]`",
      "The `next` of `[2]`",
      "No `next`: only `head` changes"
    ],
    "answer": 2,
    "exp": " The node **before** `[6]` points past it. That node is `[2]`.\n\n```\nhead\n[2] --> [8] --> None        nothing points at [6] now\n```\n\n- A changes the arrow of `[6]`. But `[2]` still points at `[6]`, so `[6]` stays in the chain.\n- B: `[8]` is after `[6]`. Its arrow does not change.\n- D: `head` changes only when you delete the first node, `[2]`.",
    "ref": "section 3 of `L14-notes.md`, \"Delete\".",
    "code": ""
  },
  {
    "id": "l14-02",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "`Node` is ready to use.\n\n```python\nhead = Node(5)\nhead.next = Node(8)\nnew = Node(1)\n```\n\nYou want this chain, with nothing lost:\n\n```\nhead\n[1] --> [5] --> [8] --> None\n```\n\nWhich two lines come next, in this order?",
    "options": [
      "`head = new`, then `new.next = head`",
      "`new.next = head`, then `head = new`",
      "`new.next = head.next`, then `head = new`",
      "`head.next = new`, then `new.next = head`"
    ],
    "answer": 1,
    "exp": " First, `[1]` points at `[5]`: it holds on to the chain. Then `head` moves to `[1]`.\n\n- A moves `head` first. Then nothing points at `[5]`. `[5]` and `[8]` are lost.\n- C: `head.next` is `[8]`. So `[1]` points at `[8]`, and `[5]` is lost.\n- D: `[5]` points at `[1]`, and `[1]` points at `[5]`. It goes round for ever, and `[8]` is\n  lost.",
    "ref": "section 1 of `L14-notes.md`, \"Two steps, in this order\".",
    "code": ""
  },
  {
    "id": "l14-03",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "`to_list(head)` gives the values of the chain as a list.\n\n```python\ndef insert_at_head(head, value):\n    new = Node(value)\n    new.next = head  # 1. point at the old head\n    return new       # 2. the new head\n\nhead = Node(6)\nhead.next = Node(2)\ninsert_at_head(head, 4)\nprint(to_list(head))\n```\n\nWhat does it print?",
    "options": [
      "`[4, 6, 2]`",
      "`[6, 2, 4]`",
      "`[4]`",
      "`[6, 2]`"
    ],
    "answer": 3,
    "exp": " The line `insert_at_head(head, 4)` has no `head =` in front of it.\nSo `head` still points at `[6]`. The new node `[4]` is lost.\n\n- A is what `head = insert_at_head(head, 4)` prints.\n- B puts 4 at the end. `insert_at_head` puts it at the front.\n- C keeps only the new node. But the new node points at the old chain, and here `head`\n  does not even move to it.",
    "ref": "section 1 of `L14-notes.md`, \"A function that changes the chain returns its head\".",
    "code": ""
  },
  {
    "id": "l14-04",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "`to_list(head)` gives the values of the chain as a list.\n\n```python\ndef insert_at_head(head, value):\n    new = Node(value)\n    new.next = head  # 1. point at the old head\n    return new       # 2. the new head\n\nhead = None\nhead = insert_at_head(head, 7)\nhead = insert_at_head(head, 3)\nprint(to_list(head))\n```\n\nWhat does it print?",
    "options": [
      "`[3, 7]`",
      "`[7, 3]`",
      "`[3]`",
      "It stops with `AttributeError`."
    ],
    "answer": 0,
    "exp": " Each call puts the new node at the front. `head =` stores it each time.\n\n```\nafter the first call:\nhead\n[7] --> None\n\nafter the second call:\nhead\n[3] --> [7] --> None\n```\n\n- B puts each value at the end.\n- C keeps only the node holding 3. But that node points at the node holding 7.\n- D: an empty chain is no problem. The first new node just points at `None`.",
    "ref": "section 1 of `L14-notes.md`, \"Two steps, in this order\".",
    "code": ""
  },
  {
    "id": "l14-05",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "```\nhead\n[1] --> [4] --> [9] --> None\n        current\n```\n\n`current` is on `[4]`, and `new = Node(6)` has run.\nWhich two lines put `[6]` between `[4]` and `[9]`?",
    "options": [
      "`current.next = new`, then `new.next = current.next`",
      "`new.next = current`, then `current.next = new`",
      "`new.next = current.next`, then `current.next = new`",
      "`current = new`, then `new.next = current.next`"
    ],
    "answer": 2,
    "exp": " First, `[6]` points at `[9]`: it holds on to the rest. Then `[4]` points at `[6]`.\n\n```\nhead\n[1] --> [4] --> [6] --> [9] --> None\n```\n\n- A: `[4]` points at `[6]` first. Then `current.next` is `[6]`, so `[6]` points at itself.\n  `[9]` is lost.\n- B: `[6]` points back at `[4]`. It goes round for ever, and `[9]` is lost.\n- D: `current = new` only moves the name `current`. No arrow changes.",
    "ref": "section 2 of `L14-notes.md`, \"Stand on the node before\".",
    "code": ""
  },
  {
    "id": "l14-06",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "```\nhead\n[3] --> [8] --> [5] --> [1] --> None\n        current\n```\n\n`current` is on `[8]`. `to_list(head)` gives the values of the chain as a list.\n\n```python\ncurrent.next = current.next.next\nprint(to_list(head))\n```\n\nWhat does it print?",
    "options": [
      "`[3, 8, 1]`",
      "`[3, 5, 1]`",
      "`[3, 8]`",
      "`[8, 5, 1]`"
    ],
    "answer": 0,
    "exp": " `current.next.next` is two arrows after `[8]`: the node `[1]`. So `[8]` now points\npast `[5]`, at `[1]`.\n\n```\nhead\n[3] --> [8] --> [1] --> None\n```\n\n- B deletes `[8]`. That changes the `next` of `[3]`, the node before `[8]`.\n- C is what `current.next = None` prints.\n- D deletes the head. No line here moves `head`.",
    "ref": "section 3 of `L14-notes.md`, \"Delete\".",
    "code": ""
  },
  {
    "id": "l14-07",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "```\nhead\n[7] --> [2] --> [9] --> None\n```\n\nWhich line deletes `[7]`?",
    "options": [
      "`head.next = None`",
      "`head.next = head.next.next`",
      "`head.value = None`",
      "`head = head.next`"
    ],
    "answer": 3,
    "exp": " `[7]` is the head. No node is before it. So the second node becomes the head.\nHere we want to lose `[7]`: it is the node you delete.\n\n```\nhead\n[2] --> [9] --> None\n```\n\n- A points `[7]` at `None`. `[2]` and `[9]` are lost, and `[7]` stays.\n- B deletes `[2]`, the node after the head.\n- C keeps the node in the chain. It only holds `None` now.",
    "ref": "section 3 of `L14-notes.md`, \"The head has no node before it\".",
    "code": ""
  },
  {
    "id": "l14-08",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "```\nhead\n[5] --> [6] --> [7] --> None\n```\n\nThis code runs one round of the reverse loop.\n\n```python\nprevious = None\ncurrent = head\ntemp = current.next\ncurrent.next = previous\nprevious = current\ncurrent = temp\n```\n\nWhat is true after it? `[5] --> None` means: the arrow of `[5]` points at `None`.",
    "options": [
      "`[5] --> [6]`, and `current` is on `[6]`",
      "`[5] --> None`, and `current` is on `[6]`",
      "`[6] --> [5]`, and `current` is on `[7]`",
      "`[5] --> None`, and `current` is `None`"
    ],
    "answer": 1,
    "exp": " `temp` saves `[6]`. The arrow of `[5]` turns to `previous`, which is `None`. Then\n`previous` moves to `[5]`, and `current` moves to `temp`, `[6]`.\n\n```\nNone <-- [5]       [6] --> [7] --> None\n         previous  current\n```\n\n- A forgets the line `current.next = previous`. That line turns the arrow of `[5]` to `None`.\n- C is the state after **two** rounds.\n- D: `current` does not follow the new arrow of `[5]`. It moves to `temp`, `[6]`.",
    "ref": "section 4 of `L14-notes.md`, \"Round 1, line by line\".",
    "code": ""
  },
  {
    "id": "l14-09",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "```\nhead\n[3] --> [8] --> [6] --> [1] --> [9] --> None\n```\n\n```python\nslow = head\nfast = head\nwhile fast and fast.next:\n    slow = slow.next\n    fast = fast.next.next\nprint(slow.value)\n```\n\n`while fast and fast.next:` means: `fast` is not `None`, and `fast.next` is not `None`.\nWhat does it print?",
    "options": [
      "`6`",
      "`8`",
      "`9`",
      "It stops with `AttributeError`."
    ],
    "answer": 0,
    "exp": " `slow` moves 1 node each turn. `fast` moves 2.\n\n| Turn | `slow` | `fast` |\n| --- | --- | --- |\n| start | `[3]` | `[3]` |\n| 1 | `[8]` | `[6]` |\n| 2 | `[6]` | `[9]` |\n\nNow `fast.next` is `None`. The loop stops, and it prints 6.\n\n- B stops after turn 1. But `[6]` has a next node, so turn 2 runs.\n- C is where `fast` stops. The code prints `slow.value`.\n- D thinks `fast` jumps past the end. But the loop tests `fast.next` before each jump.\n  `fast` stops on `[9]`.",
    "ref": "section 5 of `L14-notes.md`, \"The middle of a chain\".",
    "code": ""
  },
  {
    "id": "l14-10",
    "lesson": "L14",
    "src": "l14",
    "topic": "Changing the List",
    "prompt": "`[8]` points back at `[3]`: the chain has a cycle.\n\n```\nhead\n[6] --> [3] --> [8]\n         ^       |\n         +-------+\n```\n\n```python\nslow = head\nfast = head\nwhile fast and fast.next:\n    slow = slow.next\n    fast = fast.next.next\n    if slow is fast:\n        break\n```\n\n`while fast and fast.next:` means: `fast` is not `None`, and `fast.next` is not `None`.\nWhen the loop stops, where are `slow` and `fast`?",
    "options": [
      "Both on `[3]`",
      "Both on `[6]`",
      "Both on `[8]`",
      "The loop never stops."
    ],
    "answer": 2,
    "exp": "| Turn | `slow` | `fast` |\n| --- | --- | --- |\n| start | `[6]` | `[6]` |\n| 1 | `[3]` | `[8]` |\n| 2 | `[8]` | `[8]`: from `[8]`, to `[3]`, then back to `[8]` |\n\n`slow is fast`, so the loop stops.\n\n- A: after turn 1, `slow` is on `[3]`. But `fast` is on `[8]`.\n- B: nothing points back at `[6]`. Inside the cycle, they never reach `[6]` again.\n- D: in a cycle, `fast` comes one node closer to `slow` each turn. So they always meet.",
    "ref": "section 5 of `L14-notes.md`, \"A chain with a cycle\".",
    "code": ""
  },
  {
    "id": "l15-01",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef shout(n):\n    if n == 0:\n        print(\"done\")\n        return\n    print(n * 10)\n    shout(n - 1)\n\nshout(2)\n```\n\nWhat does it print?",
    "options": [
      "`2`, then `1`, then `done`",
      "`done`, then `10`, then `20`",
      "`20`, then `10`, then `done`",
      "`20`, then `10`, then `0`, then `done`"
    ],
    "answer": 2,
    "exp": " Each call prints first, then calls the next one. An arrow `-->` means \"calls\".\n\n```\nshout(2) --> shout(1) --> shout(0)\nprints 20    prints 10    prints done\n```\n\n- A prints `n`. The code prints `n * 10`.\n- B is the wrong order. Each call prints **before** its recursive call.\n- D prints `0`. But `shout(0)` is the base case: it prints `done`, then returns.",
    "ref": "section 1 of `L15-notes.md`, \"A function that calls itself\".",
    "code": ""
  },
  {
    "id": "l15-02",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef stars(n):\n    if n == 0:\n        return \"\"\n    return \"*\" + stars(n - 1)\n\nprint(stars(3))  # -> ***\n```\n\nWhich part of the code is the **base case**?",
    "options": [
      "`if n == 0:` and `return \"\"`",
      "`return \"*\" + stars(n - 1)`",
      "`def stars(n):`",
      "`print(stars(3))`"
    ],
    "answer": 0,
    "exp": " When `n` is 0, it answers at once, with no recursive call.\n\n- B is the recursive case. It calls `stars` on a smaller `n`.\n- C only gives the function its name and its parameter.\n- D is the first call, from outside the function.",
    "ref": "section 2 of `L15-notes.md`, \"Base case and recursive case\".",
    "code": ""
  },
  {
    "id": "l15-03",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "What does a **frame** hold?",
    "options": [
      "Every variable of the whole program.",
      "Only the value that the call gives back.",
      "A copy of the function's code, for each call.",
      "One call's own variables, and the place to come back to."
    ],
    "answer": 3,
    "exp": " Every call gets its own frame. Here is the frame of a call `f(4)`:\n\n```\n+-- frame of f(4) -------------+\n|  n = 4                       |\n|  come back to:  print(f(4))  |\n+------------------------------+\n```\n\n- A mixes up one frame with the whole program. A frame holds the variables of **one** call.\n- B forgets the call's own variables, like `n`. They are in the frame before any value\n  comes back.\n- C thinks each call copies the code. The code exists once. Each call gets its own\n  variables, not its own code.",
    "ref": "section 3 of `L15-notes.md`, \"The call stack\".",
    "code": ""
  },
  {
    "id": "l15-04",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef triangle(n):\n    if n == 1:\n        return 1\n    return n + triangle(n - 1)\n\nprint(triangle(5))  # -> 15\n```\n\nThe **deepest point** is the moment with the most frames on the call stack.\nAt the deepest point, how many frames of `triangle` are on the call stack?",
    "options": [
      "1",
      "5",
      "4",
      "15"
    ],
    "answer": 1,
    "exp": " Each call waits for the next one. When `triangle(1)` runs, all 5 frames are there.\n\n```\ntop ->  | triangle(1)  n = 1 |   base case\n        | triangle(2)  n = 2 |   waits\n        | triangle(3)  n = 3 |   waits\n        | triangle(4)  n = 4 |   waits\n        | triangle(5)  n = 5 |   waits\n```\n\n- A thinks each new call replaces the one before. But the callers wait, each in its own\n  frame.\n- C forgets the frame of the base case, `triangle(1)`.\n- D is what `triangle(5)` returns. It is not the number of frames.",
    "ref": "section 3 of `L15-notes.md`, \"Going up: the frames pile up\".",
    "code": ""
  },
  {
    "id": "l15-05",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef triangle(n):\n    if n == 1:\n        return 1\n    return n + triangle(n - 1)\n\nprint(triangle(5))  # -> 15\n```\n\nWhich call of `triangle` **returns first**?",
    "options": [
      "`triangle(5)`: it was called first.",
      "`triangle(3)`: it is in the middle.",
      "`triangle(1)`: it was called last.",
      "They all return at the same time."
    ],
    "answer": 2,
    "exp": " `triangle(1)` is the top frame. Last in, first out.\n\n| Returns | Call | Value |\n| --- | --- | --- |\n| 1st | `triangle(1)` | `1`: base case |\n| 2nd | `triangle(2)` | `2 + 1 = 3` |\n| 3rd | `triangle(3)` | `3 + 3 = 6` |\n| 4th | `triangle(4)` | `4 + 6 = 10` |\n| 5th | `triangle(5)` | `5 + 10 = 15` |\n\n- A is the opposite. `triangle(5)` waits for all the others, so it returns last.\n- B picks the middle call. But `triangle(3)` waits for `triangle(2)`, and `triangle(2)` waits\n  for `triangle(1)`.\n- D thinks the calls finish together. But each frame needs the value of the frame above it.",
    "ref": "section 3 of `L15-notes.md`, \"Coming down: each frame gets a value\".",
    "code": ""
  },
  {
    "id": "l15-06",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef grow(n):\n    if n == 1:\n        return 2\n    return 3 * grow(n - 1)\n\nprint(grow(3))\n```\n\nWhat does it print?",
    "options": [
      "`18`",
      "`6`",
      "`27`",
      "`9`"
    ],
    "answer": 0,
    "exp": " Start at the base case, then come down.\n\n| Call | Returns |\n| --- | --- |\n| `grow(1)` | `2`: base case |\n| `grow(2)` | `3 * 2 = 6` |\n| `grow(3)` | `3 * 6 = 18` |\n\n- B is `grow(2)`. It stops one frame too early.\n- C uses 3 in the base case: `3 * 3 * 3`. But `grow(1)` returns 2.\n- D is `3 * 3`. It forgets the 2 of the base case.",
    "ref": "section 3 of `L15-notes.md`, \"Coming down: each frame gets a value\".",
    "code": ""
  },
  {
    "id": "l15-07",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef mystery(items):\n    if len(items) == 0:\n        return 0\n    rest = items[1:]\n    return 1 + mystery(rest)\n\nprint(mystery([\"a\", \"b\", \"c\"]))\n```\n\nWhat does it print?",
    "options": [
      "`0`",
      "`3`",
      "`1`",
      "It stops with `RecursionError`."
    ],
    "answer": 1,
    "exp": " Each call adds 1, and passes a list one item shorter. So `mystery` counts the\nitems.\n\n| Call | Returns |\n| --- | --- |\n| `mystery([\"a\", \"b\", \"c\"])` | `1 + 2 = 3` |\n| `mystery([\"b\", \"c\"])` | `1 + 1 = 2` |\n| `mystery([\"c\"])` | `1 + 0 = 1` |\n| `mystery([])` | `0`: base case |\n\n- A is only the base case. The three calls above it each add 1.\n- C counts the first call only.\n- D thinks the list never gets empty. But `items[1:]` is one item shorter each time.",
    "ref": "section 4 of `L15-notes.md`, \"Traced, frame by frame\".",
    "code": ""
  },
  {
    "id": "l15-08",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef total(n):\n    return n + total(n - 1)\n\nprint(total(3))\n```\n\nWhat happens when it runs?",
    "options": [
      "It prints `6`.",
      "It prints `3`.",
      "It prints `0`.",
      "It stops with `RecursionError`."
    ],
    "answer": 3,
    "exp": " `total` has no base case. Nothing stops the calls. An arrow `-->` means \"calls\".\n\n```\ntotal(3) --> total(2) --> total(1) --> total(0) --> total(-1) --> ...\n```\n\nAt about 1000 frames, Python stops the program with `RecursionError`.\n\n- A thinks the calls stop at 0. Only a base case stops them.\n- B and C print a number. But `total(3)` never gives back a value, so nothing is printed.",
    "ref": "section 5 of `L15-notes.md`, \"No base case\".",
    "code": ""
  },
  {
    "id": "l15-09",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef count_down(n):\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    count_down(n + 1)\n\ncount_down(3)\n```\n\nWhat happens when it runs?",
    "options": [
      "It prints `3`, `2`, `1`, then `Go!`.",
      "It prints `3`, `4`, `5` and more, then stops with `RecursionError`.",
      "It prints `Go!` only.",
      "It prints `3`, `4`, `5` and more, for ever: the program never stops."
    ],
    "answer": 1,
    "exp": " The call passes `n + 1`. The number gets **bigger**, so it never reaches 0.\nAn arrow `-->` means \"calls\".\n\n```\ncount_down(3) --> count_down(4) --> count_down(5) --> ...\nprints 3          prints 4          prints 5\n```\n\nAt about 1000 frames, Python stops the program with `RecursionError`.\n\n- A reads `n - 1`. Look again at the recursive call.\n- C needs `n` to be 0 at the start.\n- D forgets the limit. Python stops the calls at about 1000 frames.",
    "ref": "section 5 of `L15-notes.md`, \"A recursive call that does not get smaller\".",
    "code": ""
  },
  {
    "id": "l15-10",
    "lesson": "L15",
    "src": "l15",
    "topic": "Recursion — the Call Stack",
    "prompt": "```python\ndef triangle(n):\n    if n == 1:\n        return 1\n    return n + triangle(n - 1)\n\nprint(triangle(5000))\n```\n\nIt stops with `RecursionError`. Why?",
    "options": [
      "The base case is wrong: `triangle(5000)` never reaches 1.",
      "The recursive call does not get smaller.",
      "5000 frames would wait at the same time, and Python allows about 1000.",
      "The answer is a number too big for Python."
    ],
    "answer": 2,
    "exp": " The function is correct. But 5000 frames would wait at the same time.\n\n```\ntop ->  | triangle(1)     |\n        | triangle(2)     |\n        |   ...           |   5000 frames\n        | triangle(5000)  |\n```\n\nPython allows about 1000, so it stops.\nWith `n` frames at the same time, the frames take `O(n)` extra space, even with no list.\n\n- A thinks the calls never reach 1. But `n` goes down by 1 at each call.\n- B thinks the call does not get smaller. But `triangle(n - 1)` is a smaller problem.\n- D thinks the answer is too big. It is 12,502,500, and Python handles much bigger numbers.",
    "ref": "section 5 of `L15-notes.md`, \"Every frame costs memory\".",
    "code": ""
  },
  {
    "id": "l16-01",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "```\nhead\n[3] --> [7] --> [1] --> None\n```\n\nA chain is a node plus a smaller chain. Where does the smaller chain start?",
    "options": [
      "At `head`",
      "At `head.value`",
      "At `head.next`",
      "At `None`"
    ],
    "answer": 2,
    "exp": " Cover `[3]` with your hand. What is left is a chain too, and it starts at `head.next`:\n\n```\nhead\n[3] --> [7] --> [1] --> None\n        head.next\n```\n\n- A is the whole chain. It is not smaller.\n- B is the number 3. It is a value, not a node.\n- D is where the chain ends. The chain after `[3]` starts at `head.next`, on `[7]`.",
    "ref": "section 1 of `L16-notes.md`, \"A chain is a node plus a smaller chain\".",
    "code": ""
  },
  {
    "id": "l16-02",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "```\nhead\n[8] --> [2] --> [9] --> None\n```\n\nWhat does `count_big(head)` return?\n\n```python\ndef count_big(head):\n    if head is None:\n        return 0\n    if head.value > 5:\n        return 1 + count_big(head.next)\n    return count_big(head.next)\n```",
    "options": [
      "`2`",
      "`3`",
      "`1`",
      "`0`"
    ],
    "answer": 0,
    "exp": " The function counts the values bigger than 5: 8 and 9.\nRead the table from the top down. The answers come back from the end of the chain.\n\n| Call on | Bigger than 5? | It returns |\n| --- | --- | --- |\n| `None` | base case | `0` |\n| `[9]` | yes | `1 + 0 = 1` |\n| `[2]` | no | `1` |\n| `[8]` | yes | `1 + 1 = 2` |\n\n- B counts every node. But 2 is not bigger than 5.\n- C stops after the first big value. But the calls go on to the end.\n- D is what the base case returns. The answer is what the first call returns.",
    "ref": "section 1 of `L16-notes.md`, \"`total`: the same shape\".",
    "code": ""
  },
  {
    "id": "l16-03",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "```\nhead\n[4] --> [1] --> None\n```\n\nThis function has no base case. What happens with `size(head)`?\n\n```python\ndef size(head):\n    return 1 + size(head.next)\n```",
    "options": [
      "It returns `2`.",
      "It returns `3`.",
      "It stops with `RecursionError`.",
      "It stops with `AttributeError: 'NoneType' object has no attribute 'next'`."
    ],
    "answer": 3,
    "exp": " The third call stands on `None`. It reads `None.next`, and `None` has no `next`.\n\n| Call | `head` is on | What happens |\n| --- | --- | --- |\n| 1 | `[4]` | calls `size` on `[1]` |\n| 2 | `[1]` | calls `size` on `None` |\n| 3 | `None` | reads `None.next`: `AttributeError` |\n\n- A is what you get with a base case: `if head is None: return 0`.\n- B counts `None` as a node.\n- C would need about 1,000 frames at once. Here the 3rd call, on `None`, fails first.",
    "ref": "\"Mistakes to avoid\" in `L16-notes.md`.",
    "code": ""
  },
  {
    "id": "l16-04",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "```\nhead\n[6] --> [4] --> [2] --> None\n```\n\nWhat does `show(head)` print?\n\n```python\ndef show(head):\n    if head is None:\n        return\n    show(head.next)\n    print(head.value)\n```",
    "options": [
      "6, then 4, then 2",
      "2, then 4, then 6",
      "Only 2",
      "Only 6"
    ],
    "answer": 1,
    "exp": " The recursive call comes **before** the `print`.\nSo each call waits until the rest of the chain is printed. Then it prints its own value.\n\n| Moment | What happens | Printed so far |\n| --- | --- | --- |\n| going up | the calls on `[6]`, `[4]` and `[2]` each call the next one, and wait | nothing |\n| the top | the call on `None` returns at once: base case | nothing |\n| coming down | the call on `[2]` prints 2 | 2 |\n| coming down | the call on `[4]` prints 4 | 2, 4 |\n| coming down | the call on `[6]` prints 6 | 2, 4, 6 |\n\n- A is what you get with `print` before the recursive call.\n- C forgets the calls on `[6]` and `[4]`. They print too, after their call returns.\n- D forgets that the call on `head.next` prints the rest of the chain.",
    "ref": "section 2 of `L16-notes.md`, \"Printing a chain backwards\".",
    "code": ""
  },
  {
    "id": "l16-05",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "```\nhead\n[6] --> [4] --> [2] --> None\n```\n\n`show(head)` runs. When the first `print` runs, how many frames of `show` are on the call\nstack?\n\n```python\ndef show(head):\n    if head is None:\n        return\n    show(head.next)\n    print(head.value)\n```",
    "options": [
      "1",
      "4",
      "3",
      "2"
    ],
    "answer": 2,
    "exp": " The call on `None` has already returned. Three frames are left:\n\n```\n            +-------------------------------+\n   top ->   | show, head on [2]    prints 2 |\n            +-------------------------------+\n            | show, head on [4]    waits    |\n            +-------------------------------+\n            | show, head on [6]    waits    |\n            +-------------------------------+\n```\n\n- A forgets the frames that wait. A call that has not finished keeps its frame.\n- B counts the frame for `None`. It has already left the stack.\n- D forgets the frame that prints. It is still on the stack while it prints.",
    "ref": "section 2 of `L16-notes.md`, \"Printing a chain backwards\".",
    "code": ""
  },
  {
    "id": "l16-06",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "`found` searches a sorted list, with no loop. It gives back `True` or `False`.\n\n```\nposition:  0   1   2   3   4   5   6\nnumbers:   3   8  11  19  26  33  40\n```\n\nThe first call is `found(numbers, 33, 0, 6)`. What is the **second** call?\n\n```python\ndef found(numbers, target, low, high):\n    if low > high:\n        return False\n    mid = (low + high) // 2\n    if numbers[mid] == target:\n        return True\n    if numbers[mid] < target:\n        return found(numbers, target, mid + 1, high)\n    return found(numbers, target, low, mid - 1)\n\nnumbers = [3, 8, 11, 19, 26, 33, 40]\n```",
    "options": [
      "`found(numbers, 33, 4, 6)`",
      "`found(numbers, 33, 3, 6)`",
      "`found(numbers, 33, 0, 2)`",
      "`found(numbers, 33, 5, 6)`"
    ],
    "answer": 0,
    "exp": " `mid` is `(0 + 6) // 2`, which is 3. `numbers[3]` is 19, smaller than 33.\nSo the search goes on in the right half, from `mid + 1` to `high`: from 4 to 6.\n\n| Call | `low` | `high` | `mid` | `numbers[mid]` |\n| --- | --- | --- | --- | --- |\n| first | 0 | 6 | 3 | 19: too small |\n| second | 4 | 6 | 5 | 33: found |\n\n- B keeps position 3. But 19 is already checked.\n- C searches the left half. But 33 is bigger than 19.\n- D skips position 4. Then 26 is never checked.",
    "ref": "section 3 of `L16-notes.md`, \"Binary search, recursively\".",
    "code": ""
  },
  {
    "id": "l16-07",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "In this version of `found`, the recursive calls have no `return` in front of them.\nWhat does the last line print?\n\n```python\ndef found(numbers, target, low, high):\n    if low > high:\n        return False\n    mid = (low + high) // 2\n    if numbers[mid] == target:\n        return True\n    if numbers[mid] < target:\n        found(numbers, target, mid + 1, high)\n    else:\n        found(numbers, target, low, mid - 1)\n\nnumbers = [2, 9, 14, 20, 27, 35, 41]\nprint(found(numbers, 35, 0, 6))\n```",
    "options": [
      "`True`",
      "`False`",
      "`None`",
      "`5`"
    ],
    "answer": 2,
    "exp": " The second call finds 35 and gives `True` back to the first call.\nBut the first call does not return it: there is no `return` in front of its call.\nIt reaches the end of the function, so it gives back `None`.\n\n| Call | `low` | `high` | `mid` | What happens |\n| --- | --- | --- | --- | --- |\n| first | 0 | 6 | 3 | 20 is too small: calls `found` on 4 to 6 |\n| second | 4 | 6 | 5 | 35 is found: returns `True` to the first call |\n| first, again | | | | does not return the `True`: gives back `None` |\n\n- A is what the code prints with `return` in front of each recursive call.\n- B thinks the lost `True` becomes `False`. But the first call ends with no `return`, so it\n  gives `None`.\n- D is the position of 35. This function gives back `True` or `False`.",
    "ref": "section 3 of `L16-notes.md`, \"Binary search, recursively\".",
    "code": ""
  },
  {
    "id": "l16-08",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "A recursive binary search looks for a number in a sorted list of 1,000,000 numbers.\nEach call searches only half as many numbers as the call before it.\n\nAt most, about how many frames are on the call stack at the same time?",
    "options": [
      "1,000,000",
      "20",
      "1,000",
      "500,000"
    ],
    "answer": 1,
    "exp": " Each call halves the range. After about 19 halvings, about 1 number is left.\nIts call is the 20th frame. So there are about 20 frames.\n\n| Frames | Numbers left to search |\n| --- | --- |\n| 1 | 1,000,000 |\n| 2 | 500,000 |\n| 3 | 250,000 |\n| ... | ... |\n| 20 | about 1 |\n\n- A is one frame for each number. But binary search drops half the numbers at each call.\n- C is Python's limit: about 1,000 frames. Binary search stays far below it.\n- D is the range after only one halving.",
    "ref": "section 3 of `L16-notes.md`, \"The depth\".",
    "code": ""
  },
  {
    "id": "l16-09",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "How many calls of `fib_memo` does `fib_memo(4, {})` make?\nCount every call: the first one, the base cases, and the calls that find their answer in\nthe memo.\n\n```python\ndef fib_memo(n, memo):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    result = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result\n\nprint(fib_memo(4, {}))  # -> 3\n```",
    "options": [
      "9",
      "5",
      "3",
      "7"
    ],
    "answer": 3,
    "exp": " Draw the call tree. Count the calls in the tree: 7.\n\n```\n                fib_memo(4)\n               /           \\\n        fib_memo(3)      fib_memo(2)\n        /         \\        in memo\n   fib_memo(2)  fib_memo(1)\n   /         \\\nfib_memo(1) fib_memo(0)\n```\n\nThe left side runs first. The first `fib_memo(2)` stores its answer in the memo.\nSo the second `fib_memo(2)` finds it there, and makes no new calls.\n`fib_memo(1)` and `fib_memo(0)` are base cases: they are never stored.\n\n- A counts the calls with no memo: 9. The second `fib_memo(2)` would then call\n  `fib_memo(1)` and `fib_memo(0)` again.\n- B counts one call for each `n`, from 4 down to 0. But `fib_memo(1)` runs twice, and the\n  second `fib_memo(2)` is a call too.\n- C is the value of `fib_memo(4, {})`, not the number of calls.",
    "ref": "section 4 of `L16-notes.md`, \"Remember each answer\".",
    "code": ""
  },
  {
    "id": "l16-10",
    "lesson": "L16",
    "src": "l16",
    "topic": "Recursion on Structures",
    "prompt": "`head` is a chain of 5,000 nodes. `while current:` means: `current` is not `None`.\nWhat happens with `length(head)` and `length_loop(head)`?\n\n```python\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)\n\ndef length_loop(head):\n    size = 0\n    current = head\n    while current:\n        size = size + 1\n        current = current.next\n    return size\n```",
    "options": [
      "Both give `5000`.",
      "`length` stops with `RecursionError`. `length_loop` gives `5000`.",
      "`length_loop` stops with `RecursionError`. `length` gives `5000`.",
      "Both stop with `RecursionError`."
    ],
    "answer": 1,
    "exp": " `length` needs one frame for each node, plus one for `None`: 5,001 frames.\nPython stops at about 1,000 frames, so `length` stops with `RecursionError`.\n`length_loop` makes no recursive call. It uses one frame for a chain of any length, and\nit counts all 5,000.\n\n| Function | Frames | Result |\n| --- | --- | --- |\n| `length` | 5,001 | `RecursionError` |\n| `length_loop` | 1 | `5000` |\n\n- A forgets the limit of about 1,000 frames.\n- C mixes up the two. A loop never gives `RecursionError`.\n- D forgets that the loop makes no recursive call.",
    "ref": "\"What each operation costs\", near the end of `L16-notes.md`.",
    "code": ""
  },
  {
    "id": "l17-01",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does this code print?\n\n```python\ndef add_bonus(marks):\n    marks.append(10)\n\nscores = [7, 8]\nadd_bonus(scores)\nprint(scores)\n```",
    "options": [
      "`[7, 8]`",
      "`[7, 8, 10]`",
      "`None`",
      "`[10, 7, 8]`"
    ],
    "answer": 1,
    "exp": " `marks` is a second name for the list `scores`. `append` changes that one list,\nso `scores` gets the 10.\n\n- A thinks the function works on a copy. It works on your list.\n- C: the function gives back `None`, but nothing stores it. `scores` is still the list.\n- D puts 10 at the front. `append` adds at the end.",
    "ref": "section 5 of `L09-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l17-02",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`word` holds `\"DOG\"`. Which line makes `word` hold `\"dog\"`?",
    "options": [
      "`word.lower()`",
      "`print(word.lower())`",
      "`word[0:3] = \"dog\"`",
      "`word = word.lower()`"
    ],
    "answer": 3,
    "exp": " A string cannot change. `lower` gives back a new string, and `word =` stores it.\n\n- A makes `\"dog\"`, but nothing stores it, so it is lost.\n- B prints `dog`, but `word` is still `\"DOG\"`.\n- C stops with a `TypeError`: you cannot change part of a string.",
    "ref": "section 6 of `L09-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l17-03",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "A stack is a Python list. Why is its top the **end** of the list?",
    "options": [
      "At the end, nothing moves: `append` and `pop()` are `O(1)`.",
      "Python stops with an error on `pop(0)`.",
      "At the end, the list stays sorted.",
      "At the front, `insert(0, x)` is `O(1)`, but it is harder to read."
    ],
    "answer": 0,
    "exp": " At the front, every other item moves one place: `insert(0, x)` and `pop(0)` are\n`O(n)`. At the end, nothing moves.\n\n- B: `pop(0)` works. It is only slow.\n- C: a stack keeps the order you pushed, not a sorted order.\n- D: `insert(0, x)` is `O(n)`, not `O(1)`.",
    "ref": "section 5 of `L09-notes.md`, \"What each operation costs\".",
    "code": ""
  },
  {
    "id": "l17-04",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "A bracket check reads `[{]}` from left to right. It pushes each opener. At each closer,\nit pops the top, and the two must be partners. What happens?",
    "options": [
      "It returns `True`: there are two openers and two closers.",
      "It stops at `}`, the last character: the stack is empty.",
      "It stops at `]`: the top is `{`, which is not the partner of `]`.",
      "It stops at the end: `[` is still on the stack."
    ],
    "answer": 2,
    "exp": " The check stops at the third character.\n\n| Character | What happens | Stack after |\n| --- | --- | --- |\n| `[` | an opener: push it | `[` |\n| `{` | an opener: push it | `[ {` |\n| `]` | a closer: pop the top, `{`. Not its partner | stop: `False` |\n\n- A counts the brackets. The order matters too.\n- B and D are the other two ways to fail: a closer meets an empty stack, or openers are\n  left at the end. Neither happens here: the check stops at `]`.",
    "ref": "section 3 of `L17-notes.md`, \"Matching brackets: three ways to fail\".",
    "code": ""
  },
  {
    "id": "l17-05",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "This question is about the call stack. It is not about what the code prints.\n\n```python\ndef wash():\n    print(\"wash\")        # <-- Python is running this line\n\ndef cook():\n    print(\"cook\")\n    wash()\n\ndef dinner():\n    cook()\n    print(\"eat\")\n\ndinner()\n```\n\nPython is running the marked line. Which frames are on the call stack? Do not count the\ncell's own code.",
    "options": [
      "Only `wash`",
      "Bottom `wash`, middle `cook`, top `dinner`",
      "Bottom `cook`, top `wash`: `dinner` has finished",
      "Bottom `dinner`, middle `cook`, top `wash`"
    ],
    "answer": 3,
    "exp": " `dinner` was called first, so it is at the bottom. It waits for `cook`, and `cook`\nwaits for `wash`, which runs now, at the top.\n\n```\n  top ->   | wash()     running now\n           | cook()     waiting for wash()\n           | dinner()   waiting for cook()\n```\n\n- A forgets the calls that wait.\n- B puts them upside down. The first call is at the bottom.\n- C: `dinner` has not finished. It still has to print `eat`.\n\nThe print order is a different thing: `cook`, `wash`, `eat`.",
    "ref": "section 3 of `L17-notes.md`, \"The call stack and the traceback\".",
    "code": ""
  },
  {
    "id": "l17-06",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "This code stops with an error. Here is the code, then the traceback.\n\n```python\ndef take(items):\n    return items.pop()\n\ndef take_two(items):\n    first = take(items)\n    second = take(items)\n    return first + second\n\nprint(take_two([5]))\n```\n\n```\nIndexError                                Traceback (most recent call last)\nCell In[1], line 9\n      6     second = take(items)\n      7     return first + second\n----> 9 print(take_two([5]))\n\nCell In[1], line 6, in take_two(items)\n      4 def take_two(items):\n      5     first = take(items)\n----> 6     second = take(items)\n      7     return first + second\n\nCell In[1], line 2, in take(items)\n      1 def take(items):\n----> 2     return items.pop()\n\nIndexError: pop from empty list\n```\n\nWhich line of `take_two` made the call that failed?",
    "options": [
      "Line 5",
      "Line 6",
      "Line 2",
      "Line 9"
    ],
    "answer": 1,
    "exp": " Read from the bottom of the screen. The error is in `take`, line 2. The `---->`\njust above it is in `take_two`: line 6 made that call.\n\n- A: the first call worked. It took the 5, and the list became empty.\n- C is inside `take`, not inside `take_two`.\n- D is where the program started: the `print` called `take_two`.",
    "ref": "section 3 of `L17-notes.md`, \"The call stack and the traceback\".",
    "code": ""
  },
  {
    "id": "l17-07",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`stack` is a stack. Its top is the end of the list. What does this code print?\n\n```python\nstack = []\nfor number in [4, 9, 2]:\n    stack.append(number)\ntop = stack.pop()\nstack.append(top * 3)\nprint(stack)\n```",
    "options": [
      "`[4, 9, 2, 6]`",
      "`[9, 2, 12]`",
      "`[4, 9, 6]`",
      "`[4, 9, 27]`"
    ],
    "answer": 2,
    "exp": " After the loop, the stack is `[4, 9, 2]`. `pop()` removes the top, 2. Then\n`2 * 3 = 6` goes on the top: `[4, 9, 6]`.\n\n- A forgets that `pop()` removes the 2.\n- B pops the bottom, 4, and pushes `4 * 3 = 12`.\n- D uses the new top, 9, in place of the popped value.",
    "ref": "section 3 of `L17-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l17-08",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`queue` is a queue on a `deque`: front on the left, back on the right. Which code reads\nthe person who is served next, and leaves them in the queue?",
    "options": [
      "`queue[-1]`",
      "`queue[0]`",
      "`queue.popleft()`",
      "`queue.pop()`"
    ],
    "answer": 1,
    "exp": " The next person served is at the front. `queue[0]` reads the front, and changes\nnothing.\n\n- A reads the back: the person who joined last.\n- C gives the front person too, but it also removes them.\n- D removes the person at the back.",
    "ref": "section 4 of `L17-notes.md`, \"A new example: the ticket office\".",
    "code": ""
  },
  {
    "id": "l17-09",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "A programmer wants a queue: the first to join is served first. `deque` is already\nimported. What does this code print?\n\n```python\nline = deque()\nfor name in [\"Kai\", \"Lu\", \"Max\"]:\n    line.append(name)\nwhile len(line) > 0:\n    print(line.pop())\n```",
    "options": [
      "Kai, then Lu, then Max",
      "Only Max",
      "Max, then Lu, then Kai",
      "Nothing: it stops with `IndexError`"
    ],
    "answer": 2,
    "exp": " `pop()` takes from the **back**, so the last to join is served first. The queue\nbecame a stack, and no error tells you. A queue needs `popleft()`.\n\n- A is what `popleft()` would print.\n- B stops after one turn. The loop runs while the line is not empty.\n- D: the loop stops when the line is empty, so `pop()` never runs on an empty line.",
    "ref": "section 4 of `L17-notes.md`, \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l17-10",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`deque` is already imported. What does this code print?\n\n```python\nline = deque([\"Ann\", \"Ben\", \"Cai\"])\nline.appendleft(\"Dev\")\nline.pop()\nfirst = line.popleft()\nprint(first, len(line))\n```",
    "options": [
      "`Dev 2`",
      "`Ann 2`",
      "`Dev 3`",
      "`Ben 2`"
    ],
    "answer": 0,
    "exp": " Follow the line, front on the left:\n\n| After | The line |\n| --- | --- |\n| `appendleft(\"Dev\")` | Dev, Ann, Ben, Cai |\n| `pop()` | Dev, Ann, Ben |\n| `popleft()` | Ann, Ben: it gives back Dev |\n\n- B puts Dev at the back: `appendleft` adds at the **front**.\n- C forgets that `popleft()` removes Dev from the line.\n- D reads `popleft()` as `pop()`, which takes from the back.",
    "ref": "section 4 of `L17-notes.md`, \"A new example: the ticket office\".",
    "code": ""
  },
  {
    "id": "l17-11",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`pop(0)` on a list is `O(n)`. `popleft()` on a `deque` is `O(1)`. Why?",
    "options": [
      "A `deque` keeps its items sorted.",
      "A `deque` keeps a copy of its first item.",
      "A list moves every other item one place. A `deque` is made of small linked",
      "`pop(0)` checks every item to find the first one."
    ],
    "answer": 2,
    "exp": " On a list, the items sit side by side. After `pop(0)`, each other item moves one\nplace left: `O(n)`. A `deque` is small blocks, linked one to the next. Taking the front\nmoves nothing: `O(1)`.\n\n- A: a `deque` keeps the order the items came in, not a sorted order.\n- B: a copy would not help. The other items would still have to move.\n- D: a list finds position 0 at once. The cost comes from the items that move.",
    "ref": "section 4 of `L17-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l17-12",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "A hash table has 8 slots. A key goes in the slot `hash % 8`. The key `\"tea\"` has the hash\n14, and the key `\"pen\"` has the hash 30. What happens?",
    "options": [
      "`\"pen\"` replaces `\"tea\"` in slot 6.",
      "`\"tea\"` goes in slot 14, and `\"pen\"` in slot 30.",
      "Python stops with a `KeyError`.",
      "Both go in slot 6. The table keeps both pairs, and compares the keys."
    ],
    "answer": 3,
    "exp": " `14 = 1 × 8 + 6` and `30 = 3 × 8 + 6`: both land in slot 6. This is a\n**collision**. The table keeps both pairs. To find one, it compares the key it looks for\nwith each key stored in slot 6.\n\n- A: a collision loses nothing. Only the **same** key replaces a value.\n- B forgets the `% 8`. There is no slot 14 or 30.\n- C: `KeyError` comes from reading a key that is not there.",
    "ref": "section 5 of `L17-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l17-13",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does this code print? `split()` cuts a string at the spaces, and gives back a list\nof words.\n\n```python\ncounts = {}\nfor word in \"to be or not to be\".split():\n    counts[word] = counts.get(word, 0) + 1\nprint(len(counts), counts[\"be\"])\n```",
    "options": [
      "`6 2`",
      "`4 1`",
      "`4 2`",
      "Nothing: it stops with `KeyError`."
    ],
    "answer": 2,
    "exp": " The words are `to`, `be`, `or`, `not`, `to`, `be`. There are 4 different words,\nso 4 keys. `be` comes twice.\n\n- A counts the words, not the keys.\n- B forgets that `be` comes back.\n- D: `.get(word, 0)` gives 0 for a new word, so no key is ever missing.",
    "ref": "section 5 of `L17-notes.md`, \"A new example: counting votes\".",
    "code": ""
  },
  {
    "id": "l17-14",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does this code print?\n\n```python\nnumbers = [5, 2, 7, 4]\ntarget = 9\nseen = set()\nfor value in numbers:\n    needed = target - value\n    if needed in seen:\n        print(needed, value)\n        break\n    seen.add(value)\n```",
    "options": [
      "`2 7`",
      "`5 4`",
      "`7 2`",
      "`2 7`, then `5 4`"
    ],
    "answer": 0,
    "exp": " Ask first, then remember:\n\n| `value` | `needed` | In `seen`? | `seen` afterwards |\n| --- | --- | --- | --- |\n| 5 | 4 | no | {5} |\n| 2 | 7 | no | {5, 2} |\n| 7 | 2 | **yes**: print `2 7`, and stop | |\n\n- B is a pair too, but the loop meets 7 before 4.\n- C prints `value` first. The code prints `needed` first.\n- D forgets the `break`.",
    "ref": "section 5 of `L17-notes.md`, \"Two-sum: ask first, then remember\".",
    "code": ""
  },
  {
    "id": "l17-15",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What happens when this code runs?\n\n```python\nseen = {}\nseen.add(\"Li\")\nprint(len(seen))\n```",
    "options": [
      "It prints `1`.",
      "It stops with `AttributeError`.",
      "It prints `0`.",
      "It stops with `TypeError: unhashable type`."
    ],
    "answer": 1,
    "exp": " `{}` is an empty **dictionary**, not an empty set. A dictionary has no `add`:\n`AttributeError: 'dict' object has no attribute 'add'`. Write `seen = set()`.\n\n- A is what `seen = set()` would print.\n- C: the code never reaches the `print`.\n- D: `\"Li\"` is a string, and a string can be a key.",
    "ref": "section 5 of `L17-notes.md`, \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l17-16",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "You want to put words together by their first letter: `\"ant\"` and `\"axe\"` together, and\n`\"bee\"` alone. What do you keep?",
    "options": [
      "A set of all the words",
      "A dictionary: each word → how many times it appears",
      "A list of the first letters",
      "A dictionary: each first letter → a list of words"
    ],
    "answer": 3,
    "exp": " This is the **group** pattern: a computed key, the first letter, gives a list of\nthe words that belong together.\n\n```python\n{\"a\": [\"ant\", \"axe\"], \"b\": [\"bee\"]}\n```\n\n- A is the **seen** pattern. It keeps each word once, but not in groups.\n- B is the **count** pattern.\n- C loses the words.",
    "ref": "section 5 of `L17-notes.md`, \"The four patterns\".",
    "code": ""
  },
  {
    "id": "l17-17",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does this code print?\n\n```python\n# head\n# [2] --> [7] --> [1] --> [4] --> None\n\nprint(head.next.next.next.value)\n```",
    "options": [
      "`7`",
      "`1`",
      "`4`",
      "Nothing: it stops with `AttributeError`."
    ],
    "answer": 2,
    "exp": " Read the dots from left to right. `head.next` is `[7]`, `head.next.next` is `[1]`,\nand `head.next.next.next` is `[4]`.\n\n- A follows one arrow only.\n- B follows two arrows: one too few.\n- D follows four arrows, to `None`. Three arrows reach `[4]`.",
    "ref": "section 6 of `L17-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l17-18",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does `contains(head, 5)` return?\n\n```python\n# head\n# [2] --> [5] --> [9] --> None\n\ndef contains(head, value):\n    current = head\n    while current is not None:\n        if current.value == value:\n            return True\n        else:\n            return False\n        current = current.next\n```",
    "options": [
      "`False`",
      "`True`",
      "`None`",
      "Nothing: the loop never ends."
    ],
    "answer": 0,
    "exp": " On the first node, 2 is not 5, so the `else` returns `False` at once. The function\nnever reaches `[5]`. `return False` belongs **after** the loop, once every node has said\nno.\n\n- B is what the right function returns.\n- C: every path through the loop returns `True` or `False`.\n- D: the function returns on the first turn, so the loop cannot go on.",
    "ref": "section 6 of `L17-notes.md`, \"A function on a chain\".",
    "code": ""
  },
  {
    "id": "l17-19",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "A chain and a Python list hold the same `n` values. You know the chain only by its\n`head`. Which job has a time complexity of `O(n)` on the chain, but `O(1)` on the list?",
    "options": [
      "Read the value at position `i`.",
      "Remove the first value.",
      "Read the first value.",
      "Print every value."
    ],
    "answer": 0,
    "exp": " A chain has no index: position `i` is `i` arrows from the head. A list\ncalculates where position `i` is: `O(1)`.\n\n- B is the other way round. Removing the head is `O(1)` on a chain, with\n  `head = head.next`. On a list, `pop(0)` is `O(n)`.\n- C is `O(1)` on both: `head.value`, or `items[0]`.\n- D is `O(n)` on both: there are `n` values to print.",
    "ref": "section 6 of `L17-notes.md`, \"What each operation costs\".",
    "code": ""
  },
  {
    "id": "l17-20",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "After the loop, where is `head`?\n\n```python\n# head\n# [7] --> [4] --> None\n\nwhile head is not None:\n    print(head.value)\n    head = head.next\n```",
    "options": [
      "On `[7]`",
      "On `[4]`",
      "It stops with `AttributeError` before the end.",
      "`head` is `None`: nothing holds the chain any more."
    ],
    "answer": 3,
    "exp": " The loop moves `head` itself, one node each turn, until it is `None`. Nothing else\npoints at `[7]`, so the chain is lost. Walk with `current = head`.\n\n- A thinks `head` stays on `[7]`. The loop moves `head` itself.\n- B stops one node too early: the loop goes on while `head` is a node.\n- C: the loop stops when `head` is `None`, before it reads `.value`.",
    "ref": "section 6 of `L17-notes.md`, \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l17-21",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`current` is on `[2]`. `new` is a new node holding 5.\n\n```python\n# head\n# [8] --> [2] --> [7] --> None\n#         current\n\nnew = Node(5)\n```\n\nWhich two lines, in this order, make the chain `[8] --> [2] --> [5] --> [7] --> None`?",
    "options": [
      "`current.next = new`, then `new.next = current.next`",
      "`new.next = current.next`, then `current.next = new`",
      "`new.next = current`, then `current.next = new`",
      "`current.next = new`, then `new.next = None`"
    ],
    "answer": 1,
    "exp": " First, `[5]` holds on to `[7]`. Then `[2]` points at `[5]`.\n\n- A: after the first line, `current.next` is already `[5]`. So `[5]` points at itself,\n  and nothing holds `[7]` any more.\n- C points `[5]` back at `[2]`: the chain goes round and round.\n- D cuts the chain after `[5]`: `[7]` is lost.",
    "ref": "section 7 of `L17-notes.md`, \"Insert at the head, and in the middle\".",
    "code": ""
  },
  {
    "id": "l17-22",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "```python\n# head\n# [9] --> [5] --> [6] --> [2] --> None\n```\n\nYou want to delete `[6]` with one line: `current.next = current.next.next`. Which node\nmust `current` be on?",
    "options": [
      "`[9]`",
      "`[6]`",
      "`[2]`",
      "`[5]`"
    ],
    "answer": 3,
    "exp": " To change an arrow, stand on the node before. On `[5]`, `current.next` is `[6]`,\nand `current.next.next` is `[2]`. So `[5]` now points past `[6]`:\n\n```\nhead\n[9] --> [5] --> [2] --> None\n```\n\n- A stands two nodes before `[6]`. From `[9]`, the line deletes `[5]`.\n- B stands on the target. It deletes `[2]`, the node after `[6]`.\n- C: `current.next` is `None`, so `current.next.next` stops with `AttributeError`.",
    "ref": "section 7 of `L17-notes.md`, \"Delete\".",
    "code": ""
  },
  {
    "id": "l17-23",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`to_list(head)` gives the values of the chain as a list. What does this code print?\n\n```python\n# head\n# [4] --> [1] --> [8] --> None\n\ndef reverse(head):\n    previous = None\n    current = head\n    while current:\n        temp = current.next\n        current.next = previous\n        previous = current\n        current = temp\n    return previous\n\nreverse(head)\nprint(to_list(head))\n```",
    "options": [
      "`[8, 1, 4]`",
      "`[4, 1, 8]`",
      "`[4]`",
      "`[]`"
    ],
    "answer": 2,
    "exp": " `reverse` turns every arrow, and returns the new head, `[8]`. But nothing stores\nit. `head` is still on `[4]`, which now points at `None`:\n\n```\n                head\n[8] --> [1] --> [4] --> None\n```\n\nWrite `head = reverse(head)`.\n\n- A is what `head = reverse(head)` would print.\n- B thinks the chain did not change. Every arrow turned.\n- D: `head` is still on a node, `[4]`.",
    "ref": "section 7 of `L17-notes.md`, \"Reverse, traced\".",
    "code": ""
  },
  {
    "id": "l17-24",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "The loop condition tests `fast.next` before `fast`. What happens?\n\n```python\n# head\n# [6] --> [3] --> None\n\nslow = head\nfast = head\nwhile fast.next and fast:\n    slow = slow.next\n    fast = fast.next.next\nprint(slow.value)\n```",
    "options": [
      "It prints `6`.",
      "It prints `3`.",
      "The loop never ends.",
      "It stops with `AttributeError`."
    ],
    "answer": 3,
    "exp": " Turn 1: `slow` moves to `[3]`, and `fast` moves to `None`. Then the condition reads\n`fast.next` first, but `fast` is `None`: `AttributeError: 'NoneType' object has no\nattribute 'next'`. Write `while fast and fast.next:`.\n\n- A thinks the loop never runs. It runs once: at the start, `fast.next` is `[3]`.\n- B is what the right condition prints.\n- C: `fast` moves two nodes each turn, so it reaches the end.",
    "ref": "section 7 of `L17-notes.md`, \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l17-25",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does this code print?\n\n```python\n# head\n# [5] --> [3] --> [9] --> [2] --> [7] --> [4] --> [8] --> None\n\nslow = head\nfast = head\nwhile fast and fast.next:\n    slow = slow.next\n    fast = fast.next.next\nprint(slow.value)\n```",
    "options": [
      "`2`",
      "`9`",
      "`7`",
      "It stops with `AttributeError`."
    ],
    "answer": 0,
    "exp": " Write one row for each turn:\n\n| Turn | `slow` is on | `fast` is on |\n| --- | --- | --- |\n| start | `[5]` | `[5]` |\n| 1 | `[3]` | `[9]` |\n| 2 | `[9]` | `[7]` |\n| 3 | `[2]` | `[8]`: its `next` is `None`, so the loop stops |\n\nThe chain has 7 nodes, and `[2]` is the fourth: the middle.\n\n- B stops one turn too early.\n- C is where `fast` was on turn 2.\n- D: `fast and fast.next` checks `fast` first, so the loop never reads `.next` on\n  `None`.",
    "ref": "section 7 of `L17-notes.md`, \"Slow and fast pointers\".",
    "code": ""
  },
  {
    "id": "l17-26",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "```python\ndef build(n):\n    if n == 1:\n        return 3\n    return build(n - 1) + 2\n\nprint(build(4))  # -> 9\n```\n\n`build(4)` calls `build(3)`, which calls `build(2)`, and so on. Which call is the\n**first** to return its value?",
    "options": [
      "`build(4)`",
      "`build(1)`",
      "`build(2)`",
      "They all return at the same time."
    ],
    "answer": 1,
    "exp": " The last call made returns first. `build(4)`, `build(3)` and `build(2)` each wait\nfor the call they made. `build(1)` is the base case: it returns 3 at once. Then each\nwaiting frame uses that value, coming down.\n\n| Call | Returns |\n| --- | --- |\n| `build(1)`, first | 3: base case |\n| `build(2)` | `3 + 2 = 5` |\n| `build(3)` | `5 + 2 = 7` |\n| `build(4)`, last | `7 + 2 = 9` |\n\n- A is the first call made, so it is the **last** to return.\n- C waits for `build(1)`.\n- D: each frame needs the value of the one above it, so they return one by one.",
    "ref": "section 8 of `L17-notes.md`, \"A new example: multiply by adding\".",
    "code": ""
  },
  {
    "id": "l17-27",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`steps(n)` is correct: it gives back `n`. What happens with `steps(5000)`?\n\n```python\ndef steps(n):\n    if n == 0:\n        return 0\n    return 1 + steps(n - 1)\n\nprint(steps(5000))\n```",
    "options": [
      "It prints `5000`.",
      "It prints `0`.",
      "It stops with `RecursionError`.",
      "It never stops."
    ],
    "answer": 2,
    "exp": " `steps(5000)` needs 5,001 frames at the same time. Python stops at about 1,000\nframes: `RecursionError: maximum recursion depth exceeded`. A correct function can stop\ntoo, when the input is big.\n\n- A forgets the limit. With a small number, such as `steps(50)`, it prints that number: 50.\n- B is the base case's value. The calls never reach it.\n- D: Python stops the calls at about 1,000 frames.",
    "ref": "section 8 of `L17-notes.md`, \"Two ways recursion goes wrong\".",
    "code": ""
  },
  {
    "id": "l17-28",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "`product(numbers)` multiplies all the numbers of a list: `product([2, 3, 4])` should give\n`24`. What must the base case return?\n\n```python\ndef product(numbers):\n    if len(numbers) == 0:\n        return ___\n    return numbers[0] * product(numbers[1:])\n```",
    "options": [
      "`1`",
      "`0`",
      "`None`",
      "`numbers[0]`"
    ],
    "answer": 0,
    "exp": " The empty list must not change the product, and multiplying by 1 changes nothing:\n`2 * 3 * 4 * 1 = 24`. For a sum, the base case is 0, as in `sum_list`.\n\n- B makes every product 0: `4 * 0 = 0`, and every waiting frame then gets 0 too.\n- C stops with a `TypeError`: `4 * None` is not a number.\n- D stops with `IndexError`: an empty list has no `numbers[0]`.",
    "ref": "section 8 of `L17-notes.md`, \"A new example: multiply by adding\".",
    "code": ""
  },
  {
    "id": "l17-29",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "The **deepest point** is the moment with the most frames on the call stack.\n\n```python\ndef halves(n):\n    if n <= 1:\n        return 0\n    return 1 + halves(n // 2)\n\nprint(halves(100))  # -> 6\n```\n\nAt the deepest point, how many frames of `halves` are on the call stack?",
    "options": [
      "6",
      "1",
      "100",
      "7"
    ],
    "answer": 3,
    "exp": " The calls are `halves(100)`, `halves(50)`, `halves(25)`, `halves(12)`, `halves(6)`,\n`halves(3)` and `halves(1)`. Each one waits for the next, so all 7 frames are there when\n`halves(1)` runs.\n\n- A is the value returned. The base case's frame counts too.\n- B forgets the calls that wait.\n- C: `n` is halved each time, not reduced by 1.",
    "ref": "section 8 of `L17-notes.md`, \"A new example: multiply by adding\".",
    "code": ""
  },
  {
    "id": "l17-30",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does `check(head)` give back?\n\n```python\n# head\n# [7] --> [4] --> [1] --> [8] --> None\n\ndef check(head):\n    if head is None:\n        return 0\n    if head.value % 2 == 0:\n        return 1 + check(head.next)\n    return check(head.next)\n```",
    "options": [
      "`12`",
      "`2`",
      "`4`",
      "`1`"
    ],
    "answer": 1,
    "exp": " It counts the even values. Each frame adds 1 for an even value, and 0 otherwise.\n4 and 8 are even. For 7, 4, 1, 8, then `None`: `0 + 1 + 0 + 1 + 0 = 2`.\n\n- A adds the even values, `4 + 8`, in place of counting them.\n- C counts every node.\n- D stops at the first even value.",
    "ref": "section 9 of `L17-notes.md`, \"On a chain, traced\".",
    "code": ""
  },
  {
    "id": "l17-31",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "The two recursive calls have no `return` in front of them. What does this code print?\n\n```python\ndef search(numbers, target, low, high):\n    if low > high:\n        return -1\n    mid = (low + high) // 2\n    if numbers[mid] == target:\n        return mid\n    if numbers[mid] < target:\n        search(numbers, target, mid + 1, high)\n    else:\n        search(numbers, target, low, mid - 1)\n\nprint(search([1, 4, 6, 9, 12], 9, 0, 4))\n```",
    "options": [
      "`3`",
      "`-1`",
      "`2`",
      "`None`"
    ],
    "answer": 3,
    "exp": " The first call has `mid = 2`, and `6 < 9`, so it calls `search` on 3 and 4. That\ncall finds 9 and returns 3, but the first call does not return it. The first call\nreaches its end with no `return`, so it gives back `None`.\n\n- A is what the code prints with `return` in front of each recursive call.\n- B: 9 is in the list, so no call reaches `low > high`.\n- C is the first call's `mid`. The first call returns nothing.",
    "ref": "section 9 of `L17-notes.md`, \"What you must know\".",
    "code": ""
  },
  {
    "id": "l17-32",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "```python\ndef fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(5))  # -> 5\n```\n\nWhile `fib(5)` runs, how many times is `fib(3)` called?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answer": 1,
    "exp": " `fib(5)` calls `fib(4)` and `fib(3)`. Then `fib(4)` calls `fib(3)` and `fib(2)`.\nSo `fib(3)` is called twice: `fib` forgets its answers.\n\n```\n             fib(5)\n           /        \\\n      fib(4)        fib(3)\n      /     \\\n  fib(3)   fib(2)\n```\n\n- A is how many times `fib_memo` computes it.\n- C is how many times `fib(2)` is called.\n- D is the value of `fib(5)`.",
    "ref": "section 9 of `L17-notes.md`, \"Fibonacci and the memo\".",
    "code": ""
  },
  {
    "id": "l17-33",
    "lesson": "L17",
    "src": "l17",
    "topic": "MCQ2 Revision",
    "prompt": "What does this code print?\n\n```python\ndef fib_memo(n, memo):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    result = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result\n\nmemo = {}\nfib_memo(4, memo)\nprint(memo)\n```",
    "options": [
      "`{2: 1, 3: 2, 4: 3}`",
      "`{0: 0, 1: 1, 2: 1, 3: 2, 4: 3}`",
      "`{4: 3}`",
      "`{}`"
    ],
    "answer": 0,
    "exp": " Each call stores its answer in `memo` before it returns. `fib_memo(2)` finishes\nfirst, then `fib_memo(3)`, then `fib_memo(4)`. The base cases return at\n`if n <= 1`, before the line that stores, so 0 and 1 are never stored.\n\n- B stores the base cases too. They return before `memo[n] = result`.\n- C forgets the calls inside: each one stores its own answer.\n- D thinks the function works on a copy. `memo` inside is a second name for the same\n  dictionary.",
    "ref": "section 9 of `L17-notes.md`, \"Fibonacci and the memo\".",
    "code": ""
  }
];
