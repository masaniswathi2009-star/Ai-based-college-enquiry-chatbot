import React from 'react';

interface FormattedMessageProps {
  text: string;
}

function renderInlineBold(line: string, keyPrefix: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

export function FormattedMessage({ text }: FormattedMessageProps) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: { text: string; ordered: boolean }[] = [];
  let blockIndex = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    const isOrdered = listItems[0].ordered;
    const currentKey = `list-${blockIndex++}`;
    if (isOrdered) {
      blocks.push(
        <ol key={currentKey} className="list-decimal pl-5 space-y-1.5 text-[15px] leading-relaxed text-slate-700">
          {listItems.map((item, idx) => (
            <li key={`${currentKey}-li-${idx}`}>{renderInlineBold(item.text, `${currentKey}-${idx}`)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul key={currentKey} className="list-disc pl-5 space-y-1.5 text-[15px] leading-relaxed text-slate-700">
          {listItems.map((item, idx) => (
            <li key={`${currentKey}-li-${idx}`}>{renderInlineBold(item.text, `${currentKey}-${idx}`)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList();
      continue;
    }

    const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      if (listItems.length > 0 && listItems[0].ordered) flushList();
      listItems.push({ text: bulletMatch[1], ordered: false });
      continue;
    }

    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      if (listItems.length > 0 && !listItems[0].ordered) flushList();
      listItems.push({ text: orderedMatch[1], ordered: true });
      continue;
    }

    flushList();

    const headingMatch = trimmed.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      const key = `h-${blockIndex++}`;
      blocks.push(
        <p key={key} className="font-display font-semibold text-slate-900 text-[15px] pt-1">
          {renderInlineBold(headingMatch[1], key)}
        </p>
      );
      continue;
    }

    const key = `p-${blockIndex++}`;
    blocks.push(
      <p key={key} className="text-[15px] leading-relaxed text-slate-700">
        {renderInlineBold(trimmed, key)}
      </p>
    );
  }

  flushList();

  return <div className="space-y-2.5">{blocks}</div>;
}
