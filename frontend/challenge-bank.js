const extraChallenges = [
    {
        id: 101,
        title: "Off-by-one Error",
        topic: "Loops",
        difficulty: "Intermediate",
        mode: "Bug Hunt",
        xp: 40,
        code: `a = [10, 20, 30]
for i in range(len(a)+1):
    print(a[i])`,
        prompt: "Enter the faulty line number.",
        answer: "2",
        hint: "Valid indices end at len(a)-1.",
        explanation: "The loop includes an invalid index."
    },

    {
        id: 102,
        title: "Shared Default",
        topic: "Functions",
        difficulty: "Advanced",
        mode: "Bug Hunt",
        xp: 40,
        code: `def add(x, items=[]):
    items.append(x)
    return items`,
        prompt: "Which line introduces a mutable default argument?",
        answer: "1",
        hint: "Look at the function signature.",
        explanation: "The default list is created once."
    },

    {
        id: 103,
        title: "Repair the Comparison",
        topic: "Loops",
        difficulty: "Intermediate",
        mode: "Fix the Code",
        xp: 50,
        code: `if score = 10:
    print("Perfect")`,
        prompt: "Rewrite only the first line.",
        answer: "if score == 10:",
        hint: "Use the equality operator.",
        explanation: "== compares values; = assigns them."
    },

    {
        id: 104,
        title: "Independent List",
        topic: "Collections",
        difficulty: "Intermediate",
        mode: "Fix the Code",
        xp: 50,
        code: `a = [1, 2]
b = a
b.append(3)`,
        prompt: "Rewrite line 2 using copy().",
        answer: "b = a.copy()",
        hint: "Call copy on a.",
        explanation: "A shallow copy creates a new outer list."
    },

    {
        id: 105,
        title: "Factorial Base Case",
        topic: "Recursion",
        difficulty: "Intermediate",
        mode: "Missing Code",
        xp: 30,
        code: `def factorial(n):
    if n == 0:
        return ___
    return n * factorial(n-1)`,
        prompt: "Enter the missing expression.",
        answer: "1",
        hint: "0! equals one.",
        explanation: "Multiplication requires the identity value 1."
    },

    {
        id: 106,
        title: "Unique Elements",
        topic: "Collections",
        difficulty: "Intermediate",
        mode: "Missing Code",
        xp: 30,
        code: `a = [1, 1, 2, 3]
b = ___(a)`,
        prompt: "Enter the built-in type that removes duplicates.",
        answer: "set",
        hint: "This collection stores unique elements.",
        explanation: "A set contains distinct elements."
    },

    {
        id: 107,
        title: "Reconstruct the Accumulator",
        topic: "Loops",
        difficulty: "Intermediate",
        mode: "Code Reconstruction",
        xp: 40,
        code: `A:     total += i
B: print(total)
C: total = 0
D: for i in range(5):`,
        prompt: "Enter letters in correct order, separated by spaces.",
        answer: "C D A B",
        hint: "Initialize, iterate, accumulate, print.",
        explanation: "The accumulator must exist before the loop."
    },

    {
        id: 108,
        title: "Reconstruct Binary Search",
        topic: "Algorithms",
        difficulty: "Advanced",
        mode: "Code Reconstruction",
        xp: 40,
        code: `A:     mid = (lo + hi) // 2
B:     if a[mid] == target: break
C:     elif a[mid] < target: lo = mid + 1
D: lo, hi = 0, len(a)-1
E:     else: hi = mid - 1
F: while lo <= hi:`,
        prompt: "Enter letters in correct order, separated by spaces.",
        answer: "D F A B C E",
        hint: "Initialize bounds before entering the loop.",
        explanation: "Each comparison narrows the search interval."
    },

    {
        id: 109,
        title: "Membership Speed",
        topic: "Algorithms",
        difficulty: "Advanced",
        mode: "Optimization Lab",
        xp: 70,
        code: `items = list(range(10000))
for x in queries:
    print(x in items)`,
        prompt: "Name a collection type for faster repeated membership checks.",
        answer: "set",
        hint: "Hash-based membership is typically constant time.",
        explanation: "Building a set once can reduce repeated search costs."
    },

    {
        id: 110,
        title: "Nested Loop Complexity",
        topic: "Algorithms",
        difficulty: "Advanced",
        mode: "Optimization Lab",
        xp: 70,
        code: `for i in range(n):
    for j in range(n):
        print(i, j)`,
        prompt: "Enter time complexity in Big-O notation.",
        answer: "O(n^2)",
        hint: "Multiply the iteration counts.",
        explanation: "There are n times n iterations."
    },

    {
        id: 111,
        title: "Write a Square Function",
        topic: "Functions",
        difficulty: "Intermediate",
        mode: "Code from Scratch",
        xp: 60,
        code: `def square(x):
    # Write the return statement`,
        prompt: "Write the return statement using **.",
        answer: "return x ** 2",
        hint: "Raise x to power two.",
        explanation: "The exponentiation operator computes the square."
    },

    {
        id: 112,
        title: "The Scope Trap",
        topic: "Functions",
        difficulty: "Boss Battle",
        mode: "Boss Battles",
        xp: 100,
        code: `x = 10

def f():
    x = 20
    return x

print(f())
print(x)`,
        prompt: "Predict the exact output.",
        answer: "20\n10",
        hint: "The function has its own local x.",
        explanation: "The local assignment does not change the global variable."
    }
];