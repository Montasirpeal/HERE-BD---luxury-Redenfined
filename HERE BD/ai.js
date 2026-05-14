// ==========================================
// HERE BD — AI STYLIST
// ai.js
//
// এই AI assistant rule-based smart responses দেয়।
// চাইলে Anthropic API দিয়েও replace করতে পারবেন।
// ==========================================

const AI_RESPONSES = {
  greet: [
    "Hi I am MHP your assistant. Welcome back to HERE BD. Ready to elevate your style? 👑",
    "Good to see you. What luxury are we curating today?",
    "HERE BD at your service. Let me help you find perfection."
  ],
  sneakers: [
    "Our sneaker collection is the soul of HERE BD. The **Phantom Obsidian** is currently our most coveted piece — obsidian suede with 24k gold hardware. For performance luxury, the **Aurum Force I** is unmatched. What's your vibe — bold or understated?",
    "Sneakers are where we began. I'd recommend starting with the **Eclipse Runner** if you want something truly exclusive. Only limited pairs. What size are you?",
    "Trending right now: dark colorways with gold accents. The **Noir Velvet Low** is flying off the shelves. It pairs beautifully with our Velvet Slim pants."
  ],
  watches: [
    "Our watch collection speaks power before you say a word. The **Golden Hour** with its 18k gold-plated case is our flagship timepiece. Interested in a sport or dress watch?",
    "The **Tempus Noir** is for those who prefer stealth luxury — all black, Swiss movement, sapphire crystal. Absolutely stunning.",
    "Watches from HERE BD come with authenticity certificates and a 2-year international warranty. The **Stealth Chrono** is our newest addition — triple chronograph in matte black PVD."
  ],
  outfit: [
    "For a power outfit: Noir Wool Trousers + Obsidian Silk Shirt + Phantom Obsidian sneakers + Noir Shield glasses. This combination will stop rooms. 🔥",
    "Streetwear luxury: Cargo Luxe pants + Gold Jacquard Overshirt + Aurum Force I sneakers. Bold, confident, unforgettable.",
    "Evening look: Velvet Slim pants + Obsidian Silk Shirt + Golden Hour watch + Gold Frame Aviator glasses. This is what legends wear."
  ],
  price: [
    "Our pieces start from ৳6,800 for essentials and go up to ৳1,20,000 for our signature watches. Every item is a long-term investment in your image.",
    "We believe luxury should be accessible — which is why our shirts start under ৳10,000. Free shipping on orders above ৳5,000.",
    "Quality at HERE BD is non-negotiable. What's your budget? I'll find you the best piece within it."
  ],
  size: [
    "For clothing, we follow standard BD sizing. When in doubt, size up — our silhouettes are designed for a relaxed luxury fit. I'd recommend checking the size guide on each product.",
    "Sneakers run true to size. If you're between sizes, go half a size up for comfort. What size do you usually wear?"
  ],
  shipping: [
    "We offer nationwide delivery within Bangladesh. Dhaka: 1-2 days. Chittagong, Sylhet: 2-3 days. All other areas: 3-5 days. Free shipping over ৳5,000.",
    "All orders are packaged in our signature HERE BD black and gold boxes. It's an unboxing experience in itself. 📦"
  ],
  default: [
    "That's a great question. Let me help you navigate HERE BD's collection. Are you looking for something specific — sneakers, watches, apparel or eyewear?",
    "I'm here to make your HERE BD experience perfect. Could you tell me more about what you're looking for?",
    "Excellent taste in asking. At HERE BD, we curate only the finest. What category interests you most?"
  ]
};

function getAIResponse(message) {
  const msg = message.toLowerCase();

  if (msg.match(/hello|hi|hey|welcome|greet/)) return random(AI_RESPONSES.greet);
  if (msg.match(/sneaker|shoe|kicks|footwear/)) return random(AI_RESPONSES.sneakers);
  if (msg.match(/watch|timepiece|clock/)) return random(AI_RESPONSES.watches);
  if (msg.match(/outfit|style|wear|look|combination|pair/)) return random(AI_RESPONSES.outfit);
  if (msg.match(/price|cost|expensive|cheap|budget|afford|taka|৳/)) return random(AI_RESPONSES.price);
  if (msg.match(/size|fit|measurement|chart/)) return random(AI_RESPONSES.size);
  if (msg.match(/ship|deliver|days|area|location/)) return random(AI_RESPONSES.shipping);
  if (msg.match(/shirt|tops|apparel|cloth/)) return "Our shirts are crafted from premium fabrics — Mulberry silk, Belgian linen, jacquard weaves. The **Obsidian Silk Shirt** is our bestseller. Shall I tell you more?";
  if (msg.match(/pant|trouser|bottom/)) return "Our pants range from tailored Italian wool trousers to luxury streetwear cargo pants. The **Noir Wool Trousers** are perfect for those who mean business.";
  if (msg.match(/glass|sunglass|eyewear|shade/)) return "Our eyewear is the finishing touch to any HERE BD look. The **Noir Shield** is bold. The **Gold Frame Aviator** is timeless. What's your style?";
  if (msg.match(/return|refund|exchange/)) return "We accept returns within 7 days of delivery if the item is unused and in original packaging. Exchange is also available. Contact us on WhatsApp for fastest service.";
  if (msg.match(/authentic|genuine|real|fake|original/)) return "Every HERE BD product comes with an authenticity certificate. We source directly from verified suppliers. No compromises on genuineness — ever. ✦";

  return random(AI_RESPONSES.default);
}

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function sendAIMessage(text) {
  const input = document.getElementById('aiInput');
  if (!text) {
    text = input.value.trim();
    if (!text) return;
  }
  input.value = '';

  const messages = document.getElementById('aiMessages');

  // User bubble
  messages.innerHTML += `
    <div class="ai-msg ai-msg--user">
      <div class="ai-avatar">U</div>
      <div class="ai-bubble">${text}</div>
    </div>`;

  // Typing indicator
  const typingId = 'typing-' + Date.now();
  messages.innerHTML += `
    <div class="ai-msg ai-typing" id="${typingId}">
      <div class="ai-avatar">H</div>
      <div class="ai-bubble">typing...</div>
    </div>`;

  messages.scrollTop = messages.scrollHeight;

  // Simulate response delay
  setTimeout(() => {
    const typing = document.getElementById(typingId);
    if (typing) typing.remove();

    const reply = getAIResponse(text);
    messages.innerHTML += `
      <div class="ai-msg ai-msg--bot">
        <div class="ai-avatar">H</div>
        <div class="ai-bubble">${reply}</div>
      </div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 900 + Math.random() * 600);
}

// init AI events
document.addEventListener('DOMContentLoaded', () => {
  const aiPanel   = document.getElementById('aiPanel');
  const aiToggle  = document.getElementById('aiToggleBtn');
  const aiClose   = document.getElementById('aiClose');
  const aiInput   = document.getElementById('aiInput');
  const aiSend    = document.getElementById('aiSend');

  aiToggle.addEventListener('click', () => {
    aiPanel.classList.toggle('open');
  });

  aiClose.addEventListener('click', () => {
    aiPanel.classList.remove('open');
  });

  aiSend.addEventListener('click', () => sendAIMessage());

  aiInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendAIMessage();
  });
});