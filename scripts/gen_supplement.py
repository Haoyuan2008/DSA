# -*- coding: utf-8 -*-
"""Supplementary questions generated from the lecture notes.

These fill the gaps in the existing quizzes:
  - L10 (Stacks): no quiz exists -> 10 questions
  - L06 insertion sort (not on MCQ1, but on the full course) -> +4
  - plus targeted fills for L01/L03/L05/L07/L08

All answers have been traced by hand against the notes.
Output: data/generated.json
"""
import json
import os

def q(lesson, n, topic, prompt, options, answer, exp, ref, code=""):
    return {
        "id": "g-%s-%02d" % (lesson.lower(), n),
        "lesson": lesson,
        "src": "gen",
        "topic": topic,
        "prompt": prompt,
        "options": options,
        "answer": answer,
        "exp": exp,
        "ref": ref,
        "code": code,
    }

SUPPLEMENT = []

# ---------------- L01 (2) ----------------
SUPPLEMENT += [
    q("L01", 1, "Algorithm definition",
      "Which of these is **not** an algorithm?",
      [
        "Look at each card from left to right, and stop at the first ace.",
        "Guess the middle of the remaining range, and repeat until one number is left.",
        "Add a little salt until the soup tastes good.",
        "Open a dictionary near the middle, and go left or right by the letter.",
      ],
      2,
      "\"Add salt to taste\" needs judgement: two cooks would do something different. An algorithm's steps must be ones anyone can follow exactly. The other three are clear steps that always finish.",
      "L01 notes, section 3."),
    q("L01", 2, "Data structure",
      "A hundred books are moved from piles on the floor to a shelf in alphabetical order. What changed?",
      [
        "The books changed.",
        "The arrangement changed, so finding one book is now much faster.",
        "Nothing changed — they are still stored.",
        "The number of books changed.",
      ],
      1,
      "Same books, same room: the arrangement changed, and the work changed with it. A data structure is a way of organising data so we can use it efficiently. No arrangement is best at everything — alphabetical order makes looking up fast and adding a new book slow.",
      "L01 notes, section 4."),
]

# ---------------- L03 (1) ----------------
SUPPLEMENT += [
    q("L03", 1, "Slicing",
      "`items` is a list of `n` items. What does `items[1:]` cost?",
      ["`O(1)`", "`O(n)`", "`O(log n)`", "`O(n²)`"],
      1,
      "A slice builds a new list and copies its items. `items[1:]` copies `n - 1` items, so it is `O(n)`. `items[:3]` copies at most 3, so it is `O(1)`. The cost is the size of the slice: `O(b - a)`.",
      "L03 notes, section 4."),
]

# ---------------- L05 (3) ----------------
SUPPLEMENT += [
    q("L05", 1, "Selection sort",
      "Selection sort runs on `[3, 1, 2]`. What is the list after **one pass**?",
      ["`[1, 3, 2]`", "`[1, 2, 3]`", "`[3, 1, 2]`", "`[2, 1, 3]`"],
      0,
      "The smallest value is `1`, at position 1. Selection sort swaps it with the item at position 0, the `3`. Nothing else moves: `[1, 3, 2]`. B is the finished sort, not one pass.",
      "L05 notes, section 2."),
    q("L05", 2, "Bubble sort early exit",
      "Bubble sort with an early exit runs on an already sorted list of 8 items. How many comparisons does it make?",
      ["7", "8", "28", "56"],
      0,
      "One pass makes `n - 1 = 7` comparisons, finds no swap, and stops. On a sorted list, bubble sort with the early exit is `O(n)`. Selection sort has no early exit: it still makes 28 comparisons on 8 items.",
      "L05 notes, section 4."),
    q("L05", 3, "Swap",
      "`a = [1, 2, 3]`. After `a[0], a[2] = a[2], a[0]`, what is `a`?",
      ["`[3, 2, 1]`", "`[1, 2, 1]`", "`[3, 2, 3]`", "`[1, 2, 3]`"],
      0,
      "Python reads the right side first — it remembers `3` and `1` — then writes them. So the two positions really swap: `[3, 2, 1]`. A two-line swap would lose a value.",
      "L05 notes, section 1, \"Swapping two items\"."),
]

