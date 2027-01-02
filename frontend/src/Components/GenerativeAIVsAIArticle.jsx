import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const comparisonRows = [
  {
    point: "Main job",
    traditional: "Predict, classify, recommend",
    generative: "Create new content",
  },
  {
    point: "Typical input",
    traditional: "Records, signals, transactions",
    generative: "Prompts, documents, images",
  },
  {
    point: "Typical output",
    traditional: "Score, label, forecast",
    generative: "Text, image, code, audio",
  },
  {
    point: "Example question",
    traditional: "“Is this payment risky?”",
    generative: "“Write a warning to the customer.”",
  },
  {
    point: "Common risk",
    traditional: "Biased or wrong decisions",
    generative: "False or made-up information",
  },
  {
    point: "Human check",
    traditional: "Audit results and fairness",
    generative: "Verify facts and originality",
  },
];

const faqs = [
  {
    q: "1. Is Generative AI vs Artificial Intelligence a fair match?",
    a: "It is useful for learning, but they are not separate rivals. Generative AI sits inside the wider field of Artificial Intelligence.",
  },
  {
    q: "2. Is ChatGPT an example of traditional AI?",
    a: "No. ChatGPT is a generative system because it composes new responses from patterns learned during training.",
  },
  {
    q: "3. Which is better for a career?",
    a: "Neither wins for everyone. Generative AI vs Artificial Intelligence is best viewed as specialisation against foundation: learn the basics, then choose a focus.",
  },
  {
    q: "4. Do I need coding to use these systems?",
    a: "You can use many generative AI tools without coding. Building and testing a machine learning model usually requires programming and data skills. To develop those skills, take a look at the Data Analytics & Generative AI program.",
  },
  {
    q: "5. Can generative systems replace predictive models?",
    a: "Not in every case. In the Generative AI vs Artificial Intelligence debate, a focused predictive model can be cheaper, faster and easier to test for numerical decisions.",
  },
];

