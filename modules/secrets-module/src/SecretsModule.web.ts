import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './SecretsModule.types';

type SecretsModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class SecretsModule extends NativeModule<SecretsModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(SecretsModule, 'SecretsModule');
