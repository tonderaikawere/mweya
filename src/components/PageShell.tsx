import React from 'react';
import styled from 'styled-components';

const Shell = styled.main`
  min-height: 100vh;
  padding-top: 90px;

  @media (min-width: 568px) {
    padding-top: 110px;
  }

  @media (min-width: 992px) {
    padding-top: 120px;
  }
`;

export default function PageShell({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
