type SuggestedResponse = {
  trigger: string[];
  response: string;
};

// Simple responses for common queries
const suggestedResponses: SuggestedResponse[] = [
  {
    trigger: ['hello', 'hi', 'hey', 'greetings'],
    response: 'Hello! How can I assist you today?'
  },
  {
    trigger: ['how are you', 'how\'s it going'],
    response: 'I\'m doing well, thank you! How can I help you?'
  },
  {
    trigger: ['bye', 'goodbye', 'see you', 'talk later'],
    response: 'Thank you for chatting! Feel free to come back if you have more questions.'
  },
  {
    trigger: ['help', 'support', 'assist'],
    response: 'I\'m here to help! You can ask me about our products, services, or any other questions you may have.'
  },
  {
    trigger: ['thanks', 'thank you', 'appreciate'],
    response: 'You\'re welcome! Is there anything else I can help you with?'
  },
  {
    trigger: ['product', 'products', 'items'],
    response: 'We offer a wide range of products. Could you specify what category you\'re interested in?'
  },
  {
    trigger: ['price', 'cost', 'pricing'],
    response: 'Our prices vary depending on the product. If you\'re looking for something specific, please let me know!'
  },
  {
    trigger: ['shipping', 'delivery', 'ship'],
    response: 'We offer free shipping on orders over $50. Standard delivery takes 3-5 business days.'
  },
  {
    trigger: ['return', 'refund', 'exchange'],
    response: 'We have a 30-day return policy. If you\'re not satisfied, you can return the item for a full refund.'
  }
];

/**
 * Get a bot response based on user input
 * @param userInput The user's message
 * @returns Promise resolving to the bot's response
 */
export const getBotResponse = async (userInput: string): Promise<string> => {
  // Convert input to lowercase for easier matching
  const input = userInput.toLowerCase();
  
  // Check for suggested responses
  for (const item of suggestedResponses) {
    if (item.trigger.some(trigger => input.includes(trigger))) {
      return item.response;
    }
  }
  
  // Default fallback responses
  const fallbackResponses = [
    "I'm not sure I understand. Could you please rephrase that?",
    "Interesting question! Let me think about how I can help you with that.",
    "I don't have specific information about that yet. Is there something else I can help you with?",
    "Thanks for your message. Could you provide more details so I can assist you better?",
    "I'm still learning! Could you try asking in a different way?"
  ];
  
  // Return a random fallback response
  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
};