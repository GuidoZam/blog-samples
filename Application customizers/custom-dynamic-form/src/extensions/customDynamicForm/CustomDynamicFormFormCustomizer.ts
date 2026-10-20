import * as React from 'react';
import * as ReactDOM from 'react-dom';

import {
  BaseFormCustomizer,
  FormCustomizerContext
} from '@microsoft/sp-listview-extensibility';

import CustomDynamicForm, { ICustomDynamicFormProps } from './components/CustomDynamicForm';

/**
 * If your form customizer uses the ClientSideComponentProperties JSON input,
 * it will be deserialized into the BaseExtension.properties object.
 * You can define an interface to describe it.
 */
export interface ICustomDynamicFormFormCustomizerProperties {
  context: FormCustomizerContext;
}

export default class CustomDynamicFormFormCustomizer
  extends BaseFormCustomizer<ICustomDynamicFormFormCustomizerProperties> {

  public onInit(): Promise<void> {
    return Promise.resolve();
  }

  public render(): void {
    // Use this method to perform your custom rendering.
    const customDynamicForm: React.ReactElement<ICustomDynamicFormProps> =
      React.createElement(CustomDynamicForm, {
        context: this.context,
        displayMode: this.displayMode,
        onSave: this._onSave,
        onClose: this._onClose
      } as ICustomDynamicFormProps);

    ReactDOM.render(customDynamicForm, this.domElement);
  }

  public onDispose(): void {
    // This method should be used to free any resources that were allocated during rendering.
    ReactDOM.unmountComponentAtNode(this.domElement);
    super.onDispose();
  }

  private _onSave = (): void => {
    // You MUST call this.formSaved() after you save the form.
    this.formSaved();
  }

  private _onClose =  (): void => {
    // You MUST call this.formClosed() after you close the form.
    this.formClosed();
  }
}
