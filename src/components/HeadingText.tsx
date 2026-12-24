/** Renders heading text so hyphenated words ("Fail-Safe") never split and the last word never sits alone. */
const HeadingText = ({ children }: { children: string }) => (
  <>
    {children.replace(/ (\S+)$/, "\u00a0$1").split(/(\S+-\S+)/).map((part, index) =>
      index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part,
    )}
  </>
);

export default HeadingText;
