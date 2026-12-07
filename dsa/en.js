/* English for Book 4. The lesson files hold the Hinglish; this file holds the English.
   say: [hinglish pattern, english]. {} matches any text; in the English, {} takes the matches in order,
   {1}, {2} pick one. node dsa/test.js fails if an animation caption has no English. */
(function (D) {
  function L(id, title, story, points, speed, trap, quiz, say, hint) {
    D.en.lessons[id] = { title: title, story: story, points: points, speed: speed, trap: trap, quiz: quiz, say: say, hint: hint };
  }
  D.en.parts = { "Shuruaat": "Basics", "Dhundhna": "Searching", "Chaalaki wale tareeke": "Clever patterns", "Stack aur queue": "Stacks and queues", "Ped (trees)": "Trees" };

  // text drawn inside the animation
  D.en.labels = [
    ["dhundhna hai: {}", "find: {}"], ["dhundhna: {}", "find: {}"], ["daalna: {}", "insert: {}"], ["n = {} cheezein", "n = {} items"],
    ["jod = {}    best = {}", "sum = {}    best = {}"], ["jod = {}", "sum = {}"], ["sikke: {}", "coins: {}"], ["kul lagat: {}", "total cost: {}"],
    ["kram: {}", "order: {}"], ["raasta: {}", "path: {}"], ["abhi: {}", "now: {}"], ["pattern BBA ka hash = {}", "hash of pattern BBA = {}"],
    ["kuch nahi", "nothing"], ["ginti", "count"], ["jawab", "answer"], ["aage", "front"], ["peeche", "back"], ["{} se {}", "{} to {}"]
  ];

  // Hinglish comments inside the Python samples
  D.en.comments = {
    "data structure: ek list": "data structure: a list", "algorithm: ek ek ko dekho": "algorithm: look one by one",
    "seedha jaao": "jump straight there", "ek khaali jagah": "one empty place", "aage khiskao": "shift forward",
    "a sorted hai": "a is sorted", "dhundhna": "searching", "index 1 se 3": "index 1 to 3", "a[end] ab pakka": "a[end] is now final",
    "0 se 9 tak ke number": "numbers from 0 to 9", "20 hatao": "remove 20", "yahan aaye to queen hatani hai": "reaching here means remove the queen",
    "sirf daayein bhaari wala case": "only the right-heavy case", "andar upar chadhta hai": "climbs up inside", "sabse chhota": "the smallest",
    "l se r tak, dono shaamil": "l to r, both included", "wapas": "go back", "raasta chhota karo": "shorten the path",
    "warna chakkar banta, chhodo": "otherwise it makes a loop, skip", "warna takraata hai": "otherwise it clashes",
    "warna ek ghar aage": "otherwise move one step", "(wazan, khushi)": "(weight, joy)", "aasan hash": "easy hash", "negative cycle nahi": "no negative cycle"
  };

  L("intro", "What is DSA?",
    "Think of your room. Toys in one box, books on a shelf. Keep things in the right place and you find them at once.",
    ["<b>Data structure</b> = a way to keep things (a box, a line, a tree).", "<b>Algorithm</b> = the steps to do a job, like a recipe for noodles.", "Together they make a program fast."],
    "We looked at each toy once. 10 toys means 10 looks, 1000 toys means 1000.",
    "Writing code first and thinking later. Write the steps on paper first.",
    ["What is an algorithm?", ["The steps to do a job", "A part of a computer", "A kind of box"]],
    [["Ye hamare khilaune hain. Sabse bada dhundhna hai.", "These are our toys. Let us find the biggest."], ["Pehle wale ko abhi ke liye sabse bada maan lo.", "For now, call the first one the biggest."],
     ["{} dekha. Kya ye {} se bada hai?", "Looking at {}. Is it bigger than {}?"], ["Haan! Ab sabse bada {} hai.", "Yes! The biggest is now {}."], ["Jawab: {}", "Answer: {}"]]);

  L("bigo", "Big O: how the work grows",
    "A class has 30 children. Give one a toffee: 1 job. Give everyone: 30 jobs. Everyone shakes hands with everyone: a lot of jobs!",
    ["Big O says how the <b>number of steps grows</b> when the data grows.", "<b>O(1)</b> always the same steps. <b>O(log n)</b> halves each time. <b>O(n)</b> touches each item once.", "<b>O(n²)</b> pairs everything with everything. Very slow on big data."],
    "From fastest to slowest: O(1), then O(log n), O(n), O(n log n), and O(n²).",
    "Big O does not tell seconds. It only tells how fast the work grows.",
    ["Two loops, one inside the other, over 1000 items. About how many steps?", ["1 million", "2000", "10"]],
    [["{}: n = {} par {} kadam.", "{}: with n = {}, {} steps."]]);

  L("array", "Array: a row of boxes",
    "Train coaches. Each coach has a number, so you can walk straight to coach 3.",
    ["Boxes stand in a line, counting starts at <b>0</b>.", "If you know the number (index), you get the item at once.", "To put something in the middle, everything after it must move one place."],
    "Reading is O(1). Inserting or removing in the middle is O(n), because things must shift.",
    "Index starts at 0. With 4 boxes the last index is 3, not 4.",
    ["a = [5, 6, 7]. What is a[1]?", ["6", "5", "7"]],
    [["Har dibbe ke neeche uska index likha hai.", "Under each box is its index."], ["a[2] chahiye: seedha index 2 par gaye. Value {}", "We want a[2]: go straight to index 2. Value {}"],
     ["Index 2 par 99 daalna hai. Pehle peeche ek khaali dibba banao.", "We want 99 at index 2. First make an empty box at the end."], ["{} ek ghar aage khiska.", "{} moved one place forward."], ["Jagah ban gayi. 99 andar!", "There is room now. 99 goes in!"]],
    "Type 3 to 8 numbers.");

  L("string", "Strings and palindromes",
    "Read \"NAMAN\" backwards and it is still NAMAN. Such a word is called a palindrome.",
    ["A string is an array of letters.", "One finger at the start, one at the end.", "If both letters match, move inwards. If they differ, it is not a palindrome."],
    "We walk only half the letters: O(n) time, O(1) extra space.",
    "Capital and small letters differ: 'N' and 'n' are not the same.",
    ["Which of these is a palindrome?", ["level", "apple", "train"]],
    [["Kya RACECAR palindrome hai?", "Is RACECAR a palindrome?"], ["{} aur {} same hain?", "Are {} and {} the same?"], ["Haan. Dono ungliyan andar khiskao.", "Yes. Move both fingers inwards."], ["Sab jode mil gaye. Ye palindrome hai!", "Every pair matched. It is a palindrome!"]]);

  L("matrix", "Matrix: a 2D array",
    "A chess board or cinema seats: first the row number, then the seat number.",
    ["A matrix is arrays inside an array.", "<code>m[r][c]</code> means row r, column c.", "To visit the whole matrix, use two loops."],
    "R rows and C columns: O(R × C).",
    "In m[r][c] the row comes first, then the column. Do not swap them.",
    ["In the matrix above, what is m[1][2]?", ["6", "8", "2"]],
    [["3 line, 3 column. total = 0", "3 rows, 3 columns. total = 0"], ["{} = {} joda", "added {} = {}"], ["Poora jod: {}", "Total sum: {}"]]);

  L("bits", "Bits: the game of 0 and 1",
    "Think of 8 switches. Each is on (1) or off (0). A computer remembers every number like this.",
    ["Each switch is worth double: 1, 2, 4, 8, 16...", "<code>n &amp; 1</code> tells if the last switch is on, meaning the number is odd.", "<code>n &gt;&gt; 1</code> shifts all one place right, which halves the number."],
    "As many steps as the number has bits: O(log n).",
    "<code>&amp;</code> and <code>and</code> are different things. For bits use <code>&amp;</code>.",
    ["How is 5 written in binary?", ["101", "110", "011"]],
    [["{} ke switch dekho. Neeche har switch ki keemat.", "Look at the switches of {}. Below is what each is worth."], ["Aakhri switch on hai, count badhao.", "The last switch is on, so count it."], ["Aakhri switch off hai.", "The last switch is off."], ["Sab ek ghar daayein khiske.", "All shifted one place right."], ["Total on switch: {}", "Switches that were on: {}"]],
    "Type one number from 0 to 255.");

  L("linear", "Linear search",
    "You want the red pencil in your bag. Take things out one by one until you find it.",
    ["Start at the beginning.", "Check each box.", "Stop when you find it. If you reach the end, it is not there."],
    "Worst case you check everything: O(n).",
    "Do not forget what to return when it is not found. Here it is -1.",
    ["Must the data be sorted for linear search?", ["No", "Yes", "Only for small data"]],
    [["Kya {} == {}?", "Is {} == {}?"], ["Mil gaya! Index {}", "Found it! Index {}"], ["{} yahan hai hi nahi. -1", "{} is not here at all. -1"]],
    "Type 1 to 10 numbers. The last number is the one to find.");

  L("binary", "Binary search",
    "To find a word in a dictionary you open the middle. Then you drop half of the book.",
    ["The data must be <b>sorted</b>.", "Look at the middle one.", "If your target is bigger, throw away the left half; if smaller, the right half."],
    "Each step halves the data: O(log n). In 1 million items it takes only about 20 steps.",
    "On unsorted data it gives wrong answers.",
    ["What is the one thing binary search needs?", ["Sorted data", "Small data", "All numbers different"]],
    [["Sorted line. {} dhundhna hai.", "A sorted line. We must find {}."], ["Beech mein {} hai.", "The middle one is {}."], ["Mil gaya! Index {}", "Found it! Index {}"], ["{} chhota hai. Baayaan hissa gaya.", "{} is too small. Drop the left part."], ["{} bada hai. Daayaan hissa gaya.", "{} is too big. Drop the right part."], ["{} nahi mila.", "{} was not found."]],
    "Type 1 to 10 numbers. The last number is the one to find.");

  L("twopointer", "Two pointers",
    "Two friends start from the two ends of a sorted line, looking for a pair whose ages add to 17.",
    ["One pointer at the small end, one at the big end.", "If the sum is too small, move the small one forward.", "If the sum is too big, move the big one back."],
    "O(n). Trying every pair would be O(n²).",
    "This trick works on sorted data.",
    ["The sum is less than the target. What now?", ["Move the small-end pointer forward", "Move the big-end pointer back", "Stop"]],
    [["Do sire se shuru.", "Start from both ends."], ["{} + {} = {}", "{} + {} = {}"], ["Joda mil gaya!", "Found the pair!"], ["Kam hai. i aage badhao.", "Too small. Move i forward."], ["Zyada hai. j peeche lao.", "Too big. Move j back."], ["Koi joda nahi.", "No pair."]]);

  L("window", "Sliding window",
    "From a train window you see 3 trees. The train moves: one tree leaves, a new one appears. No need to count all three again.",
    ["We want the biggest sum of k items in a row.", "Find the sum of the first window.", "Slide it: add the new one, subtract the old one."],
    "O(n). Adding every window again would be O(n × k).",
    "The item that leaves is a[i - k], not a[i - k - 1].",
    ["What do we do when the window slides?", ["Add the new, subtract the old", "Add the whole window again", "Only add the new"]],
    [["Pehli khidki ka jod {}", "Sum of the first window: {}"], ["{} andar aaya, {} bahar gaya.", "{} came in, {} went out."], ["Naya record: {}", "New record: {}"], ["Sabse bada jod: {}", "Biggest sum: {}"]],
    "Type 3 to 10 numbers. The window size is 3.");

  L("prefix", "Prefix sum",
    "You put money in a piggy bank daily and note the total each day. Savings of any stretch of days is then one subtraction.",
    ["<code>p[i]</code> = sum of the first i items.", "Build it once.", "Sum from l to r = <code>p[r+1] - p[l]</code>."],
    "Building takes O(n). After that each question is O(1).",
    "Do not forget the starting 0 in p, or the formula breaks.",
    ["a = [2, 2, 2]. What is the prefix array?", ["[0, 2, 4, 6]", "[2, 4, 6]", "[0, 2, 2, 2]"]],
    [["p ki shuruaat 0 se.", "p starts with 0."], ["{} + {} = {}", "{} + {} = {}"], ["Index 1 se 3 ka jod: {}", "Sum of index 1 to 3: {}"]],
    "Type 4 to 8 numbers.");

  L("hash", "Hash table",
    "At school your roll number picks your locker. Roll number 23 goes straight to locker 23 % 5 = 3.",
    ["A <b>hash function</b> turns a key into a locker number.", "Two keys in one locker is a <b>collision</b>.", "On a collision we keep a small list there. Python's <code>dict</code> uses hashing too."],
    "Putting and finding are usually O(1). If all keys land in one locker, O(n).",
    "Thinking collisions cannot happen. Always plan for them.",
    ["Table size is 5. Where does key 17 go?", ["Slot 2", "Slot 3", "Slot 7"]],
    [["5 khaali almariyan.", "5 empty lockers."], ["{} % 5 = {}. Almari #{}", "{} % 5 = {}. Locker #{}"], ["Collision! Pehle se koi hai, saath mein rakh do.", "Collision! Someone is already there, keep it alongside."], ["{} rakh diya.", "Stored {}."], ["{} dhundhna: sirf almari #{} kholo.", "To find {}: open only locker #{}."]],
    "Type 1 to 8 numbers, 0 or bigger.");

  L("bubble", "Bubble sort",
    "Bubbles rise in water. Here the biggest number reaches the end in every round.",
    ["Look at two neighbours.", "If they are in the wrong order, swap them.", "After each round one number is in its final place."],
    "O(n²). Good for learning, slow for big data.",
    "Run the inner loop only up to end, or a[i + 1] goes outside the list.",
    ["What is fixed after the first round?", ["The biggest is at the end", "The smallest is at the start", "Nothing"]],
    [["Shuru: {}", "Start: {}"], ["{} aur {} ko dekho.", "Look at {} and {}."], ["Ulte the. Adla badli!", "Wrong order. Swap!"], ["{} apni pakki jagah par.", "{} is in its final place."], ["Sorted: {}", "Sorted: {}"]]);

  L("selection", "Selection sort",
    "Children in a line. Call the shortest and put them first. Then the next shortest from the rest.",
    ["Find the <b>smallest</b> of what is left.", "Swap it into the next free place.", "Repeat."],
    "Always O(n²), even when the data is already sorted.",
    "Swap after the inner loop, not inside it.",
    ["How many swaps in each round?", ["At most 1", "n", "No limit"]],
    [["Jagah {} ke liye sabse chhota chahiye.", "We need the smallest for place {}."], ["{} chhota hai {} se?", "Is {} smaller than {}?"], ["Naya sabse chhota: {}", "New smallest: {}"], ["{} jagah {} par aa gaya.", "{} moved to place {}."], ["Sorted: {}", "Sorted: {}"]]);

  L("insertion", "Insertion sort",
    "Like arranging playing cards in your hand: pick a new card and slip it into the right place.",
    ["The left part is always sorted.", "Pick the next card.", "Shift the bigger cards right and drop it there."],
    "Worst case O(n²). On nearly sorted data O(n), very fast.",
    "Forget the j &gt; 0 check and index -1 picks the last element of a.",
    ["When is insertion sort fastest?", ["Data is nearly sorted", "Data is reversed", "Data is very big"]],
    [["{} uthaya.", "Picked up {}."], ["Baayein wala {} bada hai {} se?", "Is the left one, {}, bigger than {}?"], ["Haan, jagah badlo.", "Yes, swap places."], ["Sorted: {}", "Sorted: {}"]]);

  L("merge", "Merge sort",
    "A big pile of notebooks to arrange: give half to a friend, who passes half on. Then merge the sorted piles.",
    ["<b>Split</b>: halve until single items remain.", "<b>Merge</b>: compare the front of two sorted parts, take the smaller first.", "This is called divide and conquer."],
    "Always O(n log n). Extra space O(n). (pop(0) here is for learning; real code uses an index.)",
    "Forgetting to add the leftover elements at the end.",
    ["Time of merge sort?", ["O(n log n)", "O(n²)", "O(log n)"]],
    [["Todo: {} aur {}", "Split: {} and {}"], ["Chhota wala upar: {}", "The smaller goes up: {}"], ["Jud gaya: {}", "Merged: {}"], ["Poora sorted!", "All sorted!"]]);

  L("quick", "Quick sort",
    "Make one child the captain (pivot). Shorter ones go left, taller ones right. The captain's place is now final.",
    ["Take the last number as the <b>pivot</b>.", "Collect the smaller ones in front.", "Put the pivot between them. Do the same on both sides."],
    "Usually O(n log n). With a bad pivot every time, O(n²).",
    "Using the last element as pivot on sorted data is the worst case. Pick a random pivot.",
    ["Where is the pivot after partition?", ["In its final place", "Always in the middle", "Always at the end"]],
    [["Pivot (laal) = {}", "Pivot (red) = {}"], ["{} chhota hai {} se?", "Is {} smaller than {}?"], ["Haan, aage bhejo.", "Yes, send it forward."], ["Pivot {} apni pakki jagah par.", "Pivot {} is in its final place."], ["Sorted: {}", "Sorted: {}"]]);

  L("counting", "Counting sort",
    "You have coloured marbles. Count how often each colour appears, then lay them out by the counts.",
    ["No comparing at all.", "Keep a count of every value.", "Write them out from the smallest value."],
    "O(n + k), where k is the range of values. Very fast for a small range.",
    "A huge range (say 0 to 1 billion) wastes memory.",
    ["When is counting sort a good choice?", ["The range of values is small", "The data is strings", "The range is huge"]],
    [["Ginti ke 10 khaane, sab 0.", "10 count boxes, all 0."], ["{} ki ginti badhao.", "Add 1 to the count of {}."], ["{} likho ({} baar).", "Write {} ({} times)."], ["Sorted!", "Sorted!"]],
    "Type 1 to 10 numbers, each from 0 to 9.");

  L("heapsort", "Heap sort",
    "King of the hill: the biggest sits on top. Send it to the end of the line, then pick a new king.",
    ["First turn the array into a <b>max heap</b> (a parent is bigger than both children).", "Swap the top with the last.", "Repair the rest of the heap. Repeat."],
    "Always O(n log n), extra space O(1).",
    "Shrink the heap after the swap, or the sorted part gets spoiled.",
    ["What is on top of a max heap?", ["The biggest", "The smallest", "The middle one"]],
    [["Array ko ped ki tarah dekho.", "See the array as a tree."], ["Index {} se heap banao.", "Build the heap from index {}."], ["Bada bachcha {}, maa {}", "Bigger child {}, parent {}"], ["Bada upar aaya.", "The bigger one moved up."], ["Sabse bada {} aakhir mein bheja.", "Sent the biggest, {}, to the end."], ["Sorted!", "Sorted!"]]);

  L("linked", "Linked list: joining and removing",
    "A treasure hunt: every slip holds an item and the address of the next slip.",
    ["Each <b>node</b> = a value + the address of the next one (<code>next</code>).", "To insert in the middle, just change two arrows.", "To remove, point the previous arrow past the removed node."],
    "Changing arrows is O(1). Walking to a place is O(n).",
    "Set new.next first, then p.next. The other way round loses the rest of the list.",
    ["How do you get the 5th element of a linked list?", ["Walk from the head", "Directly by index", "By binary search"]],
    [["Teen node, teer se jude.", "Three nodes joined by arrows."], ["30 daalna hai 20 ke baad. p ko 20 par le jao.", "We want 30 after 20. Move p to 20."], ["Naya node banaya.", "Made a new node."], ["Pehle new ka teer 40 par.", "First point the new node's arrow at 40."], ["Ab 20 ka teer new par.", "Now point the arrow of 20 at the new node."], ["Seedhi line mein dekho.", "See it in a straight line."], ["Ab 20 hatana hai: head ka teer seedha 30 par.", "Now remove 20: point head's arrow straight at 30."], ["20 gayab. List: 10, 30, 40", "20 is gone. List: 10, 30, 40"]]);

  L("reverse", "Reverse a linked list",
    "Children in a line each hold the shoulder in front. Now each must hold the one behind.",
    ["Three fingers: <code>prev</code>, <code>cur</code>, <code>nxt</code>.", "Remember the next one, then turn the arrow around.", "Move both one step forward."],
    "O(n) time, O(1) extra space.",
    "Turn the arrow without saving nxt and the rest of the list is lost.",
    ["After reversing, which is the new head?", ["prev", "cur", "The old head"]],
    [["prev khaali, cur pehle node par.", "prev is empty, cur is on the first node."], ["Agle ko yaad rakho.", "Remember the next one."], ["Teer peeche ghumao.", "Turn the arrow backwards."], ["Ek kadam aage.", "One step forward."], ["Ulti ho gayi! Naya head {}", "Reversed! The new head is {}"]]);

  L("cycle", "Catch the loop (slow and fast)",
    "On a round track the fast runner catches the slow one again. On a straight road, never.",
    ["<code>slow</code> takes one step, <code>fast</code> takes two.", "If they meet, there is a loop.", "If fast reaches the end, there is no loop. This is Floyd's method."],
    "O(n) time, O(1) space.",
    "Taking two steps without checking fast.next gives an error.",
    ["slow and fast met. What does it mean?", ["The list has a loop", "The list ended", "The list is sorted"]],
    [["Dono node 1 se shuru.", "Both start at node 1."], ["slow {} par, fast {} par.", "slow is at {}, fast is at {}."], ["Mil gaye! Chakkar pakka.", "They met! There is a loop."]]);

  L("stack", "Stack",
    "A pile of plates. You put a new plate on top and take from the top.",
    ["<b>LIFO</b>: last in, first out.", "<code>push</code> = put on top, <code>pop</code> = take from top.", "Undo and the browser back button work like this."],
    "push, pop and peek are all O(1).",
    "Popping an empty stack is an error. Check first.",
    ["You pushed 1, 2, 3. What does the first pop give?", ["3", "1", "2"]],
    [["Khaali stack.", "An empty stack."], ["push {}", "push {}"], ["peek: upar C hai, nikala nahi.", "peek: C is on top, not removed."], ["pop: {} bahar.", "pop: {} is out."]]);

  L("brackets", "Are the brackets correct?",
    "A box inside a box. The box you opened last must be closed first.",
    ["Opening bracket: put it on the stack.", "Closing bracket: the top must be its partner.", "At the end the stack must be empty."],
    "O(n) time, O(n) space.",
    "Forgetting to check that the stack is empty at the end.",
    ["Is \"([)]\" correct?", ["No", "Yes", "Sometimes"]],
    [["{} khula. Stack mein daalo.", "{} opens. Put it on the stack."], ["{} ko upar {} chahiye.", "{} needs {} on top."], ["Jodi bani, dono gaye.", "A pair! Both leave."], ["Stack khaali: sab sahi!", "Stack is empty: all correct!"]]);

  L("queue", "Queue",
    "A ticket line. Whoever came first gets a ticket first.",
    ["<b>FIFO</b>: first in, first out.", "<code>enqueue</code> at the back, <code>dequeue</code> from the front.", "In Python use <code>deque</code>."],
    "Both are O(1) with deque.",
    "A list's pop(0) is O(n), because everything shifts.",
    ["What is the rule of a queue?", ["FIFO", "LIFO", "Random"]],
    [["Khaali line.", "An empty line."], ["{} line mein laga.", "{} joined the line."], ["{} ko ticket mila.", "{} got a ticket."]]);

  L("circular", "Circular queue",
    "A merry-go-round: after the last seat comes the first again. No seat is wasted.",
    ["A fixed-size array.", "<code>% size</code> wraps the index back to 0.", "<code>head</code> = the front one, <code>count</code> = how many."],
    "Everything is O(1).",
    "head == tail cannot tell empty from full. So keep a count.",
    ["size is 4. What comes after index 3?", ["0", "4", "3"]],
    [["4 seat gol ghere mein.", "4 seats in a circle."], ["{} seat {} par.", "{} sits on seat {}."], ["Bhar gaya. Aur koi nahi aa sakta.", "Full. No one else can come."], ["{} utra. head aage.", "{} got off. head moves on."]]);

  L("monostack", "Next greater number (monotonic stack)",
    "Each child in a line asks: who is the first one to my right that is taller than me?",
    ["Keep on the stack the indexes still waiting for an answer.", "If a new number is bigger than the top ones, it is their answer.", "Each index goes in once and out once."],
    "O(n), even though you see two loops.",
    "Keep the index on the stack, not the value. Otherwise you do not know where to write in ans.",
    ["In [2, 1, 3], what is the next greater of 1?", ["3", "2", "-1"]],
    [["Shuru.", "Start."], ["{} bada hai {} se.", "{} is bigger than {}."], ["Uska jawab {}", "Its answer is {}"], ["Index {} intezaar mein.", "Index {} is waiting."], ["Jinka koi bada nahi, unka -1.", "Those with no bigger one get -1."]]);

  L("recursion", "Recursion",
    "A doll inside a doll, and a smaller one inside that. You stop at the smallest.",
    ["A function <b>calls itself</b> with a smaller question.", "<b>Base case</b>: where it must stop.", "Calls pile up on a stack, answers return in reverse order."],
    "fact(n) makes n calls: O(n) time and O(n) stack.",
    "Without a base case the calls never stop: RecursionError.",
    ["What is the job of the base case?", ["To stop the recursion", "To add speed", "To print"]],
    [["{} ko {} chahiye.", "{} needs {}."], ["Base case: fact(1) = 1", "Base case: fact(1) = 1"], ["Aakhri jawab: {}", "Final answer: {}"], ["fact({}) = {}", "fact({}) = {}"]],
    "Type one number from 1 to 7.");

  L("hanoi", "Tower of Hanoi",
    "Three pegs and round discs. Move all discs to another peg, never a big one on a small one.",
    ["Move the top n-1 discs to the middle peg.", "Move the biggest to the goal.", "Bring the n-1 discs on top of it. That is recursion."],
    "2ⁿ - 1 moves: O(2ⁿ). With 64 discs it takes billions of years.",
    "Writing mid and dst in the wrong order.",
    ["How many moves for 3 discs?", ["7", "3", "9"]],
    [["Sab chakke A se C par le jaane hain.", "Move all discs from A to C."], ["Chaal {}: chakka {}, {} se {}", "Move {}: disc {}, from {} to {}"], ["Ho gaya {} chaalon mein!", "Done in {} moves!"]],
    "1 to 4 discs.");

  L("nqueens", "Backtracking: 4 queens",
    "In a maze, if a path is wrong you come back and try another.",
    ["Put one queen in each row.", "No queen may attack another (column, diagonal).", "Stuck? Go back and lift the queen. This is <b>backtracking</b>."],
    "Very many paths: about O(n!). Cutting bad paths early saves time.",
    "Checking only the column and forgetting the diagonals.",
    ["What does backtracking do?", ["Takes back a wrong move", "Tries only one path", "Sorts data"]],
    [["Khaali board.", "An empty board."], ["Chaaron queen safe. Hal mil gaya!", "All four queens are safe. Solved!"], ["Line {}, column {} safe hai.", "Row {}, column {} is safe."], ["Line {}, column {} par hamla hoga.", "Row {}, column {} is under attack."], ["Queen rakhi.", "Placed a queen."], ["Aage raasta band. Queen wapas.", "Dead end ahead. Take the queen back."]]);

  L("subsets", "Making all subsets",
    "Packing a lunch box: for each thing there are only two questions, take it or not?",
    ["For every element: <b>take</b> or <b>leave</b>.", "n things give 2ⁿ sets.", "These choices form a tree."],
    "O(2ⁿ). Very slow when n grows.",
    "Changing one shared list and not making a copy.",
    ["How many subsets do 4 things have?", ["16", "8", "4"]],
    [["Ek subset mila.", "Found one subset."], ["{} loonga.", "Take {}."], ["{} chhod doonga.", "Leave {}."]]);

  L("traversal", "Walking a binary tree (DFS)",
    "A family tree: grandfather on top, children below. There are three ways to visit everyone.",
    ["Each node has at most 2 children.", "<b>Preorder</b>: self, left, right.", "<b>Inorder</b>: left, self, right. <b>Postorder</b>: left, right, self."],
    "Each node once: O(n). Stack O(height).",
    "Forgetting to check for an empty node (None).",
    ["In inorder, when do we visit the node itself?", ["After left, before right", "First", "Last"]],
    [["{} shuru.", "{} starts."], ["{}: {} dekha.", "{}: visited {}."]]);

  L("levelorder", "Level order (BFS on a tree)",
    "School assembly: first the principal, then all teachers, then all children. One level at a time.",
    ["Top to bottom, each level left to right.", "It uses a <b>queue</b>.", "Take a node out, put its children in the queue."],
    "O(n).",
    "Use a stack instead of a queue and you do not get level order.",
    ["Which structure does level order use?", ["Queue", "Stack", "Hash table"]],
    [["Root queue mein.", "Root goes into the queue."], ["{} bahar nikala.", "Took out {}."], ["{} line mein laga.", "{} joined the line."], ["Saare level ho gaye.", "All levels done."]]);

  L("bst", "Binary search tree",
    "A library rule: smaller numbers on the left, bigger on the right. At every turn you skip half the library.",
    ["All in the left subtree are smaller, all in the right are bigger.", "To insert or find: bigger goes right, smaller goes left.", "An inorder walk gives a sorted list."],
    "O(log n) in a balanced tree. Insert sorted data and the tree becomes a line: O(n).",
    "Not storing the node that insert returns back into n.l or n.r.",
    ["You insert 25 and the root is 50. Which way?", ["Left", "Right", "Change the root"]],
    [["{} chhota hai {} se. Baayein jao.", "{} is smaller than {}. Go left."], ["{} bada hai {} se. Daayein jao.", "{} is bigger than {}. Go right."], ["{} yahan baith gaya.", "{} settled here."], ["Dhundho {}: abhi {}", "Finding {}: now at {}"], ["{} mil gaya!", "Found {}!"]],
    "Type 1 to 10 different numbers.");

  L("avl", "AVL tree: balance",
    "A swing heavy on one side tilts. An AVL tree rotates to become level again.",
    ["At every node the heights of the two sides differ by at most 1.", "A difference of 2 means a <b>rotation</b>.", "The middle one comes up."],
    "Because it stays balanced, finding and inserting are always O(log n).",
    "There is not just one rotation: LL, RR, LR, RL are four cases. Only RR is shown here.",
    ["After inserting 10, 20, 30, what is the root?", ["20", "10", "30"]],
    [["10 daala.", "Inserted 10."], ["20 daayein gaya.", "20 went right."], ["30 aur daayein. Ped tedha ho gaya.", "30 further right. The tree leans."], ["10 par farak 2 hai!", "The difference at 10 is 2!"], ["20 ko upar uthana hai.", "20 must be lifted up."], ["Ghuma diya. Ab santulit!", "Rotated. Balanced now!"]]);

  L("heap", "Heap (priority queue)",
    "A hospital: the most serious patient is seen first, even if they came later.",
    ["<b>Min heap</b>: a parent is always smaller than its children.", "Insert at the end, then bubble it up.", "Remove the smallest: put the last on top and sink it down."],
    "push and pop are O(log n). Seeing the smallest is O(1).",
    "A heap is not fully sorted. Only the top one is the smallest.",
    ["What is on top of a min heap?", ["The smallest", "The biggest", "The newest"]],
    [["{} aakhir mein aaya.", "{} arrived at the end."], ["{} apni maa se chhota, upar chadha.", "{} is smaller than its parent, climbs up."], ["{} nikala. Aakhri {} upar rakha.", "Removed {}. Put the last one, {}, on top."], ["Chhote bachche se jagah badli.", "Swapped with the smaller child."], ["Heap phir theek. Naya top {}", "Heap is fine again. New top {}"]]);

  L("trie", "Trie: a tree of words",
    "Type \"ca\" on a phone and you see cat, car. Words with the same start share one path.",
    ["Each node is a letter.", "Words with the same beginning share the path.", "Mark the end of each word."],
    "For a word of length L, insert and find are O(L), however many words there are.",
    "Without an end mark, \"ca\" also looks like a full word.",
    ["How many nodes do cat and car share (not counting the root)?", ["2", "1", "3"]],
    [["Khaali trie.", "An empty trie."], ["{}: {} pehle se hai, usi par chalo.", "{}: {} is already there, walk on it."], ["{}: {} naya node.", "{}: new node {}."], ["{} poora hua (hara).", "{} is complete (green)."], ["Dhundho \"ca\": c par.", "Finding \"ca\": at c."], ["a par. \"ca\" se shabd shuru hote hain!", "At a. Some words start with \"ca\"!"]]);

  L("segment", "Segment tree",
    "Total of each class, then each floor, then the school. To add up some classes you need not count every child.",
    ["Leaves = the real numbers.", "Each upper node = the sum of its two children.", "Questions and updates are both fast."],
    "Building O(n). Question and update O(log n).",
    "Changing only the leaf and not the sums above it.",
    ["One value changed. How many nodes change?", ["Those from the leaf to the root", "All", "Only the leaf"]],
    [["Neeche 5, 3, 8, 6.", "At the bottom: 5, 3, 8, 6."], ["{} + {} = {}", "{} + {} = {}"], ["8 ko badal kar 1 kiya.", "Changed 8 to 1."], ["Upar ka jod: {}", "Sum above: {}"], ["Sawaal: index 1 se 3 ka jod? Leaf 3 lo.", "Question: sum of index 1 to 3? Take leaf 3."], ["Leaf 1 aur 6 ka baap {} seedha lo.", "Take {}, the parent of leaves 1 and 6, directly."], ["Jawab: {}", "Answer: {}"]]);

  L("fenwick", "Fenwick tree (BIT)",
    "Each box looks after the sum of a few neighbours: some of 1, some of 2, some of 4.",
    ["Index starts at 1.", "<code>i &amp; -i</code> tells how many numbers a box covers.", "Prefix sum: jump backwards. Update: jump forwards."],
    "Both jobs are O(log n). The code is shorter than a segment tree.",
    "Use index 0 and i &amp; -i is 0, so the loop never ends.",
    ["What is 6 &amp; -6?", ["2", "6", "1"]],
    [["Neeche index 1 se 8.", "Indexes 1 to 8 are below."], ["{} ko {} mein joda.", "Added {} into {}."], ["{}: {} = {}", "{}: {} = {}"]]);

  L("graph", "What is a graph?",
    "Friends and friendships: each friend is a dot, each friendship a line.",
    ["<b>Node</b> = dot, <b>edge</b> = the line joining dots.", "An edge can have an arrow (directed) or a number (weight).", "Computers usually store an <b>adjacency list</b>."],
    "An adjacency list takes O(V + E) space. A matrix takes O(V²).",
    "In an undirected graph, forgetting to add the edge both ways.",
    ["What kind of graph is Facebook friendship?", ["Undirected", "Directed", "Tree"]],
    [["6 node.", "6 nodes."], ["{} aur {} jude.", "{} and {} are joined."], ["B ke padosi: {}", "Neighbours of B: {}"]]);

  L("bfs", "BFS: like ripples",
    "Throw a stone in water. The ripple reaches near places first, then far ones.",
    ["First all neighbours, then their neighbours.", "A <b>queue</b> and a <b>visited</b> set.", "In a graph without weights it gives the shortest path."],
    "O(V + E).",
    "Mark as seen when you put it in the queue, or a node enters twice.",
    ["Which structure does BFS use?", ["Queue", "Stack", "Heap"]],
    [["A se shuru.", "Start at A."], ["{} ko queue se nikala.", "Took {} out of the queue."], ["{} naya hai, line mein lagao.", "{} is new, add it to the line."], ["Sab ghoom liye.", "Visited everything."]]);

  L("dfs", "DFS: go deep",
    "In a maze, follow one path to the end. If it is blocked, come back and try the next.",
    ["Go as deep as you can.", "Then come back (backtrack).", "Done with recursion or a stack."],
    "O(V + E).",
    "Without visited you will go round and round.",
    ["What does DFS do first?", ["Goes deep", "Looks at all neighbours", "Sorts"]],
    [["{} par pahunche.", "Reached {}."], ["{} naya hai, andar jao.", "{} is new, go in."], ["{} ke sab padosi ho gaye, wapas.", "All neighbours of {} done, go back."]]);

  L("topo", "Topological sort",
    "Getting dressed: socks first, then shoes. Some jobs must come before others.",
    ["A graph with arrows and no loops (DAG).", "Whoever has no incoming arrow (indegree 0) goes first.", "Remove it, line up the new zeros."],
    "O(V + E).",
    "A graph with a loop has no topological order.",
    ["Who comes first?", ["The one with indegree 0", "The one with most arrows", "Anyone"]],
    [["Bracket mein: kitne kaam pehle zaroori.", "In brackets: how many jobs must come before."], ["Jinka 0 hai, woh taiyaar.", "Those with 0 are ready."], ["{} kar liya.", "Done: {}."], ["{} ka ek intezaar kam.", "{} has one less thing to wait for."], ["{} ab taiyaar.", "{} is ready now."]]);

  L("dijkstra", "Dijkstra: shortest path",
    "A maps app: many roads from home to school, you want the one with the least distance.",
    ["Start distance is 0, the rest ∞.", "Pick the nearest node that is not final yet.", "If going through it is cheaper for a neighbour, update that distance."],
    "With a heap, O((V + E) log V).",
    "With negative weights Dijkstra can be wrong. Then use Bellman-Ford.",
    ["How does Dijkstra pick the next node?", ["Smallest distance", "By alphabet", "Random"]],
    [["A ki doori 0, baaki anant.", "Distance of A is 0, the rest infinite."], ["Sabse paas: {} ({})", "Nearest: {} ({})"], ["{}: {} + {} = {}, abhi {}", "{}: {} + {} = {}, now {}"], ["Sasta raasta! {} = {}", "A cheaper path! {} = {}"], ["Hari lines sabse chhote raaste hain.", "The green lines are the shortest paths."]]);

  L("bellman", "Bellman-Ford: roads with minus cost",
    "Some roads pay you to walk them (minus cost). Check every road again and again.",
    ["Check all edges <b>V-1 times</b>.", "Update whenever you find something cheaper.", "If it still gets cheaper after that, there is a <b>negative cycle</b>."],
    "O(V × E). Slower than Dijkstra but handles minus.",
    "Running only one round. The answer stays incomplete.",
    ["How many rounds are needed (V nodes)?", ["V - 1", "1", "V × V"]],
    [["Shuru.", "Start."], ["Round {}: {} se {}", "Round {}: {} to {}"], ["{} ab {}", "{} is now {}"], ["Aur sasta nahi ho sakta. Negative cycle nahi.", "It cannot get cheaper. No negative cycle."]]);

  L("floyd", "Floyd-Warshall: all pairs",
    "A table of distances from every city to every city. Ask: is it cheaper to go through a third city?",
    ["A table <code>d[i][j]</code>.", "Try each middle node k one by one.", "If <code>d[i][k] + d[k][j]</code> is smaller, write it."],
    "O(V³). For small graphs.",
    "The k loop must be the outermost.",
    ["Which loop is outermost?", ["k (the middle node)", "i", "j"]],
    [["Seedhe raaston ki table.", "The table of direct roads."], ["Ab {} se hokar jaana try karo.", "Now try going through {}."], ["{} se {} via {} = {}", "{} to {} via {} = {}"], ["Ho gaya.", "Done."]]);

  L("dsu", "Union-Find",
    "Groups in school: when two children become friends, their groups become one. Ask for the leader to know the group.",
    ["<code>find(x)</code>: the leader of the group.", "<code>union(a, b)</code>: one leader goes under the other.", "Same leader means same group."],
    "With path shortening and joining by size, almost O(1).",
    "Writing parent[b] = a instead of using the leaders. Groups break.",
    ["How do you know A and D are in one group?", ["Both have the same find", "They are neighbours", "By name"]],
    [["Sab apne apne leader.", "Everyone is their own leader."], ["union({}, {}): leaders {} aur {}", "union({}, {}): leaders {} and {}"], ["Pehle se ek group. Kuch nahi karna.", "Already one group. Nothing to do."], ["{} ab {} ke neeche.", "{} is now under {}."]]);

  L("kruskal", "Kruskal: the cheap network (MST)",
    "Connect the houses of a village with the least wire.",
    ["Sort edges from cheap to costly.", "Take each one that makes no loop.", "Use Union-Find to catch loops."],
    "O(E log E) because of sorting.",
    "Not checking for loops.",
    ["How many edges in the MST of 6 nodes?", ["5", "6", "8"]],
    [["Sabse sasti edge se shuru.", "Start with the cheapest edge."], ["{} se {}, lagat {}", "{} to {}, cost {}"], ["Le liya.", "Taken."], ["Chakkar banega. Chhodo.", "It would make a loop. Skip."], ["Sab ghar jud gaye.", "All houses are connected."]]);

  L("prim", "Prim: grow the tree",
    "Start the wire from one house. Each time connect the nearest new house.",
    ["Start from one node.", "Pick the cheapest edge leaving the connected part.", "Stop when all are connected."],
    "With a heap, O(E log V). The plain code above is O(V × E).",
    "Taking an edge whose two ends are already inside.",
    ["What do Prim and Kruskal both build?", ["A minimum spanning tree", "A shortest path", "A sorted list"]],
    [["A se shuru.", "Start at A."], ["Bahar jaati edges (rangeen). Sabse sasti: {}", "Edges going out (coloured). Cheapest: {}"], ["{} se {} jod diya.", "Joined {} to {}."], ["Sab jud gaye.", "All connected."]]);

  L("activity", "Greedy: as many shows as possible",
    "A fair has many shows. To watch the most, pick the one that ends soonest.",
    ["<b>Greedy</b>: always take what is best right now.", "Sort shows by their end time.", "Take each one that starts after the last one ends."],
    "O(n log n) because of sorting.",
    "Greedy is not right for every problem, such as making change with odd coin values.",
    ["How did we sort the shows?", ["By end time", "By start time", "By length"]],
    [["Khatam hone ke time se lage hue shows.", "Shows arranged by end time."], ["Show {} se {}. Pichla {} par khatam.", "Show {} to {}. The last one ends at {}."], ["Le liya.", "Taken."], ["Takraata hai. Chhoda.", "It clashes. Skipped."], ["Itne show dekh sakte ho (hare).", "You can watch these shows (green)."]]);

  L("huffman", "Huffman coding",
    "You give a short nickname to a word you say daily. Give frequent letters short codes.",
    ["Count how often each letter appears.", "Join the two smallest into one node.", "Left = 0, right = 1."],
    "O(n log n).",
    "Choose the two smallest again each time, including the new node.",
    ["What code does the most frequent letter get?", ["A short one", "A long one", "Same as the others"]],
    [["Har akshar aur uski ginti.", "Each letter and its count."], ["Do sabse chhote: {} aur {}", "The two smallest: {} and {}"], ["Jodkar {}", "Joined: {}"], ["Root se chalo: baayein 0, daayein 1.", "Walk from the root: left 0, right 1."]]);

  L("fib", "What is DP: Fibonacci",
    "Work out 2 + 2 + 2 once and remember it. Asked again, answer at once.",
    ["A big question is made of smaller ones.", "The same small question comes again and again.", "<b>Write answers in a table</b>. That is DP."],
    "Remembering makes it O(n). Plain recursion is about O(2ⁿ).",
    "Getting the base values (0 and 1) wrong.",
    ["What is the main idea of DP?", ["Work it out once, remember it", "Work it out every time", "Sort everything"]],
    [["fib(0) = 0, fib(1) = 1", "fib(0) = 0, fib(1) = 1"], ["{} + {} = {}", "{} + {} = {}"], ["fib({}) = {}", "fib({}) = {}"]],
    "Type one number from 2 to 12.");

  L("kadane", "Kadane: the best stretch",
    "In a game you win and lose points. In which rounds in a row did you earn the most?",
    ["At each spot ask: carry the old run, or start fresh here?", "<code>cur = max(x, cur + x)</code>", "Remember the biggest cur."],
    "O(n) time, O(1) space.",
    "Starting best at 0. If all numbers are negative the answer is wrong.",
    ["What is the answer for [-3, -1, -2]?", ["-1", "0", "-6"]],
    [["Pehle se shuru.", "Start with the first."], ["Purana bojh tha. {} se naya shuru.", "The old run was a burden. Start fresh at {}."], ["{} saath joda.", "Added {} to the run."], ["Naya record {}", "New record {}"], ["Sabse bada jod: {}", "Biggest sum: {}"]]);

  L("coin", "Coin change",
    "A shopkeeper must return 11 rupees with the fewest coins. Coins: 1, 5, 6.",
    ["<code>dp[x]</code> = fewest coins for x rupees.", "Try each coin as the last coin.", "<code>dp[x] = 1 + min(dp[x - coin])</code>"],
    "O(amount × number of coins).",
    "Greedy (biggest coin first) gives 6+1+1+1+1+1 = 6 coins here. The right answer is 5+6 = 2.",
    ["Coins 1, 5, 6. How many for 10 rupees?", ["2", "5", "3"]],
    [["0 rupaye ke liye 0 sikke.", "0 coins for 0 rupees."], ["{} rupaye, aakhri sikka {}: {} sikke. Best {}", "{} rupees, last coin {}: {} coins. Best {}"], ["Jawab: {} sikke", "Answer: {} coins"]],
    "Type one number from 1 to 14.");

  L("knapsack", "0/1 Knapsack",
    "The bag holds only 5 kilos. Which toys give the most joy?",
    ["For each thing: take it or leave it.", "<code>dp[i][w]</code> = first i things, a bag of w kilos.", "Keep whichever gives more."],
    "O(things × W).",
    "Writing dp[i][w-wt] lets you take a thing many times. You need dp[i-1].",
    ["What does 0/1 mean?", ["Take a thing fully or not at all", "You may take half", "Take it any number of times"]],
    [["Line = cheezein, column = bag ka wazan.", "Rows = things, columns = bag weight."], ["Cheez {} chhodi: {}", "Left thing {}: {}"], ["Lene par {}. Best {}", "If taken: {}. Best {}"], ["Sabse zyada khushi: {}", "Most joy: {}"]]);

  L("lcs", "Longest common subsequence",
    "Two friends have song lists. How many songs appear in both in the same order?",
    ["Letters match: diagonal + 1.", "They differ: the bigger of up and left.", "The answer is in the last box."],
    "O(m × n).",
    "A subsequence need not be continuous. A substring must be.",
    ["LCS of \"ABC\" and \"AC\"?", ["2", "1", "3"]],
    [["Khaali string ke saath 0.", "0 against an empty string."], ["{} mil gaya: tirchha + 1 = {}", "{} matches: diagonal + 1 = {}"], ["{} aur {} alag: bada lo = {}", "{} and {} differ: take the bigger = {}"], ["LCS ki lambai: {}", "Length of LCS: {}"]]);

  L("lis", "Longest increasing subsequence",
    "Pick some children from a line (keep the order) so heights keep rising. How many at most?",
    ["<code>dp[i]</code> = longest rising line ending at i.", "You can join after any smaller earlier number.", "The biggest dp is the answer."],
    "This way is O(n²). With binary search it is O(n log n).",
    "Returning dp[-1]. The answer is max(dp).",
    ["LIS of [5, 4, 3]?", ["1", "3", "0"]],
    [["Har koi akela 1 lambai ka.", "Each one alone has length 1."], ["{} chhota hai {} se?", "Is {} smaller than {}?"], ["Line lambi hui: {}", "The line grew: {}"], ["Sabse lambi: {}", "Longest: {}"]]);

  L("paths", "Counting paths in a grid",
    "An ant wants to go from the top left corner to the bottom right, only right or down. How many paths?",
    ["First row and first column: only 1 path.", "Others: paths from above + paths from the left.", "The last box is the answer."],
    "O(R × C).",
    "Leaving the first row as 0. Then everything stays 0.",
    ["How many paths in a 2 × 2 grid?", ["2", "1", "4"]],
    [["Kinare wale sab 1.", "All edge boxes are 1."], ["{} + {} = {}", "{} + {} = {}"], ["Kul raaste: {}", "Total paths: {}"]]);

  L("naive", "Finding a pattern: the plain way",
    "To find a word in a book: put your finger at each place and match letter by letter.",
    ["Place the pattern at every starting point.", "Match letters one by one.", "On a mismatch, move the pattern one step."],
    "Worst case O(n × m).",
    "Loop up to len(text) - len(pat) + 1. Forget the +1 and the last spot is missed.",
    ["What does this method do on a mismatch?", ["Shifts the pattern one step", "Stops", "Goes backwards"]],
    [["{} aur {} mile.", "{} and {} match."], ["{} aur {} alag.", "{} and {} differ."], ["Pattern mil gaya, index {}", "Found the pattern, index {}"], ["Ek ghar aage.", "One step forward."]]);

  L("kmp", "KMP: do not read again",
    "While learning a song, after a slip you do not restart from the very beginning; you go on from what was still right.",
    ["The pattern's <b>lps</b> table: how much of its start matches its end.", "On a mismatch, never go back in the text.", "Shift the pattern using lps."],
    "O(n + m).",
    "Mixing up lps[j] and lps[j - 1].",
    ["What is the benefit of KMP?", ["It never goes back in the text", "It sorts", "It uses no memory"]],
    [["lps[{}] = {}", "lps[{}] = {}"], ["{} aur {} mile.", "{} and {} match."], ["{} aur {} alag.", "{} and {} differ."], ["Pattern koodkar aage. Text wahin.", "The pattern jumps ahead. The text stays."], ["Mil gaya, index {}", "Found, index {}"]]);

  L("rabin", "Rabin-Karp: match by number",
    "Make a \"number\" for each window. Different numbers mean different words for sure, so no need to match letters.",
    ["Compute the hash of the pattern.", "Compute the window hash as you slide.", "Check letters only when the hashes match."],
    "With a rolling hash, usually O(n + m). The easy hash above re-adds each window: O(n × m).",
    "Same hash does not mean same string. Always check.",
    ["The hash matched. Now what?", ["Check the letters", "Answer at once", "Skip it"]],
    [["Pehle pattern ka hash.", "First, the hash of the pattern."], ["{} ka hash {}, mila!", "Hash of {} is {}, a match!"], ["{} ka hash {}, alag.", "Hash of {} is {}, different."], ["Akshar bhi same.", "The letters match too."], ["Akshar alag: nakli match.", "Letters differ: a false match."], ["Index {} par mila.", "Found at index {}."]]);
})(DSA);
