// "Your turn" questions and two more quiz questions per lesson. Used by build.js only. Plain text, no HTML.
// M(id, practice: 2 x [en, hinglish, answer en, answer hinglish], quiz: 2 x [en, hinglish, [right, wrong, wrong]])
// An option is a string, or [en, hinglish] when the two languages differ.
const MORE = (module.exports = {});
const M = (id, practice, quiz) => (MORE[id] = { practice, quiz });
const yes = ["Yes", "Haan"], no = ["No", "Nahi"];

M("intro", [
  ["Run the toy code on [4, 8, 1]. What gets printed?", "Khilone wala code [4, 8, 1] par chalao. Kya print hoga?", "8. biggest starts at 4, changes to 8, and 1 does not beat it.", "8. biggest 4 se shuru, 8 ban jata hai, aur 1 use hara nahi pata."],
  ["For [7, 3, 9, 5], how many times does biggest change inside the loop?", "[7, 3, 9, 5] mein loop ke andar biggest kitni baar badalta hai?", "Once, when it sees 9.", "Ek baar, jab 9 milta hai."]],
 [["A list of marks is a...", "Marks ki list kya hai?", [["Data structure", "Data structure"], ["Algorithm", "Algorithm"], ["Computer", "Computer"]]],
  ["Finding the biggest mark step by step is a...", "Sabse bada number ek-ek karke dhundhna kya hai?", ["Algorithm", "Data structure", ["Variable", "Variable"]]]]);

M("bigo", [
  ["n = 10. How many times does the inner line run in two nested loops?", "n = 10. Do nested loop mein andar wali line kitni baar chalegi?", "100 times (10 × 10).", "100 baar (10 × 10)."],
  ["16 sorted items, halving each time. How many halvings until 1 is left?", "16 items, har baar aadha. 1 bachne tak kitni baar aadha karna padega?", "4: 16, 8, 4, 2, 1.", "4 baar: 16, 8, 4, 2, 1."]],
 [["Which grows slowest?", "Sabse dheere kaunsa badhta hai?", ["O(log n)", "O(n)", "O(n²)"]],
  ["Reading a[5] from a list takes...", "List se a[5] padhne mein kitna samay?", ["O(1)", "O(n)", "O(n²)"]]]);

M("array", [
  ["a = [10, 20, 30, 40]. What is a[3]?", "a = [10, 20, 30, 40]. a[3] kya hai?", "40, because counting starts at 0.", "40, kyunki ginti 0 se shuru hoti hai."],
  ["You insert at index 0 of an array with 5 items. How many items move?", "5 items wali array ke index 0 par daalna hai. Kitne items khisakenge?", "All 5.", "Paanchon."]],
 [["What is the first index of an array?", "Array ka pehla index kya hai?", ["0", "1", "-5"]],
  ["Where is adding the cheapest?", "Kahan jodna sabse sasta hai?", [["At the end", "Aakhir mein"], ["At the start", "Shuru mein"], ["In the middle", "Beech mein"]]]]);

M("string", [
  ["Is \"abca\" a palindrome? At which pair does it fail?", "\"abca\" palindrome hai? Kis jodi par fail hota hai?", "No. a and a match, then b and c differ.", "Nahi. a aur a mil gaye, phir b aur c alag nikle."],
  ["Which pairs are compared for \"abba\"?", "\"abba\" mein kaunsi jodiyan compare hongi?", "a with a, then b with b. Both match, so it is a palindrome.", "a se a, phir b se b. Dono mile, to palindrome hai."]],
 [["Where do the two fingers start?", "Dono ungliyan kahan se shuru hoti hain?", [["Start and end", "Shuru aur aakhir"], ["Both at the start", "Dono shuru mein"], ["Both in the middle", "Dono beech mein"]]],
  ["The first and last letters differ. What now?", "Pehla aur aakhri akshar alag hain. Ab?", [["Stop: not a palindrome", "Ruko: palindrome nahi"], ["Move inwards", "Andar badho"], ["Start again", "Dobara shuru karo"]]]]);

M("matrix", [
  ["m = [[1,2,3],[4,5,6],[7,8,9]]. Add m[0][0] + m[1][1] + m[2][2].", "m = [[1,2,3],[4,5,6],[7,8,9]]. m[0][0] + m[1][1] + m[2][2] jodo.", "1 + 5 + 9 = 15, the diagonal.", "1 + 5 + 9 = 15, yeh tirchi line hai."],
  ["How many boxes are visited in a 3 × 4 matrix?", "3 × 4 matrix mein kitne dibbe dekhne padenge?", "12.", "12."]],
 [["In m[r][c], what is r?", "m[r][c] mein r kya hai?", [["Row", "Row (aadi line)"], ["Column", "Column (khadi line)"], ["Value", "Value"]]],
  ["Time to visit an n × n matrix?", "n × n matrix poori dekhne ka time?", ["O(n²)", "O(n)", "O(1)"]]]);

M("bits", [
  ["Write 12 in binary.", "12 ko binary mein likho.", "1100 (8 + 4).", "1100 (8 + 4)."],
  ["What does count_ones(7) return?", "count_ones(7) kya dega?", "3, because 7 is 111.", "3, kyunki 7 = 111."]],
 [["What is 8 & 1?", "8 & 1 kitna hai?", ["0", "1", "8"]],
  ["What is 20 >> 1?", "20 >> 1 kitna hai?", ["10", "40", "19"]]]);

M("linear", [
  ["a = [4, 9, 2, 7]. How many boxes are checked to find 7?", "a = [4, 9, 2, 7]. 7 dhundhne mein kitne dibbe dekhne padenge?", "4, all of them.", "4, saare."],
  ["What does search([4, 9, 2, 7], 5) return?", "search([4, 9, 2, 7], 5) kya dega?", "-1, because 5 is not there.", "-1, kyunki 5 hai hi nahi."]],
 [["Worst case time of linear search?", "Linear search ka sabse bura time?", ["O(n)", "O(1)", "O(log n)"]],
  ["The target is the first item. How many checks?", "Target pehla hi item hai. Kitne check?", ["1", "0", ["All of them", "Saare"]]]]);

