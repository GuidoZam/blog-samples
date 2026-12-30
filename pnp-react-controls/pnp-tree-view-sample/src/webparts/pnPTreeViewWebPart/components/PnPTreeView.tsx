import * as React from 'react';
import styles from './PnPTreeView.module.scss';
import type { IPnPTreeViewProps } from './IPnPTreeViewProps';
import { Icon } from '@fluentui/react/lib/Icon';
import {
  ITreeItem,
  ITreeItemAction,
  SelectChildrenMode,
  TreeItemActionsDisplayMode,
  TreeView,
  TreeViewSelectionMode
} from '@pnp/spfx-controls-react/lib/TreeView';
import * as strings from 'PnPTreeViewWebPartStrings';

interface IPnPTreeViewState {
  selectedItems: string;
  multipleSelectedKeys: string[];
  lastAction: string;
}

export default class PnPTreeView extends React.Component<IPnPTreeViewProps, IPnPTreeViewState> {
  public constructor(props: IPnPTreeViewProps) {
    super(props);

    this.state = {
      selectedItems: strings.NoSelectionValue,
      multipleSelectedKeys: ['news'],
      lastAction: strings.NoActionValue
    };
  }

  public render(): React.ReactElement<IPnPTreeViewProps> {
    const theme: React.ComponentProps<typeof TreeView>['theme'] = this.props.themeVariant as React.ComponentProps<typeof TreeView>['theme'];

    return (
      <section className={`${styles.pnPTreeView} ${this.props.hasTeamsContext ? styles.teams : ''}`}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{strings.ControlEyebrow}</p>
          <h2>{strings.Title}</h2>
          <p>{strings.Summary}</p>
        </div>

        <div className={styles.statusPanel}>
          <h3>{strings.ActivityTitle}</h3>
          <dl>
            <dt>{strings.SelectedItemsLabel}</dt>
            <dd>{this.state.selectedItems}</dd>
            <dt>{strings.LastActionLabel}</dt>
            <dd>{this.state.lastAction}</dd>
          </dl>
        </div>

        <div className={styles.examples}>
          <article className={styles.exampleWide}>
              <h3>{strings.SingleExampleTitle}</h3>
              <p>{strings.SingleExampleDescription}</p>
              <TreeView
                items={this.getTreeItems()}
                defaultExpanded={true}
                selectionMode={TreeViewSelectionMode.Single}
                showCheckboxes={false}
                treeItemActionsDisplayMode={TreeItemActionsDisplayMode.ContextualMenu}
                theme={theme}
                onSelect={(items: ITreeItem[]): void => this.setState({ selectedItems: this.formatItems(items) })}
              />
            </article>

          <article className={styles.exampleWide}>
            <h3>{strings.MultipleExampleTitle}</h3>
            <p>{strings.MultipleExampleDescription}</p>
            <TreeView
              items={this.getTreeItems()}
              defaultExpandedKeys={['libraries', 'pages']}
              defaultSelectedKeys={this.state.multipleSelectedKeys}
              selectionMode={TreeViewSelectionMode.Multiple}
              showCheckboxes={true}
              selectChildrenMode={SelectChildrenMode.Select | SelectChildrenMode.Unselect}
              expandToSelected={true}
              theme={theme}
              onSelect={(items: ITreeItem[]): void => this.setState({
                selectedItems: this.formatItems(items),
                multipleSelectedKeys: items.map((item: ITreeItem): string => item.key)
              })}
            />
          </article>

          <article className={styles.exampleWide}>
            <h3>{strings.CustomRenderExampleTitle}</h3>
            <p>{strings.CustomRenderExampleDescription}</p>
            <TreeView
              items={this.getTreeItems()}
              defaultExpanded={true}
              selectionMode={TreeViewSelectionMode.None}
              treeItemActionsDisplayMode={TreeItemActionsDisplayMode.Buttons}
              onRenderItem={(item: ITreeItem): JSX.Element => this.renderTreeItem(item)}
              theme={theme}
            />
          </article>
        </div>
      </section>
    );
  }

