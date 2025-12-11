import type { BaseComponent } from '@components/base-component';

export default class App {
  private pageWrapper: BaseComponent;
  private root: HTMLElement;
  constructor(pageWrapper: BaseComponent, root: HTMLElement) {
    this.pageWrapper = pageWrapper;
    this.root = root;
  }
  public start(): void {
    this.root.append(this.pageWrapper.getNode());
  }
}
