/* eslint-disable react/prop-types */
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const StructuredBlogArticle = ({ content }) => {
  const [openFaq, setOpenFaq] = useState(0);

  if (!content) return null;

  return (
    <div className="bg-white rounded-3xl border border-[#101713]/10 p-6 sm:p-10 space-y-10 shadow-sm">
      {content.sections.map((section, sIdx) => (
        <section key={sIdx} className="space-y-4">
          {section.heading && (
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
              {section.heading}
            </h2>
          )}

          {section.blocks.map((block, bIdx) => {
            if (block.type === "p") {
              return (
                <p
                  key={bIdx}
                  className="text-base leading-relaxed text-[#101713]/80"
                >
                  {block.text}
                </p>
              );
            }
            if (block.type === "ul") {
              return (
                <ul
                  key={bIdx}
                  className="list-disc pl-6 space-y-2 text-base text-[#101713]/80"
                >
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === "ol") {
              return (
                <ol
                  key={bIdx}
                  className="list-decimal pl-6 space-y-2 text-base text-[#101713]/80"
                >
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx}>{item}</li>
                  ))}
                </ol>
              );
            }
            if (block.type === "table") {
              return (
                <div
                  key={bIdx}
                  className="overflow-x-auto rounded-2xl border border-[#101713]/15"
                >
                  <table className="w-full text-left border-collapse text-sm sm:text-base">
                    <thead>
                      <tr className="bg-[#101713] text-white">
                        {block.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#101713]/10">
                      {block.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            rIdx % 2 === 0 ? "bg-white" : "bg-[#101713]/[0.02]"
                          }
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`p-4 ${
                                cIdx === 0
                                  ? "font-semibold text-[#101713]"
                                  : "text-[#101713]/80"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            return null;
          })}
        </section>
      ))}

      {content.faqs && content.faqs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101713]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {content.faqs.map((item, idx) => {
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
      )}
    </div>
  );
};

export default StructuredBlogArticle;