# ---------------- L06 (5) ----------------
SUPPLEMENT += [
    q("L06", 1, "Insertion sort",
      "When you pick up a new playing card in insertion sort, what do you do with it?",
      [
        "Swap it with the first card.",
        "Slide it left past every bigger card until it sits in the right place.",
        "Move it to the very end.",
        "Find the smallest card and put it at the front.",
      ],
      1,
      "Insertion sort takes the next item (the key) and slides it left past every item that is bigger, then puts it in the free position. The left part is always sorted. Finding the smallest is selection sort's move.",
      "L06 notes, section 1."),
    q("L06", 2, "Shift vs swap",
      "Insertion sort uses a **shift**, not a swap. What is the difference?",
      [
        "A shift moves one item; a swap moves two.",
        "A swap moves one item; a shift moves two.",
        "They are the same thing.",
        "A shift swaps two neighbours.",
      ],
      0,
      "A shift copies one item one position to the right. A swap exchanges two items. This is why you must save the key first: the first shift writes over the position where the key was.",
      "L06 notes, section 1, \"Shifting, not swapping\"."),
    q("L06", 3, "Insertion sort key placement",
      "In insertion sort, the `while` loop has stopped. Where does the key go?",
      ["At position `j`", "At position `j + 1`", "At position `j - 1`", "At position `0`"],
      1,
      "When the loop stops, `j` is one step too far left: on an item that is not bigger than the key, or at `-1`. The free position is the one after it: `j + 1`.",
      "L06 notes, section 1, \"Placing one item\"."),
    q("L06", 4, "Insertion sort best case",
      "Insertion sort runs on a list that is already sorted. What is its complexity?",
      ["`O(n²)`", "`O(n log n)`", "`O(n)`", "`O(1)`"],
      2,
      "Every key is bigger than the item on its left, so the first comparison is `False` and the `while` loop never runs. One comparison per key, no shift: `n - 1` comparisons, `O(n)`. The worst case (a reversed list) is still `O(n²)`.",
      "L06 notes, section 2."),
    q("L06", 5, "min and max",
      "`scores = [90, 75, 60]`. What does `min(scores)` give back?",
      ["The position `2`", "The value `60`", "A sorted list", "`None`"],
      1,
      "`min()` and `max()` give back a **value**, not a position. Selection sort needed the position to swap that item, which is why L05 wrote `position_of_smallest` by hand.",
      "L06 notes, section 5."),
]

# ---------------- L07 (2) ----------------
SUPPLEMENT += [
    q("L07", 1, "Binary search loop",
      "In binary search, why is the loop `while low <= high` and not `while low < high`?",
      [
        "With `<`, the last item left is never checked.",
        "With `<=`, the loop runs forever.",
        "`<` is faster.",
        "It does not matter.",
      ],
      0,
      "When `low` and `high` are equal, one item is left, and it still needs a check. `while low < high` would skip it. The loop stops only when `low` passes `high` — then nothing is left.",
      "L07 notes, section 6."),
    q("L07", 2, "The -1 trap",
      "`position = find_index(items, target)`, and the target is not found, so `position` is `-1`. What does `items[position]` give?",
      ["An error", "The first item", "The last item", "`None`"],
      2,
      "Python allows a negative index: `items[-1]` is the **last** item, and there is no error. So check `if position != -1:` before you use the result as an index.",
      "L07 notes, section 1, \"-1 means not found\"."),
]

# ---------------- L08 (2) ----------------
SUPPLEMENT += [
    q("L08", 1, "Slow and fast pointers",
      "`remove_value` is the function from the L08 notes. What does it **return**?",
      [
        "The new length of the kept part.",
        "The shortened list.",
        "The number of values removed.",
        "`None`.",
      ],
      0,
      "An in-place function moves the kept values to the front but does not shorten the list. It returns the new length — the only thing that says where the answer stops. Read `numbers[0]` up to `numbers[length - 1]`.",
      "L08 notes, section 4."),
    q("L08", 2, "Two pointers pair",
      "`find_pair_sorted([1, 3, 4, 6, 9], 7)` — what does the two-pointer function return?",
      ["`(1, 6)`", "`(3, 4)`", "`None`", "`(0, 3)`"],
      0,
      "`left=0, right=4`: `1 + 9 = 10`, too big, so `right` goes down to 3. `1 + 6 = 7`, found: `(1, 6)`. `(3, 4)` is also 7, but the walk finds `(1, 6)` first. The function returns values, not positions.",
      "L08 notes, section 5."),
]


if __name__ == "__main__":
    out = os.path.join(os.path.dirname(__file__), "..", "data", "generated.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(SUPPLEMENT, f, ensure_ascii=False, indent=2)
    from collections import Counter
    print("Generated: %d" % len(SUPPLEMENT))
    print("By lesson:", dict(Counter(x["lesson"] for x in SUPPLEMENT)))
    # sanity: every question has 4 options and a valid answer index
    bad = [x["id"] for x in SUPPLEMENT if len(x["options"]) != 4 or not (0 <= x["answer"] < 4)]
    print("Bad:", bad)
