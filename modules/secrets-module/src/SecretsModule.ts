import { NativeModule, requireNativeModule } from 'expo';

import { SecretsModuleEvents } from './SecretsModule.types';

declare class SecretsModule extends NativeModule<SecretsModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<SecretsModule>('SecretsModule');
