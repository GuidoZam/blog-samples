import { IReadonlyTheme } from '@microsoft/sp-component-base';

export interface IPnPTreeViewProps {
  themeVariant: IReadonlyTheme | undefined;
  hasTeamsContext: boolean;
}