M("binary", [
  ["a = [1, 3, 5, 7, 9, 11], target 9. Which value is looked at first?", "a = [1, 3, 5, 7, 9, 11], target 9. Sabse pehle kaunsi value dekhi jayegi?", "5 (index 2).", "5 (index 2)."],
  ["Same list, target 3. Which values are looked at, in order?", "Wahi list, target 3. Kaunsi values is order mein dekhi jayengi?", "5, then 1, then 3.", "5, phir 1, phir 3."]],
 [["Middle is smaller than the target. Which half stays?", "Beech wala target se chhota hai. Kaunsa aadha bachega?", [["Right", "Daayan"], ["Left", "Baayan"], ["Both", "Dono"]]],
  ["Time of binary search?", "Binary search ka time?", ["O(log n)", "O(n)", "O(n²)"]]]);

M("twopointer", [
  ["a = [1, 3, 4, 6, 8, 11], target 10. First sum is 12. Which pointer moves?", "a = [1, 3, 4, 6, 8, 11], target 10. Pehla jod 12 hai. Kaunsa pointer hilega?", "The big end moves back, from 11 to 8.", "Bade wala sira peeche aayega, 11 se 8 par."],
  ["Which pair is finally found?", "Aakhir mein kaunsi jodi milegi?", "4 and 6.", "4 aur 6."]],
 [["What does the array need to be?", "Array kaisi honi chahiye?", [["Sorted", "Sorted"], ["Empty", "Khali"], ["All positive", "Saare positive"]]],
  ["When do we give up?", "Haar kab maante hain?", [["When the pointers meet", "Jab dono pointer mil jayein"], ["After the first sum", "Pehle jod ke baad"], ["Never", "Kabhi nahi"]]]]);

M("window", [
  ["a = [4, 2, 7], k = 2. What is the biggest window sum?", "a = [4, 2, 7], k = 2. Sabse bada window sum?", "9 (2 + 7). The first window was 6.", "9 (2 + 7). Pehla window 6 tha."],
  ["The window [2, 1, 5] slides and 1 comes in. What is the new sum?", "Window [2, 1, 5] aage khiska aur 1 andar aaya. Naya sum?", "8 + 1 - 2 = 7.", "8 + 1 - 2 = 7."]],
 [["Why is sliding faster than adding again?", "Khiskana dobara jodne se tez kyun?", [["Only two numbers change", "Sirf do number badalte hain"], ["It skips numbers", "Number chhod deta hai"], ["It sorts first", "Pehle sort karta hai"]]],
  ["Time of the sliding window method?", "Sliding window ka time?", ["O(n)", "O(n × k)", "O(n²)"]]]);

M("prefix", [
  ["a = [3, 1, 4, 1, 5]. Write the prefix array.", "a = [3, 1, 4, 1, 5]. Prefix array likho.", "[0, 3, 4, 8, 9, 14].", "[0, 3, 4, 8, 9, 14]."],
  ["Using it, what is the sum from index 2 to 4?", "Usse index 2 se 4 tak ka sum nikalo.", "p[5] - p[2] = 14 - 4 = 10.", "p[5] - p[2] = 14 - 4 = 10."]],
 [["After building, how fast is one range sum?", "Banne ke baad ek range sum kitna tez?", ["O(1)", "O(n)", "O(log n)"]],
  ["What is p[0]?", "p[0] kya hota hai?", ["0", "a[0]", "1"]]]);

M("hash", [
  ["Table size 5. Which slot gets key 10?", "Table size 5. Key 10 kis slot mein?", "Slot 0, because 10 % 5 = 0.", "Slot 0, kyunki 10 % 5 = 0."],
  ["12 and 7 are already in. Now add 17. What is in slot 2?", "12 aur 7 pehle se hain. Ab 17 daalo. Slot 2 mein kya hai?", "[12, 7, 17], all three collide.", "[12, 7, 17], teeno takra gaye."]],
 [["Two keys land in one slot. This is called...", "Do keys ek hi slot mein aayin. Ise kya kehte hain?", ["Collision", "Rotation", "Recursion"]],
  ["Average time to find a key in a good hash table?", "Achhi hash table mein key dhundhne ka average time?", ["O(1)", "O(n)", "O(n²)"]]]);

M("bubble", [
  ["[4, 1, 3, 2]: write the array after the first round.", "[4, 1, 3, 2]: pehle round ke baad array likho.", "[1, 3, 2, 4]. 4 has bubbled to the end.", "[1, 3, 2, 4]. 4 bulbule ki tarah aakhir mein pahunch gaya."],
  ["And after the second round?", "Aur doosre round ke baad?", "[1, 2, 3, 4].", "[1, 2, 3, 4]."]],
 [["Bubble sort compares which items?", "Bubble sort kinko compare karta hai?", [["Neighbours", "Padosi"], ["First and last", "Pehla aur aakhri"], ["Random ones", "Koi bhi"]]],
  ["Usual time of bubble sort?", "Bubble sort ka aam time?", ["O(n²)", "O(n)", "O(log n)"]]]);

M("selection", [
  ["[5, 2, 8, 1]: write the array after the first round.", "[5, 2, 8, 1]: pehle round ke baad array likho.", "[1, 2, 8, 5]. 1 and 5 swapped places.", "[1, 2, 8, 5]. 1 aur 5 ne jagah badli."],
  ["After the second round?", "Doosre round ke baad?", "[1, 2, 8, 5], unchanged: 2 was already the smallest left.", "[1, 2, 8, 5], koi badlav nahi: 2 pehle se sahi jagah tha."]],
 [["What does each round look for?", "Har round kya dhundhta hai?", [["The smallest left", "Bache hue mein sabse chhota"], ["The middle one", "Beech wala"], ["A pair", "Ek jodi"]]],
  ["Is it faster on already sorted data?", "Pehle se sorted data par tez hota hai?", [no, yes, ["Only for small n", "Sirf chhote n par"]]]]);

M("insertion", [
  ["Left part [2, 5, 8] is sorted. Insert 3. How many cards shift?", "Baayan hissa [2, 5, 8] sorted hai. 3 daalo. Kitne card khisakenge?", "2 cards: 8 and 5.", "2 card: 8 aur 5."],
  ["What is the result?", "Result kya hoga?", "[2, 3, 5, 8].", "[2, 3, 5, 8]."]],
 [["Which part is always sorted?", "Kaunsa hissa hamesha sorted rehta hai?", [["The left", "Baayan"], ["The right", "Daayan"], ["None", "Koi nahi"]]],
  ["Time on already sorted data?", "Pehle se sorted data par time?", ["O(n)", "O(n²)", "O(n log n)"]]]);

