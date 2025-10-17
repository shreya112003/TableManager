'use client';

import ReduxProviderWrapper from "../components/client/ReduxProviderWrapper";
import AppWrapper from "../components/client/AppWrapper";

export default function Page() {
  return (
    <ReduxProviderWrapper>
      <AppWrapper />
    </ReduxProviderWrapper>
  );
}
