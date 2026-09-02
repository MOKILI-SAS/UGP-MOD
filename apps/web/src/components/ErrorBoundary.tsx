import type { ErrorInfo, ReactNode } from "react";
import { Component } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  failed: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="font-display text-3xl text-navy">Service momentanément indisponible</h1>
          <p className="mt-3 text-base-content/70">
            Rechargez la page. Si le problème continue, écrivez à cabinet@finances.gouv.cd.
          </p>
        </main>
      );
    }
    return this.props.children;
  }
}