M("merge", [
  ["Merge [2, 7] and [3, 4]. Write the result.", "[2, 7] aur [3, 4] ko merge karo.", "[2, 3, 4, 7].", "[2, 3, 4, 7]."],
  ["How many times do you halve 8 items to reach single items?", "8 items ko akela karne tak kitni baar aadha karoge?", "3 times: 8, 4, 2, 1.", "3 baar: 8, 4, 2, 1."]],
 [["Merge needs the two parts to be...", "Merge ke liye dono hisse kaise hone chahiye?", [["Sorted", "Sorted"], ["Equal", "Barabar"], ["Empty", "Khali"]]],
  ["The idea of splitting, solving and joining is called...", "Todo, hal karo, jodo: is idea ka naam?", ["Divide and conquer", "Greedy", "Hashing"]]]);

M("quick", [
  ["[5, 2, 8, 1, 4], pivot 4. Write the array after one partition (use the lesson's method).", "[5, 2, 8, 1, 4], pivot 4. Ek partition ke baad array likho (lesson wale tareeke se).", "[2, 1, 4, 5, 8].", "[2, 1, 4, 5, 8]."],
  ["Which parts are sorted next?", "Ab kaunse hisse sort honge?", "[2, 1] on the left and [5, 8] on the right.", "Baayen [2, 1] aur daayen [5, 8]."]],
 [["Average time of quick sort?", "Quick sort ka average time?", ["O(n log n)", "O(n)", "O(n²)"]],
  ["Already sorted data with the last item as pivot gives...", "Sorted data aur aakhri item pivot ho to?", [["The slow case, O(n²)", "Dheema case, O(n²)"], ["The fastest case", "Sabse tez case"], ["An error always", "Hamesha error"]]]]);

M("counting", [
  ["a = [3, 1, 3, 0]. What are the counts of 0, 1, 2, 3?", "a = [3, 1, 3, 0]. 0, 1, 2, 3 ki ginti batao.", "1, 1, 0, 2.", "1, 1, 0, 2."],
  ["Write the sorted output.", "Sorted output likho.", "[0, 1, 3, 3].", "[0, 1, 3, 3]."]],
 [["Does counting sort compare two items?", "Counting sort do items compare karta hai?", [no, yes, ["Only once", "Sirf ek baar"]]],
  ["What is a bad input for it?", "Iske liye bura input kaunsa?", [["Few numbers with a huge range", "Thode number par bahut badi range"], ["Many repeated small numbers", "Bahut saare chhote repeat number"], ["Sorted small numbers", "Sorted chhote number"]]]]);

M("heapsort", [
  ["The max heap is [9, 5, 8, 1, 2, 3]. Which two values are swapped first?", "Max heap [9, 5, 8, 1, 2, 3] hai. Pehle kaunsi do values swap hongi?", "9 (top) and 3 (last).", "9 (upar) aur 3 (aakhri)."],
  ["Index of the children of index 1?", "Index 1 ke bachche kis index par?", "3 and 4 (2i + 1 and 2i + 2).", "3 aur 4 (2i + 1 aur 2i + 2)."]],
 [["Time of heap sort?", "Heap sort ka time?", ["O(n log n)", "O(n²)", "O(n)"]],
  ["Where does the biggest go after the first swap?", "Pehle swap ke baad sabse bada kahan jata hai?", [["To the end", "Aakhir mein"], ["To the start", "Shuru mein"], ["To the middle", "Beech mein"]]]]);

M("linked", [
  ["List 1 → 2 → 3. You remove 2. What changes?", "List 1 → 2 → 3. 2 hatana hai. Kya badlega?", "The next of 1 now points to 3.", "1 ka next ab 3 ko dikhayega."],
  ["To insert X after node p, which arrow do you set first?", "Node p ke baad X daalna hai. Pehle kaunsa teer lagaoge?", "X.next = p.next, and only then p.next = X. The other order loses the rest of the list.", "X.next = p.next, uske baad p.next = X. Ulta kiya to baaki list kho jayegi."]],
 [["What does each node hold?", "Har node mein kya hota hai?", [["A value and the next address", "Value aur agle ka address"], ["Only a value", "Sirf value"], ["An index number", "Index number"]]],
  ["Adding at the head takes...", "Head par jodne mein kitna time?", ["O(1)", "O(n)", "O(n²)"]]]);

M("reverse", [
  ["1 → 2 → 3. After the first loop turn, what are prev and cur?", "1 → 2 → 3. Loop ke pehle chakkar ke baad prev aur cur kya hain?", "prev is node 1, cur is node 2.", "prev node 1 hai, cur node 2."],
  ["At that moment, where does node 1 point?", "Us waqt node 1 kise dikhata hai?", "To None. It is the new tail.", "None ko. Ab wahi poonch hai."]],
 [["Why save nxt before turning the arrow?", "Teer ghumane se pehle nxt kyun bachate hain?", [["Or the rest of the list is lost", "Warna baaki list kho jati hai"], ["To count nodes", "Node ginne ke liye"], ["To sort", "Sort karne ke liye"]]],
  ["Extra memory used by this method?", "Is tareeke mein extra memory?", ["O(1)", "O(n)", "O(n²)"]]]);

M("cycle", [
  ["next_of = [1, 2, 3, 4, 2], start 0. Where are slow and fast after one turn?", "next_of = [1, 2, 3, 4, 2], shuru 0. Ek chakkar ke baad slow aur fast kahan?", "slow at 1, fast at 2.", "slow 1 par, fast 2 par."],
  ["At which node do they meet?", "Dono kis node par milte hain?", "At node 3, on the third turn.", "Node 3 par, teesre chakkar mein."]],
 [["The list ends in None. Can slow and fast meet again?", "List None par khatam hoti hai. Kya slow aur fast dobara milenge?", [no, yes, ["Only if long", "Sirf lambi ho to"]]],
  ["How many steps does fast take each turn?", "fast har chakkar kitne kadam chalta hai?", ["2", "1", "3"]]]);

