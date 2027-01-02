import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const dsaTopics = [
  {
    topic: "Arrays",
    questions:
      "1. Two Sum 2. Best Time to Buy and Sell Stock 3. Maximum Subarray 4. Product of Array Except Self 5. Merge Intervals",
    pattern: "Hashing, running totals, sorting",
  },
  {
    topic: "Strings",
    questions:
      "6. Valid Anagram 7. Valid Palindrome 8. Longest Substring Without Repeats 9. Group Anagrams 10. Minimum Window Substring",
    pattern: "Frequency count, sliding window",
  },
  {
    topic: "Linked Lists",
    questions:
      "11. Reverse a List 12. Detect a Cycle 13. Merge Two Sorted Lists 14. Remove Nth Node From End 15. Reorder List",
    pattern: "Fast and slow pointers",
  },
  {
    topic: "Stacks and Queues",
    questions:
      "16. Valid Parentheses 17. Min Stack 18. Queue Using Stacks 19. Daily Temperatures 20. Largest Rectangle in Histogram",
    pattern: "Last-in order, monotonic stack",
  },
  {
    topic: "Binary Search",
    questions:
      "21. Basic Binary Search 22. Search Rotated Array 23. Find Minimum in Rotated Array 24. Koko Eating Bananas 25. Median of Two Sorted Arrays",
    pattern: "Halve the search space",
  },
  {
    topic: "Trees",
    questions:
      "26. Maximum Depth 27. Invert Tree 28. Level Order Traversal 29. Validate BST 30. Lowest Common Ancestor",
    pattern: "DFS, BFS, recursion",
  },
  {
    topic: "Heaps",
    questions:
      "31. Kth Largest Element 32. Top K Frequent Elements 33. Merge K Sorted Lists 34. Find Median From Data Stream 35. Task Scheduler",
    pattern: "Priority queue",
  },
  {
    topic: "Graphs",
    questions:
      "36. Number of Islands 37. Clone Graph 38. Course Schedule 39. Rotting Oranges 40. Network Delay Time",
    pattern: "Traversal, topological sort, shortest path",
  },
  {
    topic: "Backtracking and Greedy",
    questions:
      "41. Subsets 42. Permutations 43. Combination Sum 44. Jump Game 45. Gas Station",
    pattern: "Try and undo, best local choice",
  },
  {
    topic: "Dynamic Programming",
    questions:
      "46. Climbing Stairs 47. House Robber 48. Coin Change 49. Longest Increasing Subsequence 50. Longest Common Subsequence",
    pattern: "Reuse smaller answers",
  },
];

const faqs = [
  {
    q: "1. Are 50 questions enough to clear an interview?",
    a: "They give you a strong base in data structures and algorithms. No list can promise selection, since companies also judge projects, communication and system knowledge. To work on project skills, take a look at the Full Stack Development + AI program.",
  },
  {
    q: "2. Which language is best for coding interview questions?",
    a: "Choose the one you write confidently. Python, Java, C++ and JavaScript are common choices, but check the job description first. If you also want to use Python for data work, see the Data Analytics & Generative AI program.",
  },
  {
    q: "3. How long does it take to finish this list?",
    a: "Most learners can plan four to eight weeks for 50 DSA Interview Questions, depending on daily time and previous experience.",
  },
  {
    q: "4. Should I memorise the solutions?",
    a: "No. Learn the clue, the approach and the complexity. A small change in the problem can break a memorised answer.",
  },
  {
    q: "5. When should I start mock interviews?",
    a: "Start once you finish about half of your DSA interview preparation. Early mocks show whether you can explain your logic within a time limit.",
  },
];