const GenerativeAIVsAIArticle = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-white rounded-3xl border border-[#101713]/10 p-6 sm:p-10 space-y-10 shadow-sm">
      <section className="space-y-4">
        <p className="text-base leading-relaxed text-[#101713]/80">
          Generative AI vs Artificial Intelligence is a comparison between a part and the whole.
          Artificial Intelligence covers any system that performs tasks linked to human thinking.
          Generative AI is the branch that produces new text, images, code, audio or video. One
          mostly judges and predicts; the other creates.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Your bank blocks a suspicious payment. A chatbot drafts your leave application. Both feel
          “smart”, yet they do very different jobs. Understanding Generative AI vs Artificial
          Intelligence helps you pick the right tool, ask better questions and plan your next career
          skill with confidence.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          This shift is no longer small. According to the Stanford 2026 AI Index, generative AI
          reached about 53% population adoption within three years, faster than the personal computer
          or the internet. The same report found that 88% of surveyed organizations used AI in 2025.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          What Does Artificial Intelligence Actually Mean?
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Artificial Intelligence is the broad field of building software that can recognise
          patterns, understand language, make predictions or support decisions. Some systems follow
          rules written by people. Many others rely on machine learning, where the software learns
          patterns from past data.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          The term traditional AI usually refers to systems built for a defined task. You already
          meet it in places like these:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>Spam filters that sort unwanted email before you see it.</li>
          <li>Recommendation engines that suggest your next film or product.</li>
          <li>Fraud alerts that flag unusual card activity.</li>
          <li>Route planning that estimates traffic and arrival time.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          What Makes Generative AI a Different Branch?
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Generative AI learns the structure of huge collections of data and then produces fresh
          output in response to a prompt. It relies on deep learning, an advanced form of machine
          learning that uses layered neural networks.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Popular generative AI tools include ChatGPT, Gemini and Claude for writing and reasoning,
          Midjourney for images and GitHub Copilot for code. Their output is new, but that does not
          make it automatically correct. A confident answer can still contain invented facts. For a
          closer look at one recent tool, read our guide to{" "}
          <Link
            to="/blog/openai-skydive-features-uses-pricing"
            className="text-emerald-700 font-semibold underline underline-offset-2 hover:text-emerald-900"
          >
            OpenAI Skydive
          </Link>
          .
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Generative AI vs Artificial Intelligence: Core Gap
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          The easiest test is one question: is the system mainly deciding something, or making
          something? The table below shows how Generative AI vs Artificial Intelligence looks in
          practice, using traditional AI to represent the older, task-focused side of the field.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[#101713]/15">
          <table className="w-full text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="bg-[#101713] text-white">
                <th className="p-4 font-semibold">Point of Comparison</th>
                <th className="p-4 font-semibold">Traditional AI</th>
                <th className="p-4 font-semibold">Generative AI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101713]/10">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-[#101713]/[0.02]"}>
                  <td className="p-4 font-semibold text-[#101713]">{row.point}</td>
                  <td className="p-4 text-[#101713]/80">{row.traditional}</td>
                  <td className="p-4 text-[#101713]/80">{row.generative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-base leading-relaxed text-[#101713]/80">
          The line is not always rigid. A single product can use both: one model detects a problem
          and another explains it in plain language.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Where Is Each Technology Used Today?
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Looking at one industry at a time makes Generative AI vs Artificial Intelligence much
          easier to picture. Here is how the two can work side by side:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>
            <strong>Healthcare:</strong> One system highlights unusual areas in a scan, while
            another drafts visit notes for a doctor to review.
          </li>
          <li>
            <strong>Banking:</strong> A risk model scores transactions, and a writing assistant
            prepares customer replies.
          </li>
          <li>
            <strong>E-commerce:</strong> Software forecasts demand, then helps write product
            descriptions.
          </li>
          <li>
            <strong>Education:</strong> A platform tracks weak topics and creates extra practice
            questions.
          </li>
          <li>
            <strong>Software:</strong> Testing systems spot likely bugs, while coding assistants
            suggest fixes.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          A Simple Example: One Food Delivery Order
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Imagine ordering dinner on a rainy evening. Seeing Generative AI vs Artificial Intelligence
          inside one order shows that they are teammates more often than rivals.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          First, a model estimates delivery time using distance, traffic and kitchen load. Another
          suggests dessert based on earlier orders. Then your rider gets delayed, and a chat
          assistant writes a polite, personalised update. The first two steps predict. The last one
          creates.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Which One Should Your Business Choose?
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Start with the problem, not the trend. For many teams, the Generative AI vs Artificial
          Intelligence decision becomes clear after checking the result they need:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>Choose predictive systems for forecasting, scoring, sorting and anomaly detection.</li>
          <li>
            Choose generative AI tools for drafting, summarising, design ideas and conversational
            support.
          </li>
          <li>Combine both when a decision also needs a clear explanation.</li>
        </ul>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Before launch, test with real examples, protect private data and keep a person responsible
          for important outcomes. A simple spreadsheet or rule may be enough for a simple task.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Which Skills Should Students Learn First?
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Students comparing Generative AI vs Artificial Intelligence courses should build the base
          before chasing every new app. If you want a structured route, review the{" "}
          <Link
            to="/AgenticAndGenAI"
            className="text-emerald-700 font-semibold underline underline-offset-2 hover:text-emerald-900"
          >
            Agentic AI &amp; Generative AI program
          </Link>
          . A practical learning order looks like this:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-[#101713]/80">
          <li>Learn Python, basic statistics and data handling.</li>
          <li>Study machine learning and how to measure model accuracy.</li>
          <li>Practise prompting and checking outputs with generative AI tools.</li>
          <li>Build two or three projects that solve real problems.</li>
        </ul>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Projects matter because they show how you think. A small resume screener with a documented
          bias check can tell an employer more than a list of buzzwords. If you want to build
          complete applications around AI, explore the{" "}
          <Link
            to="/AIFullStack"
            className="text-emerald-700 font-semibold underline underline-offset-2 hover:text-emerald-900"
          >
            Full Stack Development + AI program
          </Link>
          .
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
          Final Thoughts: Learn the Difference, Then Build
        </h2>
        <p className="text-base leading-relaxed text-[#101713]/80">
          The smartest takeaway from Generative AI vs Artificial Intelligence is simple: match the
          method to the job. Use prediction when you need a measured judgement, and creation when
          you need a useful first draft.
        </p>
        <p className="text-base leading-relaxed text-[#101713]/80">
          Atorax is an e-learning platform for technology, data science and coding. If Generative
          AI vs Artificial Intelligence has sparked your interest, explore the current programmes
          and compare the syllabus, projects, mentorship and internship terms before enrolling.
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

export default GenerativeAIVsAIArticle;