M("stack", [
  ["push A, push B, pop, push C. What is on top?", "push A, push B, pop, push C. Upar kya hai?", "C. The stack is [A, C].", "C. Stack [A, C] hai."],
  ["Now pop twice. What comes out?", "Ab do baar pop karo. Kya niklega?", "C first, then A.", "Pehle C, phir A."]],
 [["Which one works like a stack?", "Stack ki tarah kaun kaam karta hai?", [["A pile of plates", "Plates ka dher"], ["A ticket line", "Ticket ki line"], ["A phone book", "Phone book"]]],
  ["What does peek do?", "peek kya karta hai?", [["Looks at the top, removes nothing", "Upar wala dekhta hai, hatata nahi"], ["Removes the top", "Upar wala hatata hai"], ["Empties the stack", "Stack khali karta hai"]]]]);

M("brackets", [
  ["Check \"{[]}\". What is on the stack after reading \"{[\"?", "\"{[\" padhne ke baad stack mein kya hai?", "{ and [, with [ on top.", "{ aur [, jisme [ upar hai."],
  ["Is \"(()\" correct? Why?", "\"(()\" sahi hai? Kyun?", "No. One ( is left on the stack at the end.", "Nahi. Aakhir mein ek ( stack mein bach jata hai."]],
 [["The first letter is \")\". What happens?", "Pehla hi akshar \")\" hai. Kya hoga?", [["Wrong at once", "Turant galat"], ["It is pushed", "Push ho jayega"], ["It is skipped", "Chhod diya jayega"]]],
  ["Which structure does the check use?", "Yeh jaanch kaunsa structure use karti hai?", ["Stack", "Queue", "Tree"]]]);

M("queue", [
  ["enqueue 1, 2, 3, dequeue once, enqueue 4. Write the queue.", "1, 2, 3 daalo, ek baar nikalo, phir 4 daalo. Queue likho.", "[2, 3, 4].", "[2, 3, 4]."],
  ["Who comes out next?", "Agla kaun niklega?", "2.", "2."]],
 [["Which one works like a queue?", "Queue ki tarah kaun kaam karta hai?", [["A ticket line", "Ticket ki line"], ["A pile of plates", "Plates ka dher"], ["Undo", "Undo"]]],
  ["Which Python method takes from the front of a deque?", "deque ke aage se nikalne wala method?", ["popleft()", "pop()", "append()"]]]);

M("circular", [
  ["size 4, head = 2, count = 1. In which index does the next value go?", "size 4, head = 2, count = 1. Agli value kis index mein jayegi?", "(2 + 1) % 4 = 3.", "(2 + 1) % 4 = 3."],
  ["size 4, head = 3, count = 2. And now?", "size 4, head = 3, count = 2. Ab?", "(3 + 2) % 4 = 1.", "(3 + 2) % 4 = 1."]],
 [["When is the queue full?", "Queue kab bhari hoti hai?", ["count == size", "head == 0", "count == 0"]],
  ["What is the benefit of wrapping around?", "Ghoom kar shuru mein aane ka fayda?", [["Freed places are used again", "Khali jagah dobara kaam aati hai"], ["It sorts the data", "Data sort ho jata hai"], ["The array grows", "Array badi hoti hai"]]]]);

M("monostack", [
  ["Find the next greater for each item of [5, 3, 4].", "[5, 3, 4] ke har item ka next greater batao.", "[-1, 4, -1].", "[-1, 4, -1]."],
  ["In [1, 2, 3], how big does the stack ever get?", "[1, 2, 3] mein stack sabse bada kitna hota hai?", "Just 1: each new number answers the one before.", "Bas 1: har naya number pichhle ka jawab de deta hai."]],
 [["What does -1 in the answer mean?", "Jawab mein -1 ka matlab?", [["No bigger number to the right", "Daayen koi bada number nahi"], ["An error", "Error"], ["The smallest number", "Sabse chhota number"]]],
  ["Total time of this method?", "Is tareeke ka kul time?", ["O(n)", "O(n²)", "O(log n)"]]]);

M("recursion", [
  ["What is fact(3)? Write the calls.", "fact(3) kitna hai? Calls likho.", "fact(3) calls fact(2), which calls fact(1). Answer 6.", "fact(3) ne fact(2) bulaya, usne fact(1). Jawab 6."],
  ["How many calls of fact happen for fact(4)?", "fact(4) ke liye fact kitni baar chalta hai?", "4 calls: 4, 3, 2, 1.", "4 baar: 4, 3, 2, 1."]],
 [["No base case. What happens?", "Base case nahi hai. Kya hoga?", [["It calls until an error", "Error aane tak bulata rahega"], ["It returns 0", "0 lautayega"], ["It runs once", "Ek baar chalega"]]],
  ["Which call finishes first?", "Sabse pehle kaunsi call poori hoti hai?", [["The last one made", "Jo sabse aakhir mein bani"], ["The first one made", "Jo sabse pehle bani"], ["All together", "Sab ek saath"]]]]);

M("hanoi", [
  ["2 discs, from A to C. Write the moves.", "2 disc, A se C. Chaalein likho.", "A → B, A → C, B → C.", "A → B, A → C, B → C."],
  ["How many moves for 4 discs?", "4 disc ke liye kitni chaalein?", "15 (2⁴ - 1).", "15 (2⁴ - 1)."]],
 [["Can a big disc sit on a small one?", "Bada disc chhote par rakh sakte hain?", [no, yes, ["Only at the end", "Sirf aakhir mein"]]],
  ["Add one disc. The moves become about...", "Ek disc badhao. Chaalein lagbhag?", [["Double", "Dugni"], ["One more", "Ek zyada"], ["Same", "Utni hi"]]]]);

M("nqueens", [
  ["A queen is at row 0, column 0. Which columns are safe in row 1?", "Row 0, column 0 par rani hai. Row 1 mein kaunse column safe hain?", "Columns 2 and 3.", "Column 2 aur 3."],
  ["The code prints [1, 3, 0, 2]. Where is the queen of row 2?", "Code [1, 3, 0, 2] print karta hai. Row 2 ki rani kahan hai?", "Column 0.", "Column 0."]],
 [["No safe column in this row. What now?", "Is row mein koi safe column nahi. Ab?", [["Go back and move the previous queen", "Peeche jao, pichhli rani hatao"], ["Put it anyway", "Phir bhi rakh do"], ["Skip the row", "Row chhod do"]]],
  ["Can two queens share a diagonal?", "Do raniyan ek tirchi line par ho sakti hain?", [no, yes, ["Only in the corner", "Sirf kone mein"]]]]);

