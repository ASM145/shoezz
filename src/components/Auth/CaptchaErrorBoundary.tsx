import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class CaptchaErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: any) {
    console.error("CAPTCHA script error caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <p className="error">CAPTCHA failed to load. Please refresh the page.</p>;
    }

    return this.props.children;
  }
}
