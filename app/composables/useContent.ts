import ru from "~/data/content/ru";
import en from "~/data/content/en";

export function useContent() {
  const { locale } = useI18n();

  return computed(() => {
    return locale.value === "en" ? en : ru;
  });
}