M("subsets", [
  ["Write all subsets of [1, 2].", "[1, 2] ke saare subsets likho.", "[1, 2], [1], [2], []. Four of them.", "[1, 2], [1], [2], []. Kul chaar."],
  ["For [1, 2, 3], which subset does the code print first and which last?", "[1, 2, 3] mein code pehle aur aakhir mein kaunsa subset print karta hai?", "First [1, 2, 3], last [].", "Pehle [1, 2, 3], aakhir mein []."]],
 [["How many choices per element?", "Har element ke liye kitne raaste?", ["2", "1", "3"]],
  ["How many subsets does an empty list have?", "Khali list ke kitne subsets?", ["1", "0", "2"]]]);

M("traversal", [
  ["Tree: 1 has children 2 and 3; 2 has 4 and 5; 3 has 6 and 7. Write the inorder.", "Tree: 1 ke bachche 2, 3; 2 ke 4, 5; 3 ke 6, 7. Inorder likho.", "4 2 5 1 6 3 7.", "4 2 5 1 6 3 7."],
  ["Same tree: write the postorder.", "Wahi tree: postorder likho.", "4 5 2 6 7 3 1.", "4 5 2 6 7 3 1."]],
 [["Which order visits the root first?", "Kis order mein root sabse pehle aata hai?", ["Preorder", "Inorder", "Postorder"]],
  ["Which order visits the root last?", "Kis order mein root sabse aakhir mein?", ["Postorder", "Preorder", "Inorder"]]]);

M("levelorder", [
  ["Same tree 1 to 7. After taking out 1, what is in the queue?", "Wahi 1 se 7 wala tree. 1 nikalne ke baad queue mein kya hai?", "[2, 3].", "[2, 3]."],
  ["After taking out 2?", "2 nikalne ke baad?", "[3, 4, 5].", "[3, 4, 5]."]],
 [["Another name for level order?", "Level order ka doosra naam?", ["BFS", "DFS", "Heap sort"]],
  ["Which is visited first?", "Pehle kaun dekha jata hai?", [["The root", "Root"], ["The leftmost leaf", "Sabse baayan patta"], ["The last leaf", "Aakhri patta"]]]]);

M("bst", [
  ["Tree has 50, 30, 70, 20, 40. Where does 60 go?", "Tree mein 50, 30, 70, 20, 40 hain. 60 kahan jayega?", "Left child of 70.", "70 ka baayan bachcha."],
  ["How do you find the smallest value?", "Sabse chhoti value kaise dhundhoge?", "Keep going left until you cannot. Here it is 20.", "Baayen chalte jao jab tak ja sako. Yahan 20 milega."]],
 [["Which walk gives sorted order?", "Kis walk se sorted list milti hai?", ["Inorder", "Preorder", "Postorder"]],
  ["Insert 1, 2, 3, 4, 5 into an empty BST. It looks like...", "Khali BST mein 1, 2, 3, 4, 5 daalo. Kaisa dikhega?", [["A straight line", "Seedhi line"], ["A balanced tree", "Santulit tree"], ["A circle", "Gola"]]]]);

M("avl", [
  ["Insert 30, 20, 10. What is the root after fixing?", "30, 20, 10 daalo. Theek karne ke baad root kaun?", "20, after a right rotation.", "20, right rotation ke baad."],
  ["A node has left height 3 and right height 1. Is it balanced?", "Node ki baayin height 3, daayin 1. Santulit hai?", "No, the difference is 2.", "Nahi, farak 2 hai."]],
 [["Why keep a tree balanced?", "Tree santulit kyun rakhte hain?", [["So search stays O(log n)", "Taaki search O(log n) rahe"], ["To use less memory", "Kam memory ke liye"], ["To allow repeats", "Repeat ke liye"]]],
  ["What fixes an unbalanced node?", "Bigde node ko kya theek karta hai?", ["Rotation", "Hashing", "Sorting"]]]);

M("heap", [
  ["Min heap gets 8, 5, 9, 2, 7. You pop once. What is on top now?", "Min heap mein 8, 5, 9, 2, 7 daale. Ek pop ke baad upar kya hai?", "5 (2 came out).", "5 (2 nikal gaya)."],
  ["Now push 1. Where does it end up?", "Ab 1 daalo. Woh kahan pahunchega?", "It climbs all the way to the top.", "Chadhte chadhte sabse upar."]],
 [["Time to push into a heap of n items?", "n items ke heap mein push ka time?", ["O(log n)", "O(1) always", "O(n²)"]],
  ["Which job suits a heap?", "Heap kis kaam ke liye achha?", [["Serving the most urgent first", "Sabse zaroori ko pehle dena"], ["Finding any word", "Koi bhi shabd dhundhna"], ["Reversing a list", "List ulti karna"]]]]);

M("trie", [
  ["Insert cat, car, cow. How many letter nodes are there?", "cat, car, cow daalo. Kitne akshar-node banenge?", "6: c, a, t, r, o, w.", "6: c, a, t, r, o, w."],
  ["What does starts_with(\"co\") give?", "starts_with(\"co\") kya dega?", "True, because of cow.", "True, cow ki wajah se."]],
 [["What is the end mark for?", "End mark kis liye hai?", [["To show a full word ends here", "Yahan poora shabd khatam hota hai"], ["To delete the word", "Shabd mitane ke liye"], ["To count letters", "Akshar ginne ke liye"]]],
  ["Search time depends mostly on...", "Search ka time mukhya roop se kis par?", [["The word's length", "Shabd ki lambai"], ["The number of words", "Shabdon ki ginti"], ["The alphabet order", "Akshar ke kram"]]]]);

M("segment", [
  ["Numbers [5, 3, 8, 6]. What is the root value?", "Numbers [5, 3, 8, 6]. Root ki value?", "22, the total.", "22, sabka jod."],
  ["Change 8 to 1. What is the root now?", "8 ko 1 kar do. Ab root?", "15.", "15."]],
 [["What does an upper node hold here?", "Yahan upar wale node mein kya hai?", [["Sum of its children", "Bachchon ka jod"], ["Its index", "Uska index"], ["The first value only", "Sirf pehli value"]]],
  ["Time of one update?", "Ek update ka time?", ["O(log n)", "O(n)", "O(n²)"]]]);

