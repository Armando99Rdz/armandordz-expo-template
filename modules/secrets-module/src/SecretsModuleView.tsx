import { requireNativeView } from 'expo';
import * as React from 'react';

import { SecretsModuleViewProps } from './SecretsModule.types';

const NativeView: React.ComponentType<SecretsModuleViewProps> =
  requireNativeView('SecretsModule');

export default function SecretsModuleView(props: SecretsModuleViewProps) {
  return <NativeView {...props} />;
}
