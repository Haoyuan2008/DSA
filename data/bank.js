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
      "Look at each card from left to right. Stop at the first ace. If there is no ace, say \"no ace\".",
      "Keep guessing numbers at random until you find the right one.",
      "Any program written in Python."
    ],
    "answer": 1,
    "exp": " An algorithm has steps anyone can follow **exactly**, it **always finishes**, and it is\n**correct** for every valid input. A needs judgement (\"tastes good\"). C may never finish. D is\nwrong because code is only one way to write an algorithm down, and a program can be wrong or\nnever finish.",
    "ref": "L01 notes, section 3.",
    "code": ""
  },
  {
    "id": "l09-01",
    "lesson": "L01",
    "src": "l09",
    "topic": "Algorithms & Data Structures",
    "prompt": "You play the guessing game: I think of a number between 1 and 1,000,000. You cut the range\nin half with each guess. In the worst case, about how many guesses do you need?",
    "options": [
      "1,000,000",
      "500,000",
      "20",
      "1,000"
    ],
    "answer": 2,
    "exp": " Each guess throws away half of the numbers that are left. 1,000,000 halves down to 1\nin about 20 steps. Guessing one number at a time needs up to 1,000,000 guesses.",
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
    "exp": " C describes an **algorithm**, not a data structure. The two work together: halving\nonly works because the numbers are **in order**, and the order is the data structure.",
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
    "prompt": "Count one operation each time a line inside the function runs. The `for` line itself does not\ncount. **In the worst case**, how many operations does `count_big` do on a list of `n` numbers?\n\n```python\ndef count_big(numbers):\n    count = 0\n    for number in numbers:\n        if number > 10:\n            count = count + 1\n    return count\n```",
    "options": [
      "`n + 2`",
      "`2n`",
      "`n² + 2`",
      "`2n + 2`"
    ],
    "answer": 3,
    "exp": " `count = 0` and `return count` run once each: 2. The `if` line runs once per item: `n`.\nIn the worst case every number is bigger than 10, so `count = count + 1` also runs `n` times.\nTotal: `2n + 2`. That is still `O(n)`.",
    "ref": "L02 notes, sections 2 and 4.",
    "code": ""
  },
  {
    "id": "l05-03",
    "lesson": "L02",
    "src": "l05",
    "topic": "Complexity & Big-O",
    "prompt": "What is the time complexity of `halvings_for_each`?\n\n```python\ndef halvings_for_each(numbers):\n    steps = 0\n    for number in numbers:\n        size = len(numbers)\n        while size > 1:\n            size = size // 2\n            steps = steps + 1\n    return steps\n```",
    "options": [
      "`O(log n)`",
      "`O(n)`",
      "`O(n log n)`",
      "`O(n²)`"
    ],
    "answer": 2,
    "exp": " The inner `while` loop halves `size`: `log n` turns. It sits **inside** a loop over `n`\nitems, and nested loops multiply: `n × log n`.\n\nCompare: a loop over `n` items, **then** a halving loop after it, is `n + log n`, so `O(n)`.\nInside multiplies. After adds.",
    "ref": "L02 notes, sections 7 and 8.",
    "code": ""
  },
  {
    "id": "l05-04",
    "lesson": "L02",
    "src": "l05",
    "topic": "Complexity & Big-O",
    "prompt": "What is the **space** complexity of `squares`, the extra memory it uses?\n\n```python\ndef squares(numbers):\n    result = []\n    for number in numbers:\n        result.append(number * number)\n    return result\n```",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(log n)`",
      "`O(n²)`"
    ],
    "answer": 1,
    "exp": " `result` grows by one item for each item of `numbers`, so it holds `n` items at the end.\nThe time is `O(n)` too, but time and space are two separate questions.",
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
    "exp": " The input is 10 times bigger, and `O(n²)` squares that: `10² = 100` times more\noperations. So `100 × 100 = 10,000`. An `O(n)` function would do only 10 times more.\n\nBig-O tells you how the **work** grows, never how many seconds it takes: the seconds depend\non the computer.",
    "ref": "L02 notes, sections 1 and 7.",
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
    "exp": " The loop stops at the first negative number. With no negative number, it looks at all\n`n` items, then returns `False`. A is the **best** case, not the worst.",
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
    "exp": " Drop the constant factor `4`. Keep only the fastest-growing term: `n` grows, `7` does\nnot. So `4n + 7` is `O(n)`.",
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
    "exp": " There is a loop inside a loop, but the inner loop always runs **3** times. Count the\nturns: `3 × n`. Drop the `3`: `O(n)`. A nested loop is `O(n²)` only when both loops grow\nwith `n`.",
    "ref": "L09 notes, section 4, \"Reading loops\".",
    "code": ""
  },
  {
    "id": "l09-05",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "A function has a loop over `n` items. **Inside** that loop, there is a halving loop: it\nhalves a number until it reaches 1. What is the time complexity of the function?",
    "options": [
      "`O(n log n)`",
      "`O(log n)`",
      "`O(n)`",
      "`O(n²)`"
    ],
    "answer": 0,
    "exp": " The outer loop runs `n` times. Each time, the halving loop runs about `log n` times.\nA loop inside a loop **multiplies**: `n × log n`.",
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
    "exp": " The function makes one variable, `result`, whatever the size of the list. The input\nlist does not count: you were given it. The **time** is `O(n)`, but the **space** is `O(1)`.",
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
    "exp": " `O(n)`: double the input, and the work doubles. A is `O(1)`, B is `O(log n)`, and D\nis `O(n²)`.",
    "ref": "L09 notes, section 4, the table of the five runtimes.",
    "code": ""
  },
  {
    "id": "l09-08",
    "lesson": "L02",
    "src": "l09",
    "topic": "Complexity & Big-O",
    "prompt": "Someone says: \"`contains` is `O(n)`.\" They do not say best, worst or average case. Which\ncase do they mean?",
    "options": [
      "The best case",
      "The average case",
      "All three cases at once",
      "The worst case"
    ],
    "answer": 3,
    "exp": " When no case is named, we mean the **worst** case. It is a promise: the code is never\nslower than this.",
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
    "prompt": "What is the time complexity of `total_of_rests`?\n\n```python\ndef total_of_rests(numbers):\n    total = 0\n    for i in range(len(numbers)):\n        rest = numbers[i:]\n        total = total + len(rest)\n    return total\n```",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(n log n)`",
      "`O(n²)`"
    ],
    "answer": 3,
    "exp": " It looks like one loop, but `numbers[i:]` is a **slice**, and a slice copies its items.\nThe slices copy `n`, then `n - 1`, and so on down to 1 item: about `n² / 2` copies in total.",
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
    "exp": " `mark = mark + 1` changes the name `mark`, not the list. A loop over items cannot change\nthe list. To change it, loop over the positions: `marks[i] = marks[i] + 1`.",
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
    "exp": " `a[:]` is a full slice, so `b` is a **new** list, a copy. Changing `b` does not change\n`a`. With `b = a` instead, both names would show `[3, 1, 2, 4]`: one list, two names.",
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
    "exp": " `pop(0)` removes the **first** item. Every other item then moves one place left. That\nis `n - 1` moves: `O(n)`. `pop()` with no position removes the last item, and nothing\nmoves: `O(1)`.",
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
    "exp": " `len(items)` is 4. The positions are 0, 1, 2 and 3, so the last position is\n`4 - 1 = 3`. `items[3]` is `8`. `items[4]` would be an `IndexError`.",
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
    "exp": " `a[:]` is a full slice: it makes a **copy**. So `b` is a different list, and\n`append` changes only `b`. With `b = a`, the answer would be `[1, 2, 3]`.",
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
    "exp": " The loop reads position 0: a `3`, so it removes it. The list is now `[3, 5]`. The\nsecond `3` moved to position 0, but the loop goes on to position 1 and reads `5`. So it\nnever sees the second `3`. Do not remove items from a list while you loop over it.",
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
    "exp": " Read it from the inside out. First `ord(\"a\")`: 97. Then `+ 2`: 99. Then `chr(99)`, the\ncharacter for 99, which is `c`. The letters follow each other with no gaps, so you can do arithmetic with them.",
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
    "exp": " `split(\"-\")` cuts the string at each `-` and gives back a **list** of 3 strings:\n`[\"2026\", \"11\", \"07\"]`. Position 1 is `\"11\"`. The `-` signs are not in the list.",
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
    "exp": " Reading one position is `O(1)`, as on a list. The others read the whole string, and\n`upper` and `replace` also build a new one: `O(n)`.",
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
    "exp": " A string is **immutable**: it cannot change. You cannot change one character. Build\na new string instead: `word = \"C\" + word[1:]`.",
    "ref": "L09 notes, section 6.",
    "code": ""
  },
  {
    "id": "l09-14",
    "lesson": "L04",
    "src": "l09",
    "topic": "Strings",
    "prompt": "You build a string of `n` characters. Which way costs `O(n)`?",
    "options": [
      "Put the characters in a list, then call `\"\".join(...)` once",
      "Add each character with `result = result + letter`",
      "Add each character at the front of a list with `insert(0, letter)`",
      "Cut the first character off with `text = text[1:]` on each turn"
    ],
    "answer": 0,
    "exp": " `join` copies each character once: `O(n)`. B copies the whole string on every `+`,\nand C and D move or copy everything on every turn: all three are `O(n²)`.",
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
    "exp": " `split()` cuts the string at each space and gives back a **list** of words:\n`[\"I\", \"like\", \"green\", \"tea\"]`. The list holds 4 words. 16 is the number of characters in\nthe string.",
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
    "exp": " `\"x\"` is at position 0, so `find` gives back `0`. In an `if`, `0` counts as **false**,\nso the code prints `no`, even though `\"x\"` is there. Always compare with `-1`:\n`if text.find(\"x\") != -1:`.",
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
    "exp": " Compare each pair of neighbours, from left to right:\n\n| Pair | Values | Action | The list after |\n| --- | --- | --- | --- |\n| 0 and 1 | 4 and 2 | swap | 2, 4, 5, 1 |\n| 1 and 2 | 4 and 5 | keep | 2, 4, 5, 1 |\n| 2 and 3 | 5 and 1 | swap | 2, 4, 1, 5 |\n\nB stops after one swap. C is the finished sort. D is selection sort's first pass.",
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
    "exp": " The smallest value is `1`, at position 3. Selection sort swaps it with the item at\nposition 0, the `9`. Nothing else moves. A is bubble sort's first pass. D is the finished\nsort.",
    "ref": "L09 notes, section 7.",
    "code": ""
  },
  {
    "id": "l09-19",
    "lesson": "L05",
    "src": "l09",
    "topic": "Selection & Bubble Sort",
    "prompt": "Selection sort runs on a list of 10 items. What is the **largest** number of swaps it can\nmake?",
    "options": [
      "1",
      "9",
      "45",
      "100"
    ],
    "answer": 1,
    "exp": " Selection sort makes at most one swap per pass, and there are `n - 1` passes: 9.\nThat is its one strength. Bubble sort can make up to `n(n - 1) / 2` swaps: 45.",
    "ref": "L09 notes, section 7.",
    "code": ""
  },
  {
    "id": "l09-20",
    "lesson": "L05",
    "src": "l09",
    "topic": "Selection & Bubble Sort",
    "prompt": "`bubble_sort(numbers)` sorts the list **in place**, like the one in the L05 notes. What does\nthis code print?\n\n```python\nnumbers = [3, 1, 2]\nnumbers = bubble_sort(numbers)\nprint(numbers)\n```",
    "options": [
      "`[1, 2, 3]`",
      "`[3, 1, 2]`",
      "`[3, 2, 1]`",
      "`None`"
    ],
    "answer": 3,
    "exp": " An in-place sort changes the list and gives back `None`. The second line stores that\n`None` in `numbers`, and the sorted list is lost. Call the sort alone on its line:\n`bubble_sort(numbers)`.",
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
    "prompt": "Which of these sorts is **not** stable?",
    "options": [
      "Selection sort",
      "Bubble sort",
      "`sorted()`",
      "`.sort()`"
    ],
    "answer": 0,
    "exp": " Selection sort swaps two items that can be far apart, so an item can jump over an\nequal one. Bubble sort only swaps two neighbours when the left one is **bigger**, so equal\nitems never pass each other. Python's `sorted()` and `.sort()` are stable.",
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
    "exp": " `.sort()` sorts the list in place and gives back `None`, like the sorts you wrote.\nWrite `scores.sort()` alone, or `in_order = sorted(scores)`.",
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
    "exp": " `sorted()` and `.sort()` are `O(n log n)`, even in the worst case, and they are\nstable. Selection sort and bubble sort are `O(n²)`. On 1,000 items, that is about 10,000 steps against\nabout 500,000.",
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
    "exp": " `return -1` is **inside** the loop. At position 0, `4` is not `9`, so the `else` runs\nand the function returns `-1` at once. It never reaches position 1. `return -1` must go\n**after** the loop.",
    "ref": "L09 notes, section 9.",
    "code": ""
  },
  {
    "id": "l09-25",
    "lesson": "L07",
    "src": "l09",
    "topic": "Linear & Binary Search",
    "prompt": "Linear search stops at the first match. This is the **early exit**. What does it change?",
    "options": [
      "The best case gets better. The worst case is still `O(n)`",
      "The worst case becomes `O(1)`",
      "Linear search becomes `O(log n)`",
      "Nothing at all"
    ],
    "answer": 0,
    "exp": " With the early exit, a target in the first position takes 1 comparison. But a target\nin the last position, or not in the list, still takes `n`. So the search is faster in\npractice, and still `O(n)`.",
    "ref": "L09 notes, section 9.",
    "code": ""
  },
  {
    "id": "l09-26",
    "lesson": "L07",
    "src": "l09",
    "topic": "Linear & Binary Search",
    "prompt": "Binary search runs on `[2, 5, 8, 12, 16, 23, 38, 45, 56, 67]` and looks for `23`. How many\nvalues does it compare with `23`?",
    "options": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answer": 2,
    "exp": "| `low` | `high` | `mid` | `numbers[mid]` | What happens |\n| --- | --- | --- | --- | --- |\n| 0 | 9 | 4 | 16 | too small: `low = 5` |\n| 5 | 9 | 7 | 45 | too big: `high = 6` |\n| 5 | 6 | 5 | 23 | found: return `5` |\n\nLinear search would need 6 comparisons.",
    "ref": "L09 notes, section 9.",
    "code": ""
  },
  {
    "id": "l09-27",
    "lesson": "L07",
    "src": "l09",
    "topic": "Linear & Binary Search",
    "prompt": "A list of 1,000,000 items is **not sorted**. You will search it only **once**. What is the\nbest choice?",
    "options": [
      "Sort it with `sorted()`, then use binary search",
      "Use linear search",
      "Use binary search at once, with no sort",
      "Sort it with selection sort, then use binary search"
    ],
    "answer": 1,
    "exp": " One linear search costs at most 1,000,000 comparisons. Sorting costs about\n20,000,000 steps, more than the search it saves. C gives wrong answers on an unsorted list.\nSort once, search many: sorting first is only worth it when you search many times.",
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
    "prompt": "`remove_value` is the function from the L08 notes. What are the first two items of\n`numbers` after this code?\n\n```python\nnumbers = [2, 9, 2, 4]\nlength = remove_value(numbers, 2)\n```",
    "options": [
      "`2, 9`",
      "`4, 9`",
      "`2, 2`",
      "`9, 4`"
    ],
    "answer": 3,
    "exp": " `fast` reads every value. Each value that is not `2` is copied to position `slow`,\nthen `slow` moves on. `9` goes to position 0 and `4` goes to position 1. `length` is `2`:\nthe answer is `numbers[0]` and `numbers[1]`. The kept values stay in their order.",
    "ref": "L09 notes, section 10.",
    "code": ""
  },
  {
    "id": "l09-29",
    "lesson": "L08",
    "src": "l09",
    "topic": "Two Pointers",
    "prompt": "`find_pair_sorted` is the function from the L08 notes. What does this code print?\n\n```python\nprint(find_pair_sorted([1, 3, 4, 6, 9], 7))\n```",
    "options": [
      "`(1, 6)`",
      "`(3, 4)`",
      "`None`",
      "`(0, 3)`"
    ],
    "answer": 0,
    "exp": "| `left` | `right` | Values | Sum | Move |\n| --- | --- | --- | --- | --- |\n| 0 | 4 | 1 + 9 | 10 | too big: `right` down |\n| 0 | 3 | 1 + 6 | 7 | found |\n\n`3 + 4` is also 7, but the walk finds `(1, 6)` first. D gives positions: the function\ngives back **values**.",
    "ref": "L09 notes, section 10.",
    "code": ""
  },
  {
    "id": "l09-30",
    "lesson": "L08",
    "src": "l09",
    "topic": "Two Pointers",
    "prompt": "Two pointers uses two indexes, but it is still `O(n)`, not `O(n²)`. Why?",
    "options": [
      "The pointers jump over half of the list on each turn",
      "The list is always sorted",
      "Each turn moves at least one pointer, and each pointer moves one way only",
      "Python runs the two pointers at the same time"
    ],
    "answer": 2,
    "exp": " `left` only goes up and `right` only goes down. Together they cross the `n`\npositions once, so the loop runs at most `n` turns. A describes binary search, which is\n`O(log n)`.",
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
    "exp": " Each page you open is pushed. Back pops the top page: the one you opened **last**\ncomes back **first**. That is LIFO, last in, first out. A is the opposite: first in, first\nout. B and D read items in the order they are stored, so nothing comes back in the opposite\norder.",
    "ref": "section 3 of `L10-notes.md`, \"Undo\".",
    "code": ""
  },
  {
    "id": "l10-02",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "`items` is a stack. Which line looks at the top item, and **leaves it** on the stack?",
    "options": [
      "`items.pop()`",
      "`items[-1]`",
      "`items[0]`",
      "`items.pop(0)`"
    ],
    "answer": 1,
    "exp": " `items[-1]` is **peek**: it reads the last item, the top, and changes nothing. A is\n**pop**: it gives back the top item, but it also removes it. C reads the first item: that\nis the bottom of the stack, not the top. D removes the bottom item.",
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
    "exp": " After the three pushes, the stack is `[4, 7, 1]`. `pop()` removes the top, `1`, so\n`top` is `1` and the stack is `[4, 7]`. Then `1 * 2` is pushed: `[4, 7, 2]`. The top is `2`,\nand there are 3 items. A stops after the three pushes: it forgets the `pop` and the last\npush. B forgets that `pop()` removed the `1`. C\nreads the bottom, `stack[0]`, not the top.",
    "ref": "section 2 of `L10-notes.md`.",
    "code": ""
  },
  {
    "id": "l10-04",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "A friend writes a stack with the top at **position 0**. Push is `items.insert(0, x)`, and\npop is `items.pop(0)`. The program pushes `n` items, then pops them all. What is the time\ncomplexity of the whole job?",
    "options": [
      "`O(1)`",
      "`O(n)`",
      "`O(n²)`",
      "`O(log n)`"
    ],
    "answer": 2,
    "exp": " `insert(0, x)` and `pop(0)` each shift every item in the list, so each one is\n`O(n)`. The job does `n` pushes and `n` pops: `2n` steps of `O(n)` each, so `O(n²)`. B is\nthe cost of the whole job with the top at the **end**: there, every push and pop is `O(1)`.",
    "ref": "section 2 of `L10-notes.md`, \"The other end is slow\".",
    "code": ""
  },
  {
    "id": "l10-05",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "`history` is a stack. Which line **breaks the stack rule**, although Python runs it with\nno error?",
    "options": [
      "`history.pop(1)`",
      "`history.append(\"save\")`",
      "`history.pop()`",
      "`print(history[-1])`"
    ],
    "answer": 0,
    "exp": " `pop(1)` removes the item at position 1, in the middle of the stack. A stack only\ntouches its top. B is push, C is pop, and D is peek: all three touch the top only. Python\nhas no stack type, so it never checks the rule. You must keep it yourself.",
    "ref": "section 2 of `L10-notes.md`, \"You keep the rule yourself\".",
    "code": ""
  },
  {
    "id": "l10-06",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "When you pop an empty list, Python stops with `IndexError`. It does **not** give back\n`None`. Why is that the right choice for a stack?",
    "options": [
      "`None` can be a real item on a stack. Then the code that called `pop` could",
      "Giving back `None` would make `pop` `O(n)`.",
      "A Python list can never hold `None`.",
      "An error is faster than giving back a value."
    ],
    "answer": 0,
    "exp": " A stand-in value is safe only when it can never be a real answer. You can push `None`\nonto a stack, so `None` can be a real answer. B and D are wrong: the cost is the same,\n`O(1)`. C is wrong: `[None]` is a list that holds `None`.",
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
    "exp": " The top is the end of the list, so the first `pop()` gives back `red`, and the\nsecond gives back `blue`. Now the list is empty, so `len(stack) > 0` is `False`: the\nfunction gives back `\"empty\"` and never pops. A takes the items from the front. B\nforgets that `pop()` removes the item. C forgets the check before the `pop`.",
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
    "exp": " After `[` and `(`, the stack holds `[` `(`, and the top is `(`. Then `]` arrives.\nIt must match the most recent opener still waiting, and that is `(`: not its partner. The\ncheck fails there, so the walk never reaches the `)`. That is why A and C are wrong. D\ncounts the brackets, but the same number of each kind does not make a text balanced: each\npair must sit completely inside another pair, or completely after it.",
    "ref": "section 3 of `L10-notes.md`, \"Matching brackets\".",
    "code": ""
  },
  {
    "id": "l10-09",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "```python\ndef show():\n    print(\"show\")\n\ndef build():\n    show()\n    print(\"build\")\n\ndef start():\n    print(\"start\")\n    build()\n\nstart()\n```\n\nWhile `show` runs, which functions have a frame on the call stack, from the **bottom** to\nthe **top**? Count only the frames of these three functions.",
    "options": [
      "`start`, `build`, `show`",
      "`show` only",
      "`show`, `build`, `start`",
      "`start`, `show`"
    ],
    "answer": 0,
    "exp": " `start` was called first, so its frame is at the bottom. `start` called `build`,\nand `build` called `show`, so `show` is on top. A frame leaves the stack only when its\nfunction returns: `start` and `build` have not finished, they wait. B forgets the waiting\nframes. C gives the order from the top to the bottom. D forgets `build`, which called\n`show`.",
    "ref": "section 4 of `L10-notes.md`, \"The call stack\".",
    "code": ""
  },
  {
    "id": "l10-10",
    "lesson": "L10",
    "src": "l10",
    "topic": "Stacks",
    "prompt": "Somebody ran a cell, and it stopped:\n\n```python\ndef last_score(scores):\n    return scores.pop()\n\ndef report(scores):\n    best = last_score(scores)\n    return \"Last: \" + str(best)\n\nprint(report([]))\n```\n\n```\nIndexError                                Traceback (most recent call last)\nCell In[1], line 8\n      6     return \"Last: \" + str(best)\n      7 \n----> 8 print(report([]))\n\nCell In[1], line 5, in report(scores)\n      4 def report(scores):\n----> 5     best = last_score(scores)\n\nCell In[1], line 2, in last_score(scores)\n      1 def last_score(scores):\n----> 2     return scores.pop()\n\nIndexError: pop from empty list\n```\n\nWhich function was running, at the **top** of the call stack, when the error came?",
    "options": [
      "The cell's own code, on line 8",
      "`report`, on line 5",
      "`last_score`, on line 2",
      "We cannot know: the traceback does not show it."
    ],
    "answer": 2,
    "exp": " A traceback prints the call stack upside down: **most recent call last**. So the\nframe at the bottom of the screen is the top of the call stack: `last_score`, on line 2.\nIt popped the empty list. A is the bottom of the call stack: it was called first, so it is\nprinted first. B is the frame in the middle: `report` called `last_score`, and it waits.\nD is wrong: start at the bottom of the screen, and read up.",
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
    "exp": " The document that has waited longest must come out first: first in, first out. That\nis a queue. A stack follows LIFO, so it gives back the newest document first: a page sent\nearly could wait for ever. B and C mix the two rules: a stack is LIFO, and a queue is FIFO.",
    "ref": "sections 1 and 5 of `L11-notes.md`.",
    "code": ""
  },
  {
    "id": "l11-02",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "What does this code print?\n\n```python\nstack = []\nline = deque()\nfor letter in [\"a\", \"b\", \"c\"]:\n    stack.append(letter)\n    line.append(letter)\nprint(stack.pop(), line.popleft())\n```",
    "options": [
      "`a a`",
      "`c c`",
      "`c a`",
      "`a c`"
    ],
    "answer": 2,
    "exp": " Both hold `a`, `b`, `c`, in that order. The stack gives back the item that went in\n**last**: `c`. The queue gives back the item that went in **first**: `a`. A stack reverses\nthe order, and a queue keeps it. A treats the stack as a queue, B treats the queue as a\nstack, and D swaps the two.",
    "ref": "section 1 of `L11-notes.md`, \"The same two operations, the opposite end\".",
    "code": ""
  },
  {
    "id": "l11-03",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "`waiting` is a queue. Which line looks at the **front** item, and leaves it in the queue?",
    "options": [
      "`waiting[0]`",
      "`waiting.popleft()`",
      "`waiting.pop()`",
      "`waiting[-1]`"
    ],
    "answer": 0,
    "exp": " `waiting[0]` reads the front and changes nothing: it is the **front** operation. B\nis **dequeue**: it gives back the front item, but it also takes it away. C takes the\n**back** item away. D reads the back item, the one that joined last.",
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
    "exp": " A list is one block with no gaps. The name at position 0 leaves, and the 5 names\nbehind it each move one place left to close the hole. A moves only the next name. B counts\nthe removed name too: it goes out of the list, it does not move. C is what happens with\n`popleft()` on a `deque`, not with `pop(0)` on a list.",
    "ref": "section 2 of `L11-notes.md`, \"Why the front is expensive\".",
    "code": ""
  },
  {
    "id": "l11-05",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "A queue is built on a list: people join with `append`, and they are served with `pop(0)`.\nCount one **step** for each person removed, and one step for each person who shifts. How\nmany steps does it take to serve a line of 5 people, one at a time, until nobody is left?",
    "options": [
      "5",
      "15",
      "10",
      "25"
    ],
    "answer": 1,
    "exp": " Serving the 1st person takes 1 removal and 4 shifts: 5 steps. Then 4, 3, 2 and 1\nsteps. `5 + 4 + 3 + 2 + 1 = 15`. This is `n x (n + 1) / 2`, so it is `O(n²)`. A counts the\nremovals only. C is the sum for a line of 4. D is `5 x 5`.",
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
    "exp": " A stack puts its top at the end of the list, where `append` and `pop()` are `O(1)`.\nA queue joins at one end and leaves from the other, and one of those is the front. B is\nwrong: a list can hold any items. C is wrong: both hold the same `n` items. D is wrong:\n`append` is `O(1)`, it is `pop(0)` that is slow.",
    "ref": "section 2 of `L11-notes.md`, \"Why the stack had no problem\".",
    "code": ""
  },
  {
    "id": "l11-07",
    "lesson": "L11",
    "src": "l11",
    "topic": "Queues",
    "prompt": "What does this code print?\n\n```python\nline = deque([\"Ana\", \"Bo\", \"Cal\"])\nline.append(\"Dee\")\nline.append(line.popleft())\nprint(line.popleft(), line.pop(), len(line))\n```",
    "options": [
      "`Ana Dee 2`",
      "`Bo Ana 3`",
      "`Bo Ana 2`",
      "`Ana Bo 2`"
    ],
    "answer": 2,
    "exp": " After `append(\"Dee\")`, the queue is `Ana Bo Cal Dee`. The next line takes `Ana`\nfrom the front and puts her at the back: `Bo Cal Dee Ana`. Then `popleft()` takes the\nfront, `Bo`, and `pop()` takes the back, `Ana`. `Cal` and `Dee` are left: 2 names. A\nforgets the line that sends `Ana` to the back. B forgets that `pop()` removes a name. D\nswaps `popleft()` and `pop()`.",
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
    "exp": " `import collections` gives your code only the name `collections`. `deque` is a tool\ninside it, so you write `collections.deque()`. The other fix is to change the first line\nto `from collections import deque`. A is wrong: running it again gives the same error. C is\nwrong: `deque` is not a module, it is inside the module `collections`. D puts the two names\nthe wrong way round.",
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
    "exp": " `len(letters) // 2` is the middle position. A `deque` is a chain of blocks, so to\nreach the middle it walks along the chain: `O(n)`. A and B work at the front, and C reads\nthe back: a `deque` is `O(1)` at both ends. A `deque` gives up `O(1)` indexing to get\n`O(1)` at both ends.",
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
    "exp": " That is a queue: it needs the front, and only a `deque` is `O(1)` there. B is a\nstack: a list is already `O(1)` at the back. C needs positions in the middle: a list is\n`O(1)` there, and a `deque` is `O(n)`. D walks once from the start: a list does it in\n`O(n)`, and nothing is removed from the front.",
    "ref": "section 4 of `L11-notes.md`, \"So which one do you use?\".",
    "code": ""
  },
  {
    "id": "l12-01",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "A hash table has 8 slots:\n\n```\nslot:   0   1   2   3   4   5   6   7\n      +---+---+---+---+---+---+---+---+\n      |   |   |   |   |   |   |   |   |\n      +---+---+---+---+---+---+---+---+\n```\n\nThe hash of a key is `29`. Its slot is `29 % 8`. In which slot does the pair go?",
    "options": [
      "3",
      "5",
      "29",
      "0"
    ],
    "answer": 1,
    "exp": " `29 % 8` is the remainder of 29 divided by 8. `29 = 3 × 8 + 5`, so the remainder is\n5. A is the 3 in `3 × 8`, not the remainder. C is the hash itself: there is no slot 29.\nD would need a hash like 24 or 32: `24 % 8` is 0.",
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
    "exp": " A dictionary hashes the key, takes `%` to get the slot, and reads that slot. None of\nthat work depends on how many keys there are, so a lookup is `O(1)` on average. **Compute\nwhere it is, do not look for it.** A is wrong: a dictionary keeps the order you added the\nkeys, not sorted order, and binary search would be `O(log n)`. B is linear search:\n`O(n)`. C still searches, and many keys can start with `M`.",
    "ref": "section 2 of `L12-notes.md`, \"Step 4\" and \"A dictionary does all four steps for you\".",
    "code": ""
  },
  {
    "id": "l12-03",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "A hash table has 8 slots. Slot 5 holds one pair:\n\n```\nslot 5:  (\"Wei\", 90)\n```\n\nNow you add `\"Li\"` with the value `75`. Its slot is also 5. In a real hash table, what is\nin slot 5 now?",
    "options": [
      "`slot 5:  [(\"Wei\", 90), (\"Li\", 75)]`",
      "Nothing: Python stops with an error.",
      "`slot 5:  (\"Li\", 75)` — `\"Wei\"` is lost.",
      "`slot 5:  (\"Wei\", 90)` — `\"Li\"` is not stored."
    ],
    "answer": 0,
    "exp": " Two keys in the same slot are a **collision**. A collision is normal, not an error,\nso B is wrong. A real table keeps a small list in each slot, so it never loses a pair: C\nand D are wrong. To find `\"Li\"`, the table goes to slot 5 and compares `\"Li\"` with the key\nof each pair there. Collisions are rare, so a lookup is still `O(1)` on average.",
    "ref": "section 3 of `L12-notes.md`.",
    "code": ""
  },
  {
    "id": "l12-04",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "```python\nboard = {}\n```\n\nWhich line stops with `TypeError: unhashable type: 'list'`?",
    "options": [
      "`board[(1, 2)] = \"X\"`",
      "`board[\"12\"] = \"X\"`",
      "`board[[1, 2]] = \"X\"`",
      "`board[12] = [1, 2]`"
    ],
    "answer": 2,
    "exp": " A key must be **immutable**: its hash can never change. A list can change, so it\ncannot be a key. A uses a tuple, which is immutable: this is how you write a row and a\ncolumn as one key. B uses a string, which is immutable too. D is fine: the key is the\nnumber 12, and the **value** is a list. The rule is for keys only.",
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
    "exp": " A set keeps each value once. The second `add(\"red\")` changes nothing, so `tags`\nholds `red` and `blue`: 2 values. `set(\"apple\")` holds the different letters of the word:\n`a`, `p`, `l` and `e`. The two `p` count once, so that is 4. B counts every `add` and every\nletter. C counts the two `p` as two letters. D forgets that `red` was already in the set.",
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
    "exp": " `{}` makes an empty **dictionary**, not an empty set. A dictionary has no `add`. An\nempty set is `set()`. A is wrong: running it again gives the same error. B is wrong: a\ndictionary has no `append` either. C makes a list, and a list has no `add`: the same kind\nof error.",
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
    "exp": " `stock` has no key `\"bread\"`. `.get(\"bread\", 0)` gives back the default, `0`, with\nno error. `stock[\"bread\"]` asks for a key that is not there, so it stops with `KeyError`.\nA thinks `stock[\"bread\"]` has a default too: it does not. B is wrong: `.get` never stops with\n`KeyError`. D is wrong: the default here is `0`, and the second line stops with an error.",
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
    "exp": " It maps each dish to its price. Call it `price_of`: then `price_of[\"soup\"]` is `3`.\nYou build it once from `menu`, and each order is one lookup, `O(1)` on average. That is\nabout 300 + 1,000 steps, not 300 × 1,000. This is the pattern **Look up**.\n\n- A counts how many times each dish was ordered: no price.\n- C is a set: it only says which dishes were ordered.\n- D groups the dishes by price. To find the price of `\"soup\"`, you search every list: a\n  loop inside a loop.",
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
    "exp": "| `value` | `needed` | `needed in seen`? | `seen` afterwards |\n| --- | --- | --- | --- |\n| 5 | 4 | no | {5} |\n| 1 | 8 | no | {5, 1} |\n| 8 | 1 | **yes**: `break` | {5, 1} |\n\nAt 8, `needed` is 1, and 1 is already in `seen`. The loop stops before `seen.add(value)`,\nso 8 is never added: **ask first, then remember**. `seen` holds 5 and 1, so it prints `2`.\n\n- A stops at 1. But at 1, `needed` is 8, and 8 is not in `seen` yet.\n- B adds 8 before the check.\n- D walks the whole list, but the loop stops at 8.",
    "ref": "section 8 of `L12-notes.md`, \"Ask a different question\".",
    "code": ""
  },
  {
    "id": "l12-10",
    "lesson": "L12",
    "src": "l12",
    "topic": "Dictionaries & Sets",
    "prompt": "Again, you look for two numbers that add up to `target`. This time the list is sorted:\n\n```python\nnumbers = [1, 3, 4, 6, 9]     # already sorted\ntarget = 10\n```\n\nYour program can use only `O(1)` extra space. Which technique do you choose, and why?",
    "options": [
      "Two pointers: `O(n)` time and `O(1)` extra space on a sorted list.",
      "A set of the values seen: `O(n)` time and `O(1)` extra space.",
      "A set of the values seen, because a set needs a sorted list.",
      "Two pointers, because it takes `O(1)` time."
    ],
    "answer": 0,
    "exp": " Two pointers start at both ends of the sorted list and move towards each other:\n`O(n)` time. It\nkeeps only two variables, so `O(1)` extra space.\n\n- B is wrong: a set stores up to `n` values, so `O(n)` extra space.\n- C is wrong: a set needs nothing sorted. That is why it is useful.\n- D is wrong: two pointers can visit every item once, so `O(n)` time.",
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
      "The items sit together in one block, so every item already there shifts",
      "Python sorts the list again after each insert.",
      "Python walks from the front to find where the list ends."
    ],
    "answer": 1,
    "exp": " A list is one block of memory with no gap. To make room at position 0, all 5 items\nmove one place right. With `n` items, that is `n` moves. A is wrong: `insert` does not\nlook for the value. C is wrong: `insert` never sorts anything. D is wrong: a list knows\nwhere it ends, which is why `append` is `O(1)`.",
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
    "exp": " A node has two attributes: `value`, and `next`, the reference to the next node. In\nevery drawing, that reference is an arrow. The last node's `next` is `None`. A is wrong: a\nchain stores no positions. You count arrows to find one. B is wrong: no node points back\nat the head. Only variables, like `head`, hold it. C is wrong: the nodes can be anywhere in memory, and only the\narrows keep them in order.",
    "ref": "sections 1 and 2 of `L13-notes.md`.",
    "code": ""
  },
  {
    "id": "l13-03",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "What does this code print?\n\n```python\nfirst = Node(6)\nsecond = Node(2)\nthird = Node(8)\nfirst.next = second\nsecond.next = third\nhead = first\nprint(head.next.next.value, third.next)\n```",
    "options": [
      "`8 None`",
      "`2 None`",
      "`6 None`",
      "`8 6`"
    ],
    "answer": 0,
    "exp": " Read the dots from left to right. `head` is the node holding 6. The first `.next`\nfollows one arrow, to the node holding 2. The second `.next` follows one more arrow, to\nthe node holding 8. `.value` reads it: 8. The code never set `third.next`, so it is still\n`None`, as in every new node. B follows one arrow only. C follows no arrow. D thinks the\nlast node points back to the head, but it points at nothing.",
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
    "exp": " An empty chain has no node, so there is no value to read. `head` is `None`, and\n`None` has no attribute `value`. That is why code on a chain checks for the empty chain\nfirst. A and B read a value that is not there. D thinks Python skips the error, but\nthe error stops the program.",
    "ref": "section 3 of `L13-notes.md`, \"The last node, and the empty chain\", and \"Mistakes to avoid\".",
    "code": ""
  },
  {
    "id": "l13-05",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "`head` is the chain 4, 1, 5.\n\n```python\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next\n```\n\nHow many values does it print, and what is `current` after the loop?",
    "options": [
      "3 values. `current` is `None`.",
      "3 values. `current` is back on the node holding 4.",
      "2 values. `current` is the node holding 5.",
      "4 values. `current` is `None`."
    ],
    "answer": 0,
    "exp": " Each turn prints the node under your finger, then follows its arrow: 4, then 1,\nthen 5. After 5, `current` moves to `None`, and the loop stops. B is wrong: `current`\nmoved along the chain, and only `head` stays on the first node. C is what happens with\n`while current.next is not None`: that loop stops on the node holding 5, before it prints\nit. D counts `None` as a node, but `None` is the end of the chain.",
    "ref": "section 4 of `L13-notes.md`.",
    "code": ""
  },
  {
    "id": "l13-06",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "`head` is the chain 4, 1, 5. What does this code print?\n\n```python\ncurrent = head\nwhile current.next is not None:\n    current = current.next\nprint(current.value)\n```",
    "options": [
      "`4`",
      "`1`",
      "`5`",
      "It stops with `AttributeError`."
    ],
    "answer": 2,
    "exp": " The loop asks: *does the node under my finger have a next node?* On 4: yes, move\non. On 1: yes, move on. On 5: no, `current.next` is `None`, so the loop stops with\n`current` **on** the last node. The `print` comes after the loop: 5. A never moves. B stops\none node too early. D happens only on an empty chain, where `current` starts as `None`.",
    "ref": "section 4 of `L13-notes.md`, \"Stopping on the last node\".",
    "code": ""
  },
  {
    "id": "l13-07",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "`current` is on a node in the middle of a chain. Which line changes the chain itself?",
    "options": [
      "`current = current.next`",
      "`current = head`",
      "`print(current.next.value)`",
      "`current.next = Node(9)`"
    ],
    "answer": 3,
    "exp": " A line that starts with `current.next =` changes the arrow of the node under your\nfinger. That node now points at a new node, so the chain is different. A and B start with\n`current =`: they only move your finger, and no node changes. C reads the next value and\nchanges nothing.",
    "ref": "section 4 of `L13-notes.md`, \"Walk with `current`, never with `head`\".",
    "code": ""
  },
  {
    "id": "l13-08",
    "lesson": "L13",
    "src": "l13",
    "topic": "Linked Lists",
    "prompt": "A student writes `contains` like this:\n\n```python\ndef contains(head, value):\n    current = head\n    while current is not None:\n        if current.value == value:\n            return True\n        else:\n            return False\n        current = current.next\n    return False\n```\n\n`head` is the chain 4, 1, 5. What does `contains(head, 5)` give back?",
    "options": [
      "`True`",
      "`False`",
      "`None`",
      "Nothing: the loop never ends."
    ],
    "answer": 1,
    "exp": " On the head, 4 is not 5, so the `else` runs `return False` at once. The function\nstops on the first node, and it never reaches 5. `return False` belongs **after** the loop,\nonce every node has said no. A is what the `contains` function in\nsection 5 of `L13-notes.md` gives back. C is wrong:\nevery way out of the function returns `True` or `False`. D is wrong: the loop stops at its\nfirst turn.",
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
    "exp": " A chain has no index. The nodes can be anywhere, so there is nothing to compute\nwith: there are only the head and the arrows. Position 600 is 600 arrows from the head,\nand a position can be as big as `n`. A stops with\n`TypeError: 'Node' object is not subscriptable`. C works on a Python list, because its\nitems sit together. D is wrong: a node has no arrow back, and you keep only the head.",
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
    "exp": " At the front of a chain, you make one new node and change two arrows: the new node\npoints at the old first node, and `head` points at the new node. Nothing moves. A list\nshifts every item. A is the opposite: `O(1)` on a list, and `O(n)` on a chain. B is `O(n)`\non this chain, because it walks to the last node, and `O(1)` on a list. C is `O(n)` on\nboth.",
    "ref": "section 7 of `L13-notes.md`, and \"What each operation costs\".",
    "code": ""
  },
  {
    "id": "g-l14-01",
    "lesson": "L14",
    "src": "gen",
    "topic": "Return the head",
    "prompt": "A function that changes a chain returns its head. Why?",
    "options": [
      "The function's own `head` name cannot move the caller's `head`, so the new first node must be returned.",
      "Python lists do the same thing.",
      "The values in the nodes have changed.",
      "It is faster that way."
    ],
    "answer": 0,
    "exp": "Inside the function, `head = ...` moves only the function's own name. If the first node changes, the caller must store the returned node: `head = insert_at_head(head, 9)`. The values do not change, and it is not about speed.",
    "ref": "L14 notes, section 1.",
    "code": ""
  },
  {
    "id": "g-l14-02",
    "lesson": "L14",
    "src": "gen",
    "topic": "Insert at head order",
    "prompt": "In `insert_at_head(head, 9)`, why does `new.next = head` come before returning `new`?",
    "options": [
      "It holds on to the old chain before anything moves, so no node is lost.",
      "It sorts the chain.",
      "It makes the new node the last node.",
      "The order does not matter."
    ],
    "answer": 0,
    "exp": "Step 1 points the new node at the old first node, so the whole chain is still reachable. If you moved `head` first, nothing would point at the old chain and it would be lost. Nothing is sorted here.",
    "ref": "L14 notes, section 1, 'Two steps, in this order'.",
    "code": ""
  },
  {
    "id": "g-l14-03",
    "lesson": "L14",
    "src": "gen",
    "topic": "Insert in middle",
    "prompt": "In the chain 3 → 7 → 1, you insert 5 after the node holding 7. Which two lines do it, in order?",
    "options": [
      "`new.next = current.next`, then `current.next = new` (with `current` on 7).",
      "`current.next = new`, then `new.next = current.next` (with `current` on 7).",
      "`new.next = head`, then `return new`.",
      "`previous.next = current.next` (with `previous` on 3)."
    ],
    "answer": 0,
    "exp": "Stand on the node the arrow comes out of — that is 7. First the new node holds on to 1 (`new.next = current.next`), then 7 points at 5. Reversing the two loses the rest of the chain.",
    "ref": "L14 notes, section 2, 'Stand on the node before'.",
    "code": ""
  },
  {
    "id": "g-l14-04",
    "lesson": "L14",
    "src": "gen",
    "topic": "Insert cost",
    "prompt": "Inserting a new node at position `i` of a chain (keeping only `head`) costs:",
    "options": [
      "`O(n)` time, `O(1)` space",
      "`O(1)` time, `O(1)` space",
      "`O(n)` time, `O(n)` space",
      "`O(log n)` time"
    ],
    "answer": 0,
    "exp": "Walking to position `i - 1` follows `i` arrows: `O(n)`. Linking the node in changes two arrows: `O(1)`. Only a few variables are used, so `O(1)` space.",
    "ref": "L14 notes, section 2, 'At a position'.",
    "code": ""
  },
  {
    "id": "g-l14-05",
    "lesson": "L14",
    "src": "gen",
    "topic": "Delete head case",
    "prompt": "In `delete_value(head, value)`, the target is the **head**. What does the function do?",
    "options": [
      "Return `current.next` — the second node becomes the head.",
      "Set `previous.next = current.next`.",
      "Return `head` unchanged.",
      "Delete the node directly with `del current`."
    ],
    "answer": 0,
    "exp": "The head has no node before it, so no arrow can skip it. When `previous is None`, the function returns `current.next` and the caller stores it. The middle and last cases use `previous.next = current.next`.",
    "ref": "L14 notes, section 3, 'The head has no node before it'.",
    "code": ""
  },
  {
    "id": "g-l14-06",
    "lesson": "L14",
    "src": "gen",
    "topic": "Delete middle",
    "prompt": "Deleting a node from the middle of a chain — what actually removes it?",
    "options": [
      "The node before it points past it: `previous.next = current.next`.",
      "Calling `del` on the node.",
      "Moving all later values one place left.",
      "Setting `current.next = None`."
    ],
    "answer": 0,
    "exp": "You never touch the node itself. Once the previous node points past it, nothing points at it, and Python throws it away. No values move, and there is no `del` call.",
    "ref": "L14 notes, section 3.",
    "code": ""
  },
  {
    "id": "g-l14-07",
    "lesson": "L14",
    "src": "gen",
    "topic": "Reverse first line",
    "prompt": "In `reverse`, why is `temp = current.next` the **first** line of the loop?",
    "options": [
      "It saves the rest of the chain before `current.next` is turned around.",
      "It makes the new head.",
      "It counts the nodes.",
      "It checks for a cycle."
    ],
    "answer": 0,
    "exp": "The next line `current.next = previous` destroys the only forward link to the rest of the chain. `temp` keeps that part reachable. Forget it and the rest of the chain is lost.",
    "ref": "L14 notes, section 4, 'Why `temp` comes first'.",
    "code": ""
  },
  {
    "id": "g-l14-08",
    "lesson": "L14",
    "src": "gen",
    "topic": "Reverse return",
    "prompt": "After `reverse(head)` finishes on 1 → 2 → 3 → 4, what does it return?",
    "options": [
      "`previous`, the node holding 4 — the new head.",
      "`head`, the node holding 1 — still the head.",
      "`temp`, which is `None`.",
      "A new list `[4, 3, 2, 1]`."
    ],
    "answer": 0,
    "exp": "After the loop, `current` is `None` and `previous` is on the last old node, 4, which is now the head. Returning `head` would give the old first node, which now points at `None`.",
    "ref": "L14 notes, section 4, 'The code'.",
    "code": ""
  },
  {
    "id": "g-l14-09",
    "lesson": "L14",
    "src": "gen",
    "topic": "Middle of a chain",
    "prompt": "`middle_value` uses `slow` (1 step) and `fast` (2 steps). On the chain 1 → 2 → 3 → 4, which value does it return?",
    "options": [
      "`3`",
      "`2`",
      "`1`",
      "`None`"
    ],
    "answer": 0,
    "exp": "After turn 1: slow=2, fast=3. After turn 2: slow=3, fast=`None` (jumped past 4), so the loop stops with slow on 3. An even-length chain has two middles (2 and 3); this function gives the **second** one.",
    "ref": "L14 notes, section 5, 'The middle of a chain'.",
    "code": ""
  },
  {
    "id": "g-l14-10",
    "lesson": "L14",
    "src": "gen",
    "topic": "Cycle detection",
    "prompt": "In `has_cycle`, why test `while fast and fast.next` (in that order)?",
    "options": [
      "`fast.next.next` needs both `fast` and the node after it; testing `fast` first avoids an `AttributeError`.",
      "To make `fast` move twice as far.",
      "Because a cycle always starts at the head.",
      "To count the nodes in the cycle."
    ],
    "answer": 0,
    "exp": "`fast` jumps two arrows, so `fast.next.next` needs `fast` and `fast.next` to exist. Python reads `and` left to right: when `fast` is `None` it stops before reading `fast.next`. Writing `fast.next and fast` crashes.",
    "ref": "L14 notes, section 5, 'A chain with a cycle'.",
    "code": ""
  }
];
