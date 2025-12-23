export const voiceAgentFaqs = [
  {
    key: "1",
    header: "How do I check my agent’s call success rate?",
    content:
      'Navigate to the "Dashboard" and look for the "Call Log Success/Fail Diagram" or the detailed metrics card for success evaluations. Real-time data should be available there.',
  },
  {
    key: "2",
    header: "Why is my Total Cost increasing suddenly?",
    content:
      'Total Cost usually depends on agent duration and call volume. Check the "Call Log Table" to identify recent high-duration calls or unexpected spikes in traffic. Ensure your cost-per-minute configuration is correct.',
  },
  {
    key: "3",
    header: "How can I update my agent’s voice model or script?",
    content:
      'Voice model and script updates are usually handled in the "Agent Configuration" or "Settings" section (not shown here). For major changes, contact advanced support via the form below.',
  },
  {
    key: "4",
    header: 'What happens if a call fails due to "Assistant Ended Call"?',
    content:
      "This means the agent explicitly terminated the call. Review the call transcript (if available) to understand the conversational trigger. Common reasons include handling unsupported intents or exceeding conversational limits.",
  },
];