M("fenwick", [
  ["Values [3, 2, 5, 1, ...]. What does box 4 hold?", "Values [3, 2, 5, 1, ...]. Box 4 mein kya hai?", "11, the sum of the first four (4 & -4 = 4).", "11, pehle chaar ka jod (4 & -4 = 4)."],
  ["Which boxes are added for prefix(7)?", "prefix(7) ke liye kaunse box judte hain?", "Boxes 7, 6 and 4.", "Box 7, 6 aur 4."]],
 [["Where does a Fenwick index start?", "Fenwick ka index kahan se shuru?", ["1", "0", "-1"]],
  ["How do you move during an update?", "Update mein kaise badhte hain?", ["i += i & -i", "i -= i & -i", "i += 1"]]]);

M("graph", [
  ["Edges A-B, A-C, B-C, B-D. Who are B's neighbours?", "Edges A-B, A-C, B-C, B-D. B ke padosi kaun?", "A, C and D.", "A, C aur D."],
  ["An undirected graph has 8 edges. How many entries are in all adjacency lists together?", "Bina teer wale graph mein 8 edges hain. Saari adjacency lists mein kul kitni entries?", "16, each edge is written twice.", "16, har edge do baar likhi jati hai."]],
 [["Road lengths on a map are stored as...", "Map par sadak ki lambai kya hai?", [["Weights", "Weight"], ["Nodes", "Node"], ["Loops", "Loop"]]],
  ["Following someone online is usually a...", "Online kisi ko follow karna aam taur par?", [["Directed edge", "Teer wali edge"], ["Undirected edge", "Bina teer wali edge"], ["Node", "Node"]]]]);

M("bfs", [
  ["In the lesson graph, in what order does BFS from A print?", "Lesson wale graph mein A se BFS kis order mein print karega?", "A B C D E F.", "A B C D E F."],
  ["What is the fewest number of edges from A to F?", "A se F tak kam se kam kitni edges?", "3, for example A, B, D, F.", "3, jaise A, B, D, F."]],
 [["Why keep a visited set?", "visited set kyun rakhte hain?", [["So no node is done twice", "Taaki koi node do baar na ho"], ["To sort nodes", "Node sort karne ke liye"], ["To store weights", "Weight rakhne ke liye"]]],
  ["BFS visits which first?", "BFS pehle kise dekhta hai?", [["Nearer nodes", "Paas wale node"], ["Farthest nodes", "Sabse door wale"], ["Random nodes", "Koi bhi"]]]]);

M("dfs", [
  ["In the lesson graph, in what order does DFS from A print?", "Lesson wale graph mein A se DFS kis order mein print karega?", "A B C E D F.", "A B C E D F."],
  ["After reaching F, what happens?", "F par pahunchne ke baad kya hota hai?", "No unvisited neighbour, so it goes back up.", "Koi naya padosi nahi, to wapas upar jata hai."]],
 [["Which structure can replace recursion here?", "Yahan recursion ki jagah kya use ho sakta hai?", ["Stack", "Queue", "Heap"]],
  ["Does BFS or DFS promise the shortest path without weights?", "Bina weight ke sabse chhota raasta kaun pakka deta hai?", ["BFS", "DFS", ["Neither", "Koi nahi"]]]]);

M("topo", [
  ["In the lesson, write the full order that is printed.", "Lesson mein poora print hone wala order likho.", "wake, bath, bed, dress, school.", "wake, bath, bed, dress, school."],
  ["How many arrows come into school at the start?", "Shuru mein school mein kitne teer aate hain?", "2: from bed and from dress.", "2: bed se aur dress se."]],
 [["Can a graph with a loop be sorted this way?", "Loop wale graph ka topological sort ho sakta hai?", [no, yes, ["Only small ones", "Sirf chhote ka"]]],
  ["A real use of topological sort?", "Iska asli upyog?", [["Ordering tasks that depend on each other", "Ek doosre par tike kaam ka kram"], ["Finding a word", "Shabd dhundhna"], ["Adding numbers", "Number jodna"]]]]);

M("dijkstra", [
  ["A-B costs 4, A-C 2, B-C 1. What is the shortest distance A to B?", "A-B 4, A-C 2, B-C 1. A se B ki sabse chhoti doori?", "3, going through C.", "3, C se hokar."],
  ["With B-D = 5, what is the distance to D?", "B-D = 5 ho to D tak doori?", "3 + 5 = 8.", "3 + 5 = 8."]],
 [["Which edges break Dijkstra?", "Kaunsi edges par Dijkstra fail hota hai?", [["Negative ones", "Minus wali"], ["Big ones", "Badi wali"], ["Equal ones", "Barabar wali"]]],
  ["Which structure gives the nearest node quickly?", "Sabse paas wala node jaldi kaun deta hai?", ["Min heap", "Stack", "Trie"]]]);

M("bellman", [
  ["A-B 4, A-C 5, C-B -3. What is the final distance to B?", "A-B 4, A-C 5, C-B -3. B tak aakhri doori?", "2, because 5 - 3 beats 4.", "2, kyunki 5 - 3, 4 se sasta hai."],
  ["B-D costs 3. What is the distance to D?", "B-D 3 hai. D tak doori?", "2 + 3 = 5.", "2 + 3 = 5."]],
 [["Something still gets cheaper after V-1 rounds. It means...", "V-1 round ke baad bhi sasta ho raha hai. Matlab?", [["A negative cycle", "Negative cycle"], ["Too few nodes", "Node kam hain"], ["The answer is ready", "Jawab taiyaar hai"]]],
  ["Compared with Dijkstra, Bellman-Ford is...", "Dijkstra ke mukable Bellman-Ford?", [["Slower but handles minus costs", "Dheema, par minus cost sambhalta hai"], ["Faster in all cases", "Har haal mein tez"], ["Only for trees", "Sirf tree ke liye"]]]]);

M("floyd", [
  ["0→1 costs 3 and 1→2 costs 2. There is no direct 0→2. What is d[0][2] through 1?", "0→1 = 3, 1→2 = 2, seedha 0→2 nahi. 1 se hokar d[0][2]?", "5.", "5."],
  ["1→2 costs 2 and 2→3 costs 1. What is d[1][3]?", "1→2 = 2, 2→3 = 1. d[1][3]?", "3.", "3."]],
 [["Time of Floyd-Warshall with V nodes?", "V nodes par Floyd-Warshall ka time?", ["O(V³)", "O(V)", "O(log V)"]],
  ["What does it find?", "Yeh kya nikalta hai?", [["Shortest paths between all pairs", "Har jodi ke beech sabse chhota raasta"], ["A spanning tree", "Spanning tree"], ["A sorted order", "Sorted kram"]]]]);

