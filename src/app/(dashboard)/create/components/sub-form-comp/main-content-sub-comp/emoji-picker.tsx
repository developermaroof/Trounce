import React, { useEffect, useRef } from "react";

interface EmojiPickerProps {
  onInsertEmoji: (emojiChar: string) => void;
  smileBtnRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

// ✅ Local emoji dataset with categories for better organization
const LOCAL_EMOJIS = [
  // Smileys & Emotions
  "😀",
  "😅",
  "😂",
  "🤣",
  "😊",
  "😍",
  "😎",
  "😢",
  "😭",
  "😡",
  "😉",
  "😴",
  "🤔",
  "🤗",
  "🙃",
  "😜",
  "😇",
  "🤩",
  "😬",
  "😌",
  // Gestures & Body Parts
  "👍",
  "👎",
  "🙏",
  "👏",
  "🙌",
  "🤝",
  "🤞",
  "🫶",
  "🤓",
  // Symbols & Objects
  "🔥",
  "❤️",
  "✨",
  "🎉",
  "🥳",
  "💯",
  "⚡",
  "🌟",
  "🌈",
  "☀️",
  "🌙",
];

const EmojiPicker: React.FC<EmojiPickerProps> = ({
  onInsertEmoji,
  smileBtnRef,
  onClose,
}) => {
  const pickerRef = useRef<HTMLDivElement>(null);

  // Handle clicking outside to close the picker
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Don't close if clicking on the smile button or the picker itself
      if (
        pickerRef.current &&
        !pickerRef.current.contains(target) &&
        smileBtnRef.current &&
        !smileBtnRef.current.contains(target)
      ) {
        onClose();
      }
    };

    // Add event listener with a slight delay to avoid immediate closing
    const timeoutId = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose, smileBtnRef]);

  // Handle emoji selection
  const handleEmojiClick = (emoji: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    console.log("Emoji clicked:", emoji); // Debug log

    // Insert the emoji
    onInsertEmoji(emoji);

    // Close the picker after selection
    onClose();
  };

  return (
    <div
      ref={pickerRef}
      className="absolute left-3 top-full mt-2 z-50 w-80 max-h-64 overflow-auto p-3 rounded-lg border bg-card shadow-lg"
      onClick={(e) => e.stopPropagation()} // Prevent event bubbling
    >
      <div className="grid grid-cols-8 gap-1">
        {LOCAL_EMOJIS.map((emoji, index) => (
          <button
            key={`${emoji}-${index}`}
            type="button"
            onClick={(e) => handleEmojiClick(emoji, e)}
            className="rounded-md p-2 text-lg hover:bg-muted/60 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
            title={emoji}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleEmojiClick(emoji, e as any);
              }
            }}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmojiPicker;
