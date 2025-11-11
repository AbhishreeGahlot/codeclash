declare namespace JSX {
  interface IntrinsicElements {
    "simli-widget": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      token?: string;
      agentid?: string;
      position?: string;
      customimage?: string;
      customtext?: string;
    };
  }
}