"use client";

import { useState, useRef } from "react";
import { useCompletion } from "@ai-sdk/react";
import TopNav from "./components/TopNav";
import Sidebar from "./components/Sidebar";
import EditorPanel from "./components/EditorPanel";
import PreviewPanel from "./components/PreviewPanel";
import { SlashCommand } from "./components/SlashCommandMenu";

export default function WorkspacePage() {
  const [activeTab, setActiveTab] = useState("editor");
  const [markdown, setMarkdown] = useState("");
  const isSlashCommand = useRef(false);

  const { completion, complete, input, handleInputChange, handleSubmit, isLoading } =
    useCompletion({
      api: "/api/completion",
      streamProtocol: "text",
      onFinish: (_prompt, completionText) => {
        if (isSlashCommand.current) {
          setMarkdown(completionText);
          isSlashCommand.current = false;
        } else {
          setMarkdown((prev) =>
            prev ? prev + "\n\n" + completionText : completionText
          );
        }
      },
    });

  const handleSlashCommand = (command: SlashCommand, context: string) => {
    isSlashCommand.current = true;
    complete(`${command.instruction}\n\n${context}`);
  };

  const displayMarkdown = isLoading
    ? isSlashCommand.current
      ? completion
      : markdown + (markdown ? "\n\n" : "") + completion
    : markdown;

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden text-foreground bg-background selection:bg-accent-custom/20">
      <TopNav activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {activeTab === "editor" && (
          <>
            <EditorPanel
              markdown={displayMarkdown}
              setMarkdown={setMarkdown}
              input={input}
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              isLoading={isLoading}
              onSlashCommand={handleSlashCommand}
            />
            <PreviewPanel markdown={displayMarkdown} />
          </>
        )}

        {activeTab === "preview" && (
          <div className="flex-1 overflow-y-auto bg-neutral-950 p-8 flex justify-center">
            <div className="max-w-3xl w-full border border-border-custom bg-background rounded-xl p-8 my-4">
              <p className="text-sm text-muted-custom">Preview focus layout extended viewport...</p>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="flex-1 p-8 bg-background overflow-y-auto">
            <h1 className="text-xl font-bold mb-4">Workspace Preferences</h1>
            <p className="text-sm text-muted-custom">Configure model fine-tuning keys and folder references.</p>
          </div>
        )}
      </div>
    </div>
  );
}
