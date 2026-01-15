import * as React from 'react';

import { SecretsModuleViewProps } from './SecretsModule.types';

export default function SecretsModuleView(props: SecretsModuleViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
