export function getRoute() {
  const hash = location.hash || "#/workspace";
  return hash.replace(/^#/, "");
}

export function navigate(path) {
  location.hash = `#${path}`;
}
