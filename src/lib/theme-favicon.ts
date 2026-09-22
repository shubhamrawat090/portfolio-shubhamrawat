export function syncThemeFavicon(dark: boolean) {
  if (typeof document === "undefined") return;
  const svgIcon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
  if (svgIcon) svgIcon.href = dark ? "/favicon-dark.svg" : "/favicon-light.svg";
}
