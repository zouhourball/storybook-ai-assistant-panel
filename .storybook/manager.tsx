import React from "react";
import { addons, types } from "storybook/manager-api";
import { AIAssistantPanel } from "../src/addon/panelUI/Panel.jsx";

console.log("[ds-ai-assistant] manager.tsx loading");

addons.register("ds-ai-assistant", () => {
  console.log("[ds-ai-assistant] registering panel");
  addons.add("ds-ai-assistant/panel", {
    type: types.PANEL,
    title: "🤖 AI Assistant",
    render: ({ active }) => active ? <AIAssistantPanel /> : null,
  });
});
