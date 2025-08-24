// Helper function to filter required items
export function filterRequiredItems(items: any[]) {
  return items.filter((item) => item.isRequired);
}

// Helper function to check if component should render
export function shouldRenderComponent(
  isRequired: boolean | undefined,
  data: any
): boolean {
  return isRequired === true && data !== null && data !== undefined;
}
