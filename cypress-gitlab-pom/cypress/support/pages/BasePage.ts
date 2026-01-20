export abstract class BasePage {
  /**
   * Lightweight assertion to ensure we're on the intended page.
   * Pages should implement their own in more complex apps.
   */
  abstract assertLoaded(): void;
}
