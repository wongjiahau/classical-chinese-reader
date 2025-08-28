import { useState } from "react";
import { translationMappings } from "./translationMapping";
import type { TranslationMapping } from "./translationMapping";
import "./App.css";

// Define the item type structure
interface ChineseItem {
  chars: string;
  translation: string;
  type: "name" | "particle" | "punctuation" | string;
  englishIndices: number[];
}

function App(): JSX.Element {
  const [highlightedChinese, setHighlightedChinese] = useState<number | null>(
    null
  );
  const [highlightedEnglish, setHighlightedEnglish] = useState<number[]>([]);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const CharacterGroup = (props: {
    item: ChineseItem;
    index: number;
    sectionKey: string;
    onHover: (index: number, sectionKey: string) => void;
    onLeave: () => void;
  }): JSX.Element => {
    const getTypeClasses = (): string => {
      switch (props.item.type) {
        case "name":
          return "underline text-red-600 font-bold";
        case "particle":
          return "text-gray-400 text-sm";
        default:
          return "";
      }
    };

    if (props.item.type === "punctuation") {
      return (
        <span
          className="m-0.5 cursor-pointer rounded px-0.5 transition-colors duration-200"
          data-chinese-index={props.index}
          data-section={props.sectionKey}
          onMouseEnter={() => props.onHover(props.index, props.sectionKey)}
        >
          {props.item.chars}
        </span>
      );
    }

    return (
      <span
        className={`m-0.5 align-top cursor-pointer ${
          highlightedChinese === props.index ? "bg-blue-100" : "bg-white"
        } rounded px-0.5 ${getTypeClasses()}`}
        key={props.index}
        onClick={() => props.onHover(props.index, props.sectionKey)}
        onMouseEnter={() => props.onHover(props.index, props.sectionKey)}
      >
        <span className="block text-xs text-gray-600 text-center min-h-3 w-full mb-0.5 font-sans">
          {props.item.translation}
        </span>
        <span
          className={`block text-lg text-center text-gray-800 font-chinese ${
            props.item.type === "particle" ? "text-sm" : ""
          }`}
        >
          {props.item.chars}
        </span>
      </span>
    );
  };

  const EnglishPhrase = (props: {
    phrase: string;
    index: number;
    isHighlighted: boolean;
  }): JSX.Element => (
    <span
      className={`inline cursor-pointer px-1 py-0.5 rounded transition-colors duration-200 ${
        props.isHighlighted ? "highlight-english" : ""
      }`}
      data-phrase-index={props.index}
    >
      {props.phrase}
    </span>
  );

  const highlightByIndex = (chineseIndex: number, sectionKey: string): void => {
    const mapping = translationMappings[sectionKey];
    if (!mapping) return;

    const chineseItem = mapping.chineseMap[chineseIndex];
    const englishIndices = chineseItem.englishIndices;

    setHighlightedChinese(chineseIndex);
    setHighlightedEnglish(englishIndices);
    setActiveSection(sectionKey);
  };

  const clearHighlight = (): void => {
    setHighlightedChinese(null);
    setHighlightedEnglish([]);
    setActiveSection(null);
  };

  const TextSection = (props: {
    chineseText: string;
    mapping: TranslationMapping;
  }): JSX.Element => (
    <div className="p-6 rounded-lg mb-6 bg-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {props.chineseText}
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-bold mb-3 text-gray-700">
            Chinese Text (Annotated)
          </h3>
          <div className="border flex flex-wrap border-gray-200 p-4 rounded-lg bg-white min-h-32 leading-10 text-lg font-chinese">
            {props.mapping.chineseMap.map((item, index) => (
              <CharacterGroup
                key={index}
                item={item}
                index={index}
                sectionKey={props.chineseText}
                onHover={highlightByIndex}
                onLeave={clearHighlight}
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3 text-gray-700">
            English Translation
          </h3>
          <div className="border border-gray-200 p-4 rounded-lg bg-white min-h-32 leading-7 text-base">
            {props.mapping.englishPhrases.map((phrase, index) => (
              <>
                <EnglishPhrase
                  key={index}
                  phrase={phrase}
                  index={index}
                  isHighlighted={
                    activeSection === props.chineseText &&
                    highlightedEnglish.includes(index)
                  }
                />
                {index < props.mapping.englishPhrases.length - 1 && " "}
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-5 bg-gray-50 min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Classical Chinese Reader
        </h1>

        <div className="bg-blue-50 p-4 rounded-lg mb-6 text-sm text-gray-600">
          <strong>Instructions:</strong>
          <br />• Names are underlined in red
          <br />• Particles appear smaller and grayed out
          <br />• English translations appear above each character/word
          <br />•{" "}
          <strong>
            Hover over Chinese text to highlight corresponding English phrases
          </strong>
        </div>

        {Object.entries(translationMappings).map(([chineseText, mapping]) => (
          <TextSection
            key={chineseText}
            chineseText={chineseText}
            mapping={mapping}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