M("dsu", [
  ["Join A-B, C-D, E-F, B-D. How many groups are there?", "A-B, C-D, E-F, B-D jodo. Kitne group bache?", "2: {A, B, C, D} and {E, F}.", "2: {A, B, C, D} aur {E, F}."],
  ["Now union(A, C). What happens?", "Ab union(A, C). Kya hoga?", "Nothing: they already share a leader, so it returns False.", "Kuch nahi: leader pehle se ek hai, False lautega."]],
 [["What does find return?", "find kya lautata hai?", [["The group's leader", "Group ka leader"], ["The group's size", "Group ka size"], ["The last member", "Aakhri member"]]],
  ["Why shorten the path in find?", "find mein raasta chhota kyun karte hain?", [["The next find is faster", "Agla find tez hota hai"], ["To split the group", "Group todne ke liye"], ["To sort members", "Members sort karne ke liye"]]]]);

M("kruskal", [
  ["Edges B-C 1, A-C 2, A-B 4 are checked in that order. Which one is skipped?", "B-C 1, A-C 2, A-B 4 isi kram mein dekhe. Kaunsa chhootega?", "A-B, it would make a loop.", "A-B, kyunki loop ban jata."],
  ["What is the total cost in the lesson's graph?", "Lesson wale graph ka kul kharch?", "13 (1 + 2 + 2 + 3 + 5).", "13 (1 + 2 + 2 + 3 + 5)."]],
 [["What is done first?", "Sabse pehle kya karte hain?", [["Sort edges by cost", "Edges ko kharch se sort karo"], ["Pick the costliest", "Sabse mehnga chuno"], ["Run BFS", "BFS chalao"]]],
  ["Can a spanning tree have a loop?", "Spanning tree mein loop ho sakta hai?", [no, yes, ["Only one", "Sirf ek"]]]]);

M("prim", [
  ["Start at A. A-B costs 4, A-C costs 2. Which edge first?", "A se shuru. A-B 4, A-C 2. Pehli edge kaunsi?", "A-C.", "A-C."],
  ["B-C costs 1. What is picked next?", "B-C 1 hai. Agli edge?", "B-C, the cheapest edge leaving {A, C}.", "B-C, {A, C} se bahar jane wali sabse sasti."]],
 [["Prim only considers edges that...", "Prim sirf kin edges ko dekhta hai?", [["Go from inside to outside", "Andar se bahar jati hain"], ["Are inside the tree", "Tree ke andar hain"], ["Are the costliest", "Sabse mehngi hain"]]],
  ["How does Prim differ from Kruskal?", "Prim, Kruskal se kaise alag?", [["It grows one connected tree", "Ek hi juda hua tree badhata hai"], ["It gives a costlier tree", "Mehnga tree deta hai"], ["It needs no weights", "Weight nahi chahiye"]]]]);

M("activity", [
  ["Shows (1,3), (2,5), (4,7). Which are picked?", "Shows (1,3), (2,5), (4,7). Kaunse chunoge?", "(1,3) and (4,7). (2,5) clashes.", "(1,3) aur (4,7). (2,5) takrata hai."],
  ["In the lesson's six shows, how many get picked?", "Lesson ke chhe shows mein kitne chune jate hain?", "3: (1,3), (4,7), (8,10).", "3: (1,3), (4,7), (8,10)."]],
 [["Why pick the show that ends first?", "Jo pehle khatam ho use kyun chunte hain?", [["It leaves the most time for others", "Baakiyon ke liye sabse zyada samay bachta hai"], ["It is the shortest always", "Woh hamesha sabse chhota hota hai"], ["It starts first always", "Woh hamesha pehle shuru hota hai"]]],
  ["Does greedy give the best answer for every problem?", "Kya greedy har sawaal ka best jawab deta hai?", [no, yes, ["Only with sorting", "Sirf sorting ke saath"]]]]);

M("huffman", [
  ["Counts A5, B9, C12, D13, E16. Which two are joined first?", "Ginti A5, B9, C12, D13, E16. Pehle kaunse do judenge?", "A and B, giving 14.", "A aur B, jod 14."],
  ["Which two are joined next?", "Uske baad kaunse do?", "C and D (12 + 13 = 25), now the two smallest.", "C aur D (12 + 13 = 25), ab sabse chhote yahi hain."]],
 [["Which structure finds the two smallest?", "Do sabse chhote kaun dhundhta hai?", ["Min heap", "Stack", "Queue"]],
  ["Can one letter's code be the start of another's?", "Ek akshar ka code doosre ki shuruaat ho sakta hai?", [no, yes, ["Only for vowels", "Sirf vowels mein"]]]]);

M("fib", [
  ["Fibonacci: 0, 1, 1, 2, 3, 5. What are the next two?", "Fibonacci: 0, 1, 1, 2, 3, 5. Agle do?", "8 and 13.", "8 aur 13."],
  ["Which two table values make dp[6]?", "dp[6] kin do values se banta hai?", "dp[5] + dp[4] = 5 + 3 = 8.", "dp[5] + dp[4] = 5 + 3 = 8."]],
 [["Time of fib with a table?", "Table wale fib ka time?", ["O(n)", "O(2ⁿ)", "O(n²)"]],
  ["Plain recursion is slow because...", "Seedhi recursion dheemi kyun?", [["It repeats the same work", "Wahi kaam baar baar karti hai"], ["It uses numbers", "Number use karti hai"], ["It sorts", "Sort karti hai"]]]]);

M("kadane", [
  ["What is the best stretch sum of [2, -5, 3]?", "[2, -5, 3] mein sabse bada lagataar sum?", "3, just the last number.", "3, sirf aakhri number."],
  ["cur = -2 and the next number is 4. What is the new cur?", "cur = -2 aur agla number 4. Naya cur?", "4: start fresh, since 4 beats -2 + 4 = 2.", "4: nayi shuruaat, kyunki 4, -2 + 4 = 2 se bada hai."]],
 [["All numbers are positive. The answer is...", "Saare number positive hain. Jawab?", [["The sum of all", "Sabka jod"], ["The biggest one", "Sabse bada"], ["0", "0"]]],
  ["Time of Kadane?", "Kadane ka time?", ["O(n)", "O(n²)", "O(n log n)"]]]);

