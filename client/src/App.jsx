import { useActionState } from "react";
import { explain } from "./server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const CodeExplain = () => {
  const [formState, formAction, isPending] = useActionState(explain, null);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-center text-gray-800">
          Code Explainer
        </h1>

        <form className="space-y-4" action={formAction}>
          {/* Language Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Language
            </label>
            <select
              name="language"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="csharp">C#</option>
              <option value="cpp">C++</option>
            </select>
          </div>

          {/* Code Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Code Snippet
            </label>
            <textarea
              name="code"
              required
              rows={6}
              placeholder="Write your code here..."
              className="w-full border border-gray-300 rounded-lg p-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isPending ? "Thinking..." : "Explain Code"}
          </button>
        </form>

        {/* Explanation Section */}
        {formState?.data.explanation && (
          <div className="mt-4 bg-gray-100 rounded-lg p-4">
            <h2 className="text-lg font-medium text-gray-800 mb-2">
              Explanation:
            </h2>
            <div className="border-t border-gray-300 my-2">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={{}}>
                {formState?.data.explanation}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeExplain;
