import React from "react";
import { addons, types } from "@storybook/manager-api";
import { AIAssistantPanel } from "./panelUI/Panel.jsx";

addons.register("ds-ai-assistant", () => {
  addons.add("ds-ai-assistant/panel", {
    type: types.PANEL,
    title: "🤖 AI Assistant",
    render: ({ active }) => active ? <AIAssistantPanel /> : null,
  });
});