const DSAInterviewQuestionsArticle = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-white rounded-3xl border border-[#101713]/10 p-6 sm:p-10 space-y-10 shadow-sm">
      <section className="space-y-4">
        <p className="text-base leading-relaxed text-[#101713]/80">
          This guide organises 50 DSA Interview Questions into 10 topics and shows the pattern
          behind each group. You also get an answering method, a 30-day plan for DSA interview
          preparation, and clear advice for freshers and experienced developers.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          You open a problem, read it twice, and your mind goes blank. Most candidates know that
          feeling. The fix is rarely solving 500 problems. A focused set of 50 DSA Interview
          Questions, practised properly, teaches you how data structures and algorithms behave
          under pressure.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Many lists give you only problem names. This one also tells you what clue to look for, so
          you can handle new coding interview questions instead of memorising old ones.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Why Do Software Engineer Interviews Still Test DSA?
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          A short problem reveals a lot. Interviewers use data structures and algorithms to watch how
          you think, not only whether your code runs. They usually check four things:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>
            <strong>Problem solving:</strong> Can you break a vague task into clear steps?
          </li>
          <li>
            <strong>Efficiency:</strong> Do you understand time and space complexity?
          </li>
          <li>
            <strong>Code quality:</strong> Is your solution readable and correct on edge cases?
          </li>
          <li>
            <strong>Communication:</strong> Can you explain why you chose one approach?
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          50 DSA Interview Questions and the Pattern Behind Each
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Start from the top if you are new. The topics move from simple to advanced, and each row
          in this set of 50 DSA Interview Questions builds on earlier skills.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[#101713]/15">
          <table className="w-full text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="bg-[#101713] text-white">
                <th className="p-4 font-semibold">Topic</th>
                <th className="p-4 font-semibold">Five questions to practise</th>
                <th className="p-4 font-semibold">Pattern to spot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101713]/10">
              {dsaTopics.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-[#101713]/[0.02]"}>
                  <td className="p-4 font-semibold text-[#101713] whitespace-nowrap">
                    {row.topic}
                  </td>
                  <td className="p-4 text-[#101713]/80">{row.questions}</td>
                  <td className="p-4 text-[#101713]/80">{row.pattern}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Do not rush through these 50 DSA Interview Questions in one weekend. Solve, wait three
          days, then solve again without notes. If you can rebuild the logic, you have learned it.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          How to Answer Coding Interview Questions Out Loud
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          A correct answer delivered in silence can still lose marks. While practising your 50 DSA
          Interview Questions, follow this simple order:
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-base text-[#101713]/80">
          <li>
            <strong>Clarify:</strong> Ask about input size, duplicates and empty values.
          </li>
          <li>
            <strong>Give an example:</strong> Walk through one small case.
          </li>
          <li>
            <strong>Start simple:</strong> State the brute force idea and its cost.
          </li>
          <li>
            <strong>Improve:</strong> Name the pattern that removes repeated work.
          </li>
          <li>
            <strong>Code and test:</strong> Write clean code, then check edge cases.
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          A 30-Day DSA Interview Preparation Plan That Works
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Spread your 50 DSA Interview Questions over four weeks. About two hours a day is a
          practical target, but adjust it to your level.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>
            <strong>Week 1:</strong> Questions 1 to 15, plus Big O basics.
          </li>
          <li>
            <strong>Week 2:</strong> Questions 16 to 30, with a short mistake log.
          </li>
          <li>
            <strong>Week 3:</strong> Questions 31 to 45, using a 35-minute timer.
          </li>
          <li>
            <strong>Week 4:</strong> Questions 46 to 50, revision and two mock interviews.
          </li>
        </ul>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Finished early? Return to the problems that needed hints. Repeating weak areas in your 50
          DSA Interview Questions list helps more than collecting new ones.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          What Should Freshers and Experienced Engineers Study?
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          The same 50 DSA Interview Questions can serve both groups, but the depth should differ.
          Everyone needs strong data structures and algorithms, while experienced developers must
          also discuss real trade-offs.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>
            <strong>Freshers:</strong> Focus on arrays, strings, linked lists, stacks and basic
            trees.
          </li>
          <li>
            <strong>1 to 3 years:</strong> Add heaps, graphs and binary search variations.
          </li>
          <li>
            <strong>Senior roles:</strong> Explain memory use, scale and design choices clearly.
          </li>
        </ul>
        <p className="text-base leading-relaxed text-[#101713]/80">
          If you want structured learning beyond self-practice, explore the{" "}
          <Link
            to="/SoftwareDeveloper"
            className="text-emerald-700 font-semibold underline underline-offset-2 hover:text-emerald-900"
          >
            Software Developer with AI program
          </Link>
          .
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Common Mistakes That Cost Candidates the Offer
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Good DSA interview preparation also means removing bad habits. Check your work on the 50
          DSA Interview Questions for these:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>Coding before understanding the question.</li>
          <li>Memorising solutions without knowing why they work.</li>
          <li>Ignoring empty inputs, negative numbers or overflow.</li>
          <li>Staying quiet when stuck instead of sharing your thinking.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Learn With Guidance and Real Practice at Atorax
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Self-study works, but feedback helps you spot gaps sooner. Atorax is an e-learning
          platform that offers expert-led tech courses, mentorship, certifications, paid internships
          and placement support. Use it to add structure to your DSA interview preparation, and
          confirm current course details and terms before you enrol.
        </p>
        <h3 className="text-xl font-bold text-[#101713] pt-2">Final Thoughts</h3>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Confidence comes from recognising a problem, not from luck. Treat these 50 DSA Interview
          Questions as training for your thinking, and write one lesson after every attempt.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#101713]/15 overflow-hidden bg-[#101713]/[0.02]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-[#101713] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm sm:text-base text-[#101713]/80 leading-relaxed border-t border-[#101713]/10 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default DSAInterviewQuestionsArticle;
