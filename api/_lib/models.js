// api/_lib/models.js
// Single source of truth for which AI models are selectable in the UI,
// which provider/API each one is routed through, and the real model id
// sent to that provider.
//
// gemini            -> Google Gemini API (GEMINI_API_KEY)
// nemotron, laguna, gemma -> OpenRouter (OPENROUTER_API_KEY)

const MODELS = {
  'gemini-3': {
    label: 'Gemini 3',
    provider: 'gemini',
    model: 'gemini-3.1-pro-preview',
    logo: '/img/logo-gemini.png'
  },
  'nemotron-3': {
    label: 'Nemotron 3 Ultra',
    provider: 'openrouter',
    model: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    logo: '/img/logo-nvidia.png'
  },
  'laguna-xs': {
    label: 'Free Router',
    provider: 'openrouter',
    model: 'openrouter/free',
    logo: '/img/logo-poolside.png'
  },
  'gemma-31b': {
    label: 'Gemma 4 31B',
    provider: 'openrouter',
    model: 'google/gemma-4-31b-it:free',
    logo: '/img/logo-openrouter.png'
  }
};

const DEFAULT_MODEL_KEY = 'laguna-xs';

function resolveModel(key) {
  return MODELS[key] || MODELS[DEFAULT_MODEL_KEY];
}

module.exports = { MODELS, DEFAULT_MODEL_KEY, resolveModel };
