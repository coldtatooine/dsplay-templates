import { useConfig, useTemplateVal } from '@dsplay/react-template-utils';

/**
 * Base ISO language of the slide. The `locale` template variable wins (the starter content sets it
 * from the project's country, which can differ from the device's own locale); the player's
 * `dsplay_config.locale` is the fallback. Accepts both `pt-BR` and the player's `pt_BR` form.
 */
export default function useLanguage() {
  const { locale: deviceLocale = 'en_US' } = useConfig();
  const locale = useTemplateVal('locale', '') || deviceLocale;
  const [language] = locale.split(/[-_]/);

  return language.toLowerCase();
}
