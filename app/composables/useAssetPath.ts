export function useAssetPath() {
  const config = useRuntimeConfig();

  const baseURL = config.app.baseURL.replace(/\/+$/, "");

  return (path: string) => {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) {
      return path;
    }

    return `${baseURL}/${path.replace(/^\/+/, "")}`;
  };
}
