const text = (value) => (typeof value === 'string' ? value.trim() : '');

/**
 * The Vapi assistant and key. The media's own fields win (`assistant_id`, `api_key`: the media form holds them, the key encrypted); a media made before them kept both in
 * the template's variables, which are the fallback. Each value falls back on its own.
 */
export default function vapiConfig(media, templateAssistant, templateKey) {
  return {
    assistant: text(media && media.assistant_id) || text(templateAssistant),
    apiKey: text(media && media.api_key) || text(templateKey),
  };
}