M("coin", [
  ["Coins 1, 5, 6. Fewest coins for 7 rupees?", "Sikke 1, 5, 6. 7 rupaye ke liye kam se kam?", "2 coins: 6 + 1.", "2 sikke: 6 + 1."],
  ["For 10 rupees, what goes wrong if you always take the biggest coin?", "10 rupaye par hamesha bada sikka lene se kya galti hoti hai?", "6 + 1 + 1 + 1 + 1 is 5 coins. 5 + 5 is only 2.", "6 + 1 + 1 + 1 + 1 = 5 sikke. 5 + 5 sirf 2."]],
 [["What is dp[0]?", "dp[0] kya hai?", ["0", "1", ["Infinity", "Anant"]]],
  ["Coins only 5. Can you make 3 rupees?", "Sirf 5 ka sikka hai. 3 rupaye ban sakte hain?", [no, yes, ["With 1 coin", "1 sikke se"]]]]);

M("knapsack", [
  ["Things (weight, joy): (1,1), (3,4), (4,5). Bag 5 kg. Which do you take?", "Cheezein (wazan, khushi): (1,1), (3,4), (4,5). Basta 5 kg. Kya loge?", "(1,1) and (4,5): weight 5, joy 6. That beats (1,1) with (3,4), which gives only 5.", "(1,1) aur (4,5): wazan 5, khushi 6. (1,1) + (3,4) se sirf 5 milti."],
  ["Same things, bag 3 kg. Best joy?", "Wahi cheezein, basta 3 kg. Sabse zyada khushi?", "4, take only (3,4).", "4, sirf (3,4) lo."]],
 [["A thing is heavier than the bag. What do we copy?", "Cheez basta se bhari hai. Kya copy karte hain?", [["The box above", "Upar wala dibba"], ["Zero", "Zero"], ["The thing's joy", "Cheez ki khushi"]]],
  ["Can you take half of a thing here?", "Yahan aadhi cheez le sakte hain?", [no, yes, ["Only the last", "Sirf aakhri"]]]]);

M("lcs", [
  ["LCS length of \"CAT\" and \"CUT\"?", "\"CAT\" aur \"CUT\" ki LCS lambai?", "2: C and T.", "2: C aur T."],
  ["The letters match and the diagonal box holds 2. What do you write?", "Akshar mile aur tirche dibbe mein 2 hai. Kya likhoge?", "3.", "3."]],
 [["Must the letters of a subsequence be side by side?", "Subsequence ke akshar saath saath hone chahiye?", [no, yes, ["Only the first two", "Sirf pehle do"]]],
  ["Must their order stay the same?", "Unka kram wahi rehna chahiye?", [yes, no, ["Only in one word", "Sirf ek shabd mein"]]]]);

M("lis", [
  ["LIS length of [1, 5, 2, 3]?", "[1, 5, 2, 3] ki LIS lambai?", "3: 1, 2, 3.", "3: 1, 2, 3."],
  ["For the same list, write the dp array.", "Usi list ka dp array likho.", "[1, 2, 2, 3].", "[1, 2, 2, 3]."]],
 [["What does every dp box start with?", "Har dp dibba kis se shuru hota hai?", ["1", "0", "-1"]],
  ["Time of this method?", "Is tareeke ka time?", ["O(n²)", "O(n)", "O(1)"]]]);

M("paths", [
  ["How many paths in a 3 × 3 grid (only right and down)?", "3 × 3 grid mein kitne raaste (sirf daayen aur neeche)?", "6.", "6."],
  ["Above a box is 4, left of it is 6. What goes in it?", "Dibbe ke upar 4, baayen 6. Usme kya aayega?", "10.", "10."]],
 [["How many paths in a 1 × 7 grid?", "1 × 7 grid mein kitne raaste?", ["1", "7", "0"]],
  ["Which moves are allowed?", "Kaunsi chaalein chal sakte hain?", [["Right and down", "Daayen aur neeche"], ["Any direction", "Koi bhi disha"], ["Only down", "Sirf neeche"]]]]);

M("naive", [
  ["Text \"HELLO\", pattern \"LL\". Which index is returned?", "Text \"HELLO\", pattern \"LL\". Kaunsa index milega?", "2.", "2."],
  ["Text of 10 letters, pattern of 3. How many starting points?", "10 akshar ka text, 3 ka pattern. Kitne shuruaati point?", "8 (10 - 3 + 1).", "8 (10 - 3 + 1)."]],
 [["The pattern is not in the text. The code returns...", "Pattern text mein nahi hai. Code kya lautata hai?", ["-1", "0", "None"]],
  ["Worst case time (text n, pattern m)?", "Sabse bura time (text n, pattern m)?", ["O(n × m)", "O(n)", "O(1)"]]]);

M("kmp", [
  ["Write the lps table of \"ABAB\".", "\"ABAB\" ki lps table likho.", "[0, 0, 1, 2].", "[0, 0, 1, 2]."],
  ["Write the lps table of \"AAAA\".", "\"AAAA\" ki lps table likho.", "[0, 1, 2, 3].", "[0, 1, 2, 3]."]],
 [["lps is built from...", "lps kis se banti hai?", [["The pattern only", "Sirf pattern se"], ["The text only", "Sirf text se"], ["Both", "Dono se"]]],
  ["Total time of KMP (text n, pattern m)?", "KMP ka kul time (text n, pattern m)?", ["O(n + m)", "O(n × m)", "O(n²)"]]]);

M("rabin", [
  ["With the lesson's easy hash, do \"AB\" and \"BA\" get the same number?", "Lesson wale aasaan hash se \"AB\" aur \"BA\" ka number ek hoga?", "Yes. The letters are only added, so order is lost.", "Haan. Akshar sirf jude hain, to kram kho jata hai."],
  ["In \"CABBAC\", where is \"BBA\" found?", "\"CABBAC\" mein \"BBA\" kahan milta hai?", "At index 2.", "Index 2 par."]],
 [["Two different strings with the same hash are called...", "Alag string par same hash: ise kya kehte hain?", ["Collision", "Rotation", "Recursion"]],
  ["The hashes differ. Do we check the letters?", "Hash alag hain. Akshar check karenge?", [no, yes, ["Only the first", "Sirf pehla"]]]]);
