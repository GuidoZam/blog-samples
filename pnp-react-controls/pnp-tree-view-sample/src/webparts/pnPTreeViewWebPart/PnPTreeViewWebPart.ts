import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import PnPTreeView from './components/PnPTreeView';
import { IPnPTreeViewProps } from './components/IPnPTreeViewProps';

export interface IPnPTreeViewWebPartProps {
}

export default class PnPTreeViewWebPart extends BaseClientSideWebPart<IPnPTreeViewWebPartProps> {

  private _themeVariant: IReadonlyTheme | undefined;

  public render(): void {
    const element: React.ReactElement<IPnPTreeViewProps> = React.createElement(
      PnPTreeView,
      {
        themeVariant: this._themeVariant,
        hasTeamsContext: Boolean(this.context.sdks.microsoftTeams)
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    this._themeVariant = currentTheme;

    if (currentTheme === undefined) {
      return;
    }

    const {
      semanticColors
    } = currentTheme;

    if (semanticColors) {
      if (semanticColors.bodyText) {
        this.domElement.style.setProperty('--bodyText', semanticColors.bodyText);
      } else {
        this.domElement.style.removeProperty('--bodyText');
      }

      if (semanticColors.link) {
        this.domElement.style.setProperty('--link', semanticColors.link);
      } else {
        this.domElement.style.removeProperty('--link');
      }

      if (semanticColors.linkHovered) {
        this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered);
      } else {
        this.domElement.style.removeProperty('--linkHovered');
      }
    }

  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }
}