  private getTreeItems(): ITreeItem[] {
    return [
      {
        key: 'libraries',
        label: strings.LibrariesNode,
        subLabel: strings.LibrariesSubLabel,
        iconProps: { iconName: 'FabricFolder' },
        actions: this.getItemActions(strings.LibrariesNode),
        children: [
          {
            key: 'documents',
            label: strings.DocumentsNode,
            subLabel: strings.DocumentsSubLabel,
            iconProps: { iconName: 'DocumentSet' },
            actions: this.getItemActions(strings.DocumentsNode)
          },
          {
            key: 'policies',
            label: strings.PoliciesNode,
            subLabel: strings.PoliciesSubLabel,
            iconProps: { iconName: 'PageList' },
            actions: this.getItemActions(strings.PoliciesNode)
          }
        ]
      },
      {
        key: 'pages',
        label: strings.PagesNode,
        subLabel: strings.PagesSubLabel,
        iconProps: { iconName: 'Page' },
        actions: this.getItemActions(strings.PagesNode),
        children: [
          {
            key: 'news',
            label: strings.NewsNode,
            subLabel: strings.NewsSubLabel,
            iconProps: { iconName: 'News' },
            actions: this.getItemActions(strings.NewsNode)
          },
          {
            key: 'landing',
            label: strings.LandingPagesNode,
            subLabel: strings.LandingPagesSubLabel,
            iconProps: { iconName: 'WebAppBuilderModule' },
            actions: this.getItemActions(strings.LandingPagesNode)
          }
        ]
      },
      {
        key: 'settings',
        label: strings.SettingsNode,
        subLabel: strings.SettingsSubLabel,
        iconProps: { iconName: 'Settings' },
        actions: this.getItemActions(strings.SettingsNode),
        children: [
          {
            key: 'contentTypes',
            label: strings.ContentTypesNode,
            subLabel: strings.ContentTypesSubLabel,
            iconProps: { iconName: 'Tag' },
            actions: this.getItemActions(strings.ContentTypesNode)
          },
          {
            key: 'navigation',
            label: strings.NavigationNode,
            subLabel: strings.NavigationSubLabel,
            iconProps: { iconName: 'BranchFork2' },
            disabled: true,
            actions: this.getItemActions(strings.NavigationNode)
          }
        ]
      }
    ];
  }

  private getItemActions(label: string): ITreeItemAction[] {
    return [
      {
        id: 'open',
        title: strings.OpenActionTitle,
        iconProps: { iconName: 'OpenInNewWindow' },
        actionCallback: (): void => {
          console.log(`Opening item: ${label}`);
          this.setState({
            lastAction: strings.OpenActionMessage.replace('{0}', label)
          });
        }
      },
      {
        id: 'pin',
        title: strings.PinActionTitle,
        iconProps: { iconName: 'Pinned' },
        actionCallback: (): void => {
          console.log(`Pinning item: ${label}`);
          this.setState({
            lastAction: strings.PinActionMessage.replace('{0}', label)
          });
        }
      }
    ];
  }

  private renderTreeItem(item: ITreeItem): JSX.Element {
    return (
      <div className={styles.customItem}>
        <Icon iconName={item.iconProps && item.iconProps.iconName ? item.iconProps.iconName : 'Page'} />
        <span>
          <strong>{item.label}</strong>
          {item.subLabel && <small>{item.subLabel}</small>}
        </span>
      </div>
    );
  }

  private formatItems(items: ITreeItem[]): string {
    const labels: string[] = items.map((item: ITreeItem): string => item.label);

    return labels.length > 0 ? labels.join(', ') : strings.NoSelectionValue;
  }

  private formatExpandCollapse(item: ITreeItem, isExpanded: boolean): string {
    const template: string = isExpanded ? strings.NodeExpandedMessage : strings.NodeCollapsedMessage;

    return template.replace('{0}', item.label);
  }
}
