import * as React from 'react';
import { Log, FormDisplayMode } from '@microsoft/sp-core-library';
import { FormCustomizerContext } from '@microsoft/sp-listview-extensibility';
import { DynamicForm } from "@pnp/spfx-controls-react/lib/DynamicForm";

import styles from './CustomDynamicForm.module.scss';

export interface ICustomDynamicFormProps {
  context: FormCustomizerContext;
  displayMode: FormDisplayMode;
  onSave: () => void;
  onClose: () => void;
}

const LOG_SOURCE: string = 'CustomDynamicForm';

export default class CustomDynamicForm extends React.Component<ICustomDynamicFormProps> {
  public componentDidMount(): void {
    Log.info(LOG_SOURCE, 'React Element: CustomDynamicForm mounted');
  }

  public componentWillUnmount(): void {
    Log.info(LOG_SOURCE, 'React Element: CustomDynamicForm unmounted');
  }

  public render(): React.ReactElement<ICustomDynamicFormProps> {
    return <div className={styles.customDynamicForm}>
      <DynamicForm
        context={this.props.context as any}
        listId={this.props.context.list.guid.toString()}
        onSubmitted={this.props.onSave}
        onCancelled={this.props.onClose}
      />
    </div>;
  }
}
