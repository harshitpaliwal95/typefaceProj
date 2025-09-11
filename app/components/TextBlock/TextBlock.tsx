"use client";
import React, { useState } from "react";

const TextBlock = () => {
  const [text, setText] = useState("");

  const [selectedBlock, setSelectedBlock] = useState<any>(null);

  const [textBlock, setTextBlock] = useState<any>([
    {
      id: 1,
      type: "text",
      content: "hello",
      isBold: false,
      peregraphType: "p",
    },
    {
      id: 2,
      type: "image",
      content: "",
      isBold: false,
      peregraphType: "p",
    },
  ]);

  const baseBlock = {
    id: textBlock.length + 1,
    type: "text",
    content: "",
    isBold: false,
    peregraphType: "p",
  };

  const handleTextBlock = (e: any, id: number, content: string) => {
    e.stopPropagation();
    setSelectedBlock(id);
    setTextBlock(
      textBlock.map((item: any) =>
        item.id === id ? { ...item, content } : item
      )
    );
  };

  const handlePeregraphType = (e: any, id: number, peregraphType: string) => {
    e.stopPropagation();
    setSelectedBlock(id);
    setTextBlock(
      textBlock.map((item: any) =>
        item.id === id ? { ...item, peregraphType } : item
      )
    );
  };

  console.log(textBlock, "textBlock");

  return (
    <div className="w-full h-full">
      <div>
        <button
          onClick={() =>
            setTextBlock(
              textBlock.map((item: any) => ({ ...item, isBold: !item.isBold }))
            )
          }
        >
          Bold
        </button>

        <button onClick={(e) => handlePeregraphType(e, selectedBlock, "h1")}>
          H1
        </button>
      </div>
      <div
        className="w-full h-[40vh] bg-white text-black"
        onClick={() => setTextBlock([...textBlock, baseBlock])}
      >
        {textBlock.map((item: any) => (
          <div key={item.id}>
            {item.type === "text" && (
              <input
                type="text"
                value={item.content}
                className={item.peregraphType}
                onChange={(e) => handleTextBlock(e, item.id, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
      <button
        className="bg-blue-500 text-white p-2 rounded-md"
        onClick={() => setTextBlock(text)}
      >
        Save
      </button>
      // view text block
    </div>
  );
};

export default TextBlock;
