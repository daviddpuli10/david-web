import { useState } from "react";
import { Eye, EyeOff, HelpCircle } from "lucide-react";
import Markdown from "markdown-to-jsx";
import { UseFormRegisterReturn } from "react-hook-form";

interface MarkdownEditorProps {
  label: string;
  placeholder?: string;
  rows?: number;
  error?: string;
  register: UseFormRegisterReturn;
  value: string;
}

export function MarkdownEditor({
  label,
  placeholder,
  rows = 15,
  error,
  register,
  value,
}: MarkdownEditorProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-semibold text-brand-black">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHelp(!showHelp)}
            className="text-sm text-gray-600 hover:text-brand-blue-neon flex items-center gap-1"
          >
            <HelpCircle className="h-4 w-4" />
            Ayuda
          </button>
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="text-sm text-gray-600 hover:text-brand-blue-neon flex items-center gap-1"
          >
            {showPreview ? (
              <>
                <EyeOff className="h-4 w-4" />
                Editar
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" />
                Vista Previa
              </>
            )}
          </button>
        </div>
      </div>

      {showHelp && (
        <div className="mb-4 p-4 bg-brand-blue-neon/10 rounded-lg text-sm">
          <p className="font-semibold text-brand-black mb-2">Guía de Markdown:</p>
          <ul className="space-y-1 text-gray-700">
            <li><code className="bg-brand-white-off px-1 rounded"># Título 1</code> - Encabezado principal</li>
            <li><code className="bg-brand-white-off px-1 rounded">## Título 2</code> - Encabezado secundario</li>
            <li><code className="bg-brand-white-off px-1 rounded">**negrita**</code> - Texto en negrita</li>
            <li><code className="bg-brand-white-off px-1 rounded">*cursiva*</code> - Texto en cursiva</li>
            <li><code className="bg-brand-white-off px-1 rounded">[texto](url)</code> - Enlaces</li>
            <li><code className="bg-brand-white-off px-1 rounded">- item</code> - Listas</li>
            <li><code className="bg-brand-white-off px-1 rounded">`código`</code> - Código inline</li>
            <li><code className="bg-brand-white-off px-1 rounded">```código```</code> - Bloque de código</li>
          </ul>
        </div>
      )}

      {showPreview ? (
        <div className="border-2 border-gray-300 rounded-lg p-4 min-h-[400px] bg-brand-white-pure">
          <article className="prose prose-lg max-w-none prose-headings:text-brand-black prose-a:text-brand-blue-neon prose-a:no-underline hover:prose-a:underline prose-strong:text-brand-black prose-code:text-brand-blue-dark prose-code:bg-brand-white-off prose-code:px-1 prose-code:py-0.5 prose-code:rounded">
            {value ? (
              <Markdown>{value}</Markdown>
            ) : (
              <p className="text-gray-400 italic">La vista previa aparecerá aquí...</p>
            )}
          </article>
        </div>
      ) : (
        <textarea
          {...register}
          rows={rows}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors resize-none font-mono text-sm"
          placeholder={placeholder}
        />
      )}

      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